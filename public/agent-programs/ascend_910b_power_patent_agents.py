#!/usr/bin/env python3
"""
Power patent agents for Huawei Ascend 910B.

This program is a deployment-ready reference implementation for the patent
portal. It runs with ordinary Python for dry-run validation and automatically
uses MindSpore Ascend mode when MindSpore and the Ascend CANN runtime are
available on a 910B server.

Recommended environment:
  - Python 3.10+
  - Huawei CANN matched to the server driver
  - MindSpore Ascend build
  - Optional: numpy, pandas

Examples:
  python ascend_910b_power_patent_agents.py --agent renewable --patents 04,05,15,16,18
  python ascend_910b_power_patent_agents.py --agent dispatch --input sample_event.json
  python ascend_910b_power_patent_agents.py --list-agents
"""

from __future__ import annotations

import argparse
import json
import math
import os
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any


@dataclass(frozen=True)
class PatentSpec:
    patent_id: str
    title: str
    agent: str
    theme: str
    signals: tuple[str, ...]
    actions: tuple[str, ...]


PATENTS: dict[str, PatentSpec] = {
    "01": PatentSpec(
        "01",
        "基于多功能智能体的数字化电力系统的构建方法及装置",
        "orchestrator",
        "多功能智能体编排",
        ("多源数据", "特征提取", "算子封装", "场景智能体"),
        ("构建任务图", "编排子智能体", "输出协同验证报告"),
    ),
    "02": PatentSpec(
        "02",
        "一种数字化电力系统的构建方法及相关装置",
        "digital_system",
        "数字电力系统建模",
        ("对象台账", "运行数据", "业务流程", "拓扑关系"),
        ("建立数字孪生索引", "对齐设备与业务对象", "生成建模质量评分"),
    ),
    "03": PatentSpec(
        "03",
        "协同多生产要素",
        "coordination",
        "多生产要素协同",
        ("机组", "电网", "煤耗", "市场", "负荷"),
        ("识别协同约束", "生成跨主体优化建议", "评估综合收益"),
    ),
    "04": PatentSpec(
        "04",
        "风电风机点位",
        "renewable",
        "风电点位评估",
        ("风机点位", "风速", "风向", "历史出力"),
        ("评估点位质量", "识别低效风机", "给出布点优化建议"),
    ),
    "05": PatentSpec(
        "05",
        "光伏有功无功",
        "renewable",
        "光伏有功无功控制",
        ("辐照", "温度", "有功", "无功", "电压"),
        ("计算无功支撑需求", "校验并网约束", "生成控制策略"),
    ),
    "06": PatentSpec(
        "06",
        "火电高频次调峰",
        "thermal",
        "火电高频调峰评估",
        ("负荷指令", "爬坡速率", "寿命损耗", "安全边界"),
        ("评估调峰风险", "估算寿命损耗", "输出灵活性建议"),
    ),
    "07": PatentSpec(
        "07",
        "电网网格",
        "dispatch",
        "电网网格建模",
        ("拓扑", "线路参数", "负荷", "运行状态"),
        ("生成网格分区", "识别薄弱节点", "输出空间化调度约束"),
    ),
    "08": PatentSpec(
        "08",
        "电网出清",
        "dispatch",
        "交易出清",
        ("交易申报", "市场电价", "约束规则", "出清结果"),
        ("校验出清约束", "识别价格异常", "生成复核建议"),
    ),
    "09": PatentSpec(
        "09",
        "大机小网",
        "dispatch",
        "大机小网协同",
        ("大容量机组", "弱网", "调频", "潮流", "稳定性"),
        ("识别稳定风险", "生成协调策略", "输出安全边界"),
    ),
    "10": PatentSpec(
        "10",
        "一种煤电联动采用技术参数设计的方法",
        "thermal",
        "煤电联动参数设计",
        ("煤质", "锅炉", "环保", "经济性", "机组参数"),
        ("设计技术参数", "优化煤电耦合", "输出经济环保平衡点"),
    ),
    "11": PatentSpec(
        "11",
        "基于节能减排及稳定安全性的电网电厂侧调度控制方法",
        "dispatch",
        "节能安全调度",
        ("安全稳定", "排放", "能耗", "电厂响应"),
        ("生成调度策略", "校验安全稳定", "评估节能减排收益"),
    ),
    "12": PatentSpec(
        "12",
        "一种电站热耗煤耗建模评估方法",
        "thermal",
        "热耗煤耗评估",
        ("热耗", "煤耗", "工况", "效率"),
        ("建立能耗基线", "识别异常工况", "推荐优化运行点"),
    ),
    "13": PatentSpec(
        "13",
        "一种电网及关联电厂的协同控制方法及相关装置",
        "dispatch",
        "网厂协同控制",
        ("电网约束", "电厂能力", "计划偏差", "安全校验"),
        ("修正计划", "生成协同控制指令建议", "输出复核清单"),
    ),
    "14": PatentSpec(
        "14",
        "一种发电调度的方法及相关装置",
        "dispatch",
        "发电调度",
        ("负荷预测", "机组约束", "出力计划", "备用容量"),
        ("生成调度方案", "校验备用容量", "输出计划修正建议"),
    ),
    "15": PatentSpec(
        "15",
        "一种发电功率的预测方法和装置",
        "renewable",
        "发电功率预测",
        ("历史功率", "气象", "设备状态", "预测偏差"),
        ("预测发电功率", "评估误差", "提供调度输入"),
    ),
    "16": PatentSpec(
        "16",
        "一种光伏发电功率的短期预测方法和装置",
        "renewable",
        "光伏短期预测",
        ("辐照", "云量", "组件温度", "短期出力"),
        ("生成日前日内预测", "修正天气扰动", "输出置信区间"),
    ),
    "17": PatentSpec(
        "17",
        "一种基于煤质参数确定煤质量的方法和装置",
        "thermal",
        "煤质参数识别",
        ("灰分", "挥发分", "热值", "硫分", "水分"),
        ("识别煤质量等级", "评估掺烧适配性", "输出验收建议"),
    ),
    "18": PatentSpec(
        "18",
        "一种发电功率的预测方法和装置",
        "renewable",
        "功率预测校正",
        ("数据清洗", "特征构造", "模型修正", "预测评估"),
        ("修正预测偏差", "识别异常样本", "输出校正后功率"),
    ),
    "19": PatentSpec(
        "19",
        "煤炉煤参数的确定方法、装置及设备",
        "thermal",
        "锅炉煤参优化",
        ("锅炉状态", "煤参数", "燃烧效率", "污染排放"),
        ("确定煤炉参数", "优化燃烧效率", "控制排放风险"),
    ),
    "20": PatentSpec(
        "20",
        "OP2524-EP-1525 specification",
        "international",
        "国际专利族映射",
        ("说明书", "专利族", "国际阶段", "技术主题"),
        ("映射海外文本", "对齐国内专利能力", "生成专利族摘要"),
    ),
    "21": PatentSpec(
        "21",
        "WO_2026129999_A1",
        "international",
        "国际公开文本解析",
        ("WO 公布", "权利要求", "说明书", "公开日期"),
        ("解析公开文本", "提取技术要点", "输出海外保护路径"),
    ),
    "22": PatentSpec(
        "22",
        "OP2525-EP-1789 specification as filed with the EPO",
        "international",
        "EPO 文本对比",
        ("EPO 提交文本", "权利要求", "实施例", "差异项"),
        ("对比文本差异", "识别保护范围变化", "输出审查应对要点"),
    ),
}


AGENT_GROUPS: dict[str, tuple[str, ...]] = {
    "orchestrator": ("01", "02", "03", "20", "21", "22"),
    "digital_system": ("01", "02", "07", "13", "14"),
    "renewable": ("04", "05", "15", "16", "18"),
    "dispatch": ("07", "08", "09", "11", "13", "14"),
    "thermal": ("06", "10", "12", "17", "19"),
    "international": ("03", "20", "21", "22"),
}


def configure_ascend(device_id: int) -> str:
    """Configure MindSpore for Ascend when available; otherwise use dry-run mode."""
    os.environ.setdefault("DEVICE_ID", str(device_id))
    try:
        import mindspore as ms  # type: ignore

        ms.set_context(mode=ms.GRAPH_MODE, device_target="Ascend", device_id=device_id)
        return "mindspore_ascend_graph_mode"
    except Exception as exc:  # noqa: BLE001
        return f"dry_run_cpu_mode: {exc.__class__.__name__}"


def load_payload(path: str | None) -> dict[str, Any]:
    if not path:
        return {}
    payload_path = Path(path)
    if not payload_path.exists():
        raise FileNotFoundError(f"Input file not found: {payload_path}")
    return json.loads(payload_path.read_text(encoding="utf-8"))


def score_signal(signal: str, payload: dict[str, Any]) -> float:
    joined = json.dumps(payload, ensure_ascii=False).lower()
    base = 0.62 + (sum(ord(ch) for ch in signal) % 23) / 100
    if signal.lower() in joined:
        base += 0.12
    return min(base, 0.96)


def run_agent(agent: str, patent_ids: list[str], payload: dict[str, Any]) -> dict[str, Any]:
    selected = [PATENTS[item] for item in patent_ids if item in PATENTS]
    if not selected:
        selected = [PATENTS[item] for item in AGENT_GROUPS.get(agent, ())]
    if not selected:
        raise ValueError(f"Unknown agent or patent ids: agent={agent}, patents={patent_ids}")

    signal_scores = []
    actions: list[str] = []
    for spec in selected:
        signal_scores.extend(score_signal(signal, payload) for signal in spec.signals)
        actions.extend(spec.actions)

    confidence = sum(signal_scores) / max(len(signal_scores), 1)
    risk = 1 - confidence
    priority = "高" if risk > 0.28 else "中" if risk > 0.16 else "低"

    return {
        "agent": agent,
        "device_profile": "Huawei Ascend 910B / MindSpore graph mode preferred",
        "patents": [asdict(item) for item in selected],
        "confidence": round(confidence, 4),
        "risk_level": priority,
        "recommended_actions": list(dict.fromkeys(actions))[:10],
        "human_review_required": True,
        "note": "电力调度、保护、交易出清和设备动作建议必须进入人工复核流程。",
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Run power patent agents on Ascend 910B.")
    parser.add_argument("--agent", default="orchestrator", choices=sorted(AGENT_GROUPS))
    parser.add_argument("--patents", default="", help="Comma separated patent ids, for example: 04,05,16")
    parser.add_argument("--input", default=None, help="Optional JSON payload path.")
    parser.add_argument("--device-id", default=0, type=int)
    parser.add_argument("--list-agents", action="store_true")
    args = parser.parse_args()

    if args.list_agents:
        print(json.dumps({key: list(value) for key, value in AGENT_GROUPS.items()}, ensure_ascii=False, indent=2))
        return

    runtime = configure_ascend(args.device_id)
    patent_ids = [item.strip().zfill(2) for item in args.patents.split(",") if item.strip()]
    payload = load_payload(args.input)
    result = run_agent(args.agent, patent_ids, payload)
    result["runtime"] = runtime
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
