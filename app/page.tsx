import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Bot,
  BrainCircuit,
  CircuitBoard,
  DatabaseZap,
  FileText,
  Gauge,
  KeyRound,
  Network,
  ShieldCheck,
  Zap,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const patentClaims = [
  {
    title: '拓扑-负荷联合建模',
    text: '将馈线拓扑、设备状态、负荷预测和气象扰动统一编码为时空图谱，形成可解释的电力运行状态向量。',
  },
  {
    title: '多智能体协同推理',
    text: '调度智能体、巡检智能体、保护定值智能体和检修智能体分工协作，输出可追溯的处置建议。',
  },
  {
    title: '安全约束闭环校验',
    text: '每次动作建议必须通过潮流、越限、N-1、票据权限和人工复核策略校验后进入执行队列。',
  },
];

const agentModules = [
  ['感知层', 'SCADA、PMU、配网自动化、巡检图像、工单与历史缺陷。'],
  ['推理层', '故障定位、风险评分、专利规则库、知识图谱和大模型协同。'],
  ['决策层', '负荷转供、保护配合、抢修派单、设备健康与投资优先级。'],
  ['审计层', '依据、置信度、版本、人工确认记录和全链路 API 日志。'],
];

const apiRules = [
  ['Base URL', 'https://{站点域名}/api/patent-agent'],
  ['认证', 'Authorization: Bearer <PATENT_AGENT_TOKEN>'],
  ['内容类型', 'Content-Type: application/json; charset=utf-8'],
  ['幂等键', 'Idempotency-Key: <uuid>，用于创建分析任务、派单和策略下发。'],
  ['速率限制', '建议 60 requests/min/client；批量任务使用异步 job_id 轮询。'],
  ['安全边界', '禁止直接下发开关动作；站点仅返回建议、风险、校验项和人工复核状态。'],
];

const endpoints = [
  {
    method: 'POST',
    path: '/v1/patent/analyze',
    purpose: '提交电力发明专利交底材料，抽取技术问题、创新点、权利要求和可规避风险。',
  },
  {
    method: 'POST',
    path: '/v1/grid/events/diagnose',
    purpose: '输入告警、量测、拓扑和工单，返回故障区段、影响范围、置信度和处置建议。',
  },
  {
    method: 'POST',
    path: '/v1/agent/plans',
    purpose: '生成智能体协同计划，包含角色分工、工具调用、校验门槛和人工确认节点。',
  },
  {
    method: 'GET',
    path: '/v1/jobs/{job_id}',
    purpose: '查询异步分析任务状态、阶段性结果和最终报告链接。',
  },
];

const requestExample = `{
  "scenario": "10kV馈线接地故障与负荷转供",
  "grid_context": {
    "voltage_level": "10kV",
    "assets": ["FTU", "环网柜", "柱上开关", "配变"],
    "constraints": ["N-1校验", "不得越限", "需人工确认"]
  },
  "patent_material": {
    "technical_problem": "故障研判依赖人工经验，负荷转供策略生成慢",
    "candidate_innovation": "基于时空图谱和多智能体协同的配网故障闭环处置"
  }
}`;

const responseExample = `{
  "trace_id": "trc_20260830_power_001",
  "risk_level": "medium",
  "patent_claims": [
    "一种基于时空图谱的配网故障协同处置方法",
    "一种面向电力调度的多智能体安全校验系统"
  ],
  "agent_plan": {
    "next_action": "生成候选转供路径并执行潮流校验",
    "human_approval_required": true,
    "confidence": 0.87
  },
  "compliance_checks": ["权限校验通过", "动作需人工复核", "未发现越限"]
}`;

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border bg-[radial-gradient(circle_at_20%_15%,rgba(10,132,120,0.16),transparent_28%),linear-gradient(135deg,#f8fbfa_0%,#eef5f1_48%,#f9faf7_100%)]">
        <div className="mx-auto grid min-h-[88vh] w-full max-w-7xl gap-10 px-5 py-6 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10">
          <nav className="col-span-full flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Zap className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">电力专利智能体</p>
                <p className="text-xs text-muted-foreground">
                  Patent + Agent Application
                </p>
              </div>
            </div>
            <a
              className="hidden h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted sm:inline-flex"
              href="#api-rules"
            >
              API 规则
              <ArrowRight className="size-4" />
            </a>
          </nav>

          <div className="flex flex-col justify-center pb-4">
            <Badge className="mb-5 w-fit bg-emerald-800 text-white">
              发明专利方案与智能体落地页
            </Badge>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              面向配网故障处置的电力发明专利及智能体应用
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
              以“时空电力图谱 + 多智能体协同 + 安全约束校验”为核心，形成从专利交底、
              权利要求构建、故障研判、负荷转供到审计闭环的一体化应用框架。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
                href="#patent"
              >
                查看专利框架
                <FileText className="size-4" />
              </a>
              <a
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-secondary px-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                href="#agent"
              >
                智能体应用
                <Bot className="size-4" />
              </a>
            </div>
          </div>

          <div className="flex items-center lg:justify-end">
            <div className="w-full max-w-xl rounded-lg border border-emerald-900/15 bg-white/84 p-5 shadow-2xl shadow-emerald-900/10 backdrop-blur">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-950">
                    智能体运行态势
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Patent analysis and grid operation orchestration
                  </p>
                </div>
                <Badge variant="outline" className="border-emerald-700 text-emerald-800">
                  安全复核开启
                </Badge>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['故障定位置信度', '87%', Gauge],
                  ['候选权利要求', '12 项', BadgeCheck],
                  ['安全校验项', '9/9', ShieldCheck],
                  ['审计链路', '全量记录', Activity],
                ].map(([label, value, Icon]) => (
                  <div
                    className="rounded-md border border-border bg-slate-50 p-4"
                    key={label as string}
                  >
                    <Icon className="mb-5 size-5 text-emerald-700" />
                    <p className="text-xs text-muted-foreground">{label as string}</p>
                    <p className="mt-1 text-2xl font-semibold text-slate-950">
                      {value as string}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-md bg-slate-950 p-4 font-mono text-xs leading-6 text-emerald-100">
                <p>agent.plan: diagnose -&gt; verify -&gt; draft_claims</p>
                <p>constraint: human_approval_required = true</p>
                <p>output: patent_claims + grid_action_advice</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="patent" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-800">Patent Structure</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-normal">
              发明专利核心方案
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            适用于配电网故障诊断、调度辅助决策、设备健康管理和专利交底自动化生成。
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {patentClaims.map((item, index) => (
            <Card className="rounded-lg" key={item.title}>
              <CardHeader>
                <Badge variant="outline" className="mb-3 w-fit">
                  Claim {index + 1}
                </Badge>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription className="leading-6">{item.text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="agent" className="border-y border-border bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
          <div>
            <p className="text-sm font-semibold text-emerald-300">Agent Application</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-normal">
              电力智能体应用架构
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              智能体不直接替代调度员，而是把数据感知、方案生成、安全校验和审计留痕串联起来，
              让专利方案可以进入可验证、可复核、可迭代的工程环境。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {agentModules.map(([title, text], index) => {
              const icons = [DatabaseZap, BrainCircuit, CircuitBoard, Network];
              const Icon = icons[index];
              return (
                <div className="rounded-lg border border-white/12 bg-white/7 p-5" key={title}>
                  <Icon className="mb-5 size-6 text-emerald-300" />
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="api-rules" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-emerald-800">API Contract</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-normal">
            API 调用规则
          </h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <KeyRound className="size-5 text-emerald-700" />
                接入约定
              </CardTitle>
              <CardDescription>
                生产环境需使用服务端密钥代理，不在浏览器暴露真实 token。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {apiRules.map(([name, value]) => (
                <div className="rounded-md border border-border p-3" key={name}>
                  <p className="text-xs font-semibold text-slate-500">{name}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-900">{value}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle>推荐端点</CardTitle>
              <CardDescription>
                站点当前提供元数据示例端点；业务端点可按下列规则接入到后端智能体服务。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {endpoints.map((endpoint) => (
                <div
                  className="grid gap-3 rounded-md border border-border p-3 sm:grid-cols-[86px_1fr]"
                  key={endpoint.path}
                >
                  <Badge className="h-6 w-fit bg-slate-950 text-white">
                    {endpoint.method}
                  </Badge>
                  <div>
                    <p className="font-mono text-sm text-slate-950">{endpoint.path}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {endpoint.purpose}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle>请求示例</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-md bg-slate-950 p-4 text-xs leading-6 text-emerald-100">
                <code>{requestExample}</code>
              </pre>
            </CardContent>
          </Card>
          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle>响应示例</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-md bg-slate-950 p-4 text-xs leading-6 text-emerald-100">
                <code>{responseExample}</code>
              </pre>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
