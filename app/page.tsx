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
  SearchCheck,
  ShieldCheck,
  Sparkles,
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

const patentGroups = [
  {
    name: '数字化电力系统与智能体',
    tone: '核心底座',
    items: [
      ['01', '基于多功能智能体的数字化电力系统的构建方法及装置', '以多功能智能体为核心，支撑数字化电力系统构建、状态感知、任务协同与闭环控制。'],
      ['02', '一种数字化电力系统的构建方法及相关装置', '面向电力系统数字化建模、数据融合、对象关联和系统构建流程。'],
      ['03', '协同多生产要素', '围绕源、网、荷、储、煤、机组等多生产要素进行协同优化与调度支撑。'],
    ],
  },
  {
    name: '新能源预测与控制',
    tone: '风光协同',
    items: [
      ['04', '风电风机点位', '覆盖风电机组点位选择、资源条件、运行约束与发电效率评估。'],
      ['05', '光伏有功无功', '面向光伏电站有功/无功协同控制、电压稳定和并网友好运行。'],
      ['15', '一种发电功率的预测方法和装置', '用于发电功率预测、运行安全性评估与调度计划辅助。'],
      ['16', '一种光伏发电功率的短期预测方法和装置', '聚焦光伏短期功率预测，服务日前、日内和实时调度。'],
      ['18', '一种发电功率的预测方法和装置', '补充发电功率预测模型、数据处理和预测结果修正机制。'],
    ],
  },
  {
    name: '电网调度、出清与协同控制',
    tone: '调度决策',
    items: [
      ['07', '电网网格', '面向电网网格结构划分、区域建模和运行状态分析。'],
      ['08', '电网出清', '支撑电力市场出清、约束校验和优化计算流程。'],
      ['09', '大机小网', '关注大容量机组接入弱电网、小电网稳定性与调度控制风险。'],
      ['11', '基于节能减排及稳定安全性的电网电厂侧调度控制方法', '兼顾节能减排、稳定安全和电厂侧调度控制策略。'],
      ['13', '一种电网及关联电厂的协同控制方法及相关装置', '实现电网与关联电厂之间的协同控制、状态联动和约束响应。'],
      ['14', '一种发电调度的方法及相关装置', '覆盖发电调度策略生成、计划修正和控制指令校验。'],
    ],
  },
  {
    name: '煤电、煤质与能耗建模',
    tone: '火电优化',
    items: [
      ['06', '火电高频次调峰', '面向高频次调峰场景下的火电机组运行、寿命、安全和经济性评估。'],
      ['10', '一种煤电联动采用技术参数设计的方法', '围绕煤电联动场景下的技术参数设计和运行策略匹配。'],
      ['12', '一种电站热耗煤耗建模评估方法', '建立热耗、煤耗建模评估体系，支撑机组效率诊断与节能优化。'],
      ['17', '一种基于煤质参数确定煤质量的方法和装置', '根据煤质参数识别煤质量，为燃烧优化和采购验收提供依据。'],
      ['19', '煤炉煤参数的确定方法、装置及设备', '面向锅炉、燃煤参数确定和设备运行优化。'],
    ],
  },
  {
    name: 'PCT 与国际申请材料',
    tone: '国际布局',
    items: [
      ['20', 'OP2524-EP-1525 specification', 'PCT/欧洲阶段说明书材料，关联数字化电力系统和智能体构建主题。'],
      ['21', 'WO_2026129999_A1', '国际公布文本，用于展示海外专利族、公开版本和国际化保护路径。'],
      ['22', 'OP2525-EP-1789 specification as filed with the EPO', 'EPO 提交版本说明书，用于支撑国际申请状态和技术方案对外展示。'],
    ],
  },
];

const agentLinks = [
  {
    title: '专利挖掘智能体',
    href: '#patent-library',
    text: '从 22 份专利与 PCT 材料中抽取技术问题、创新点、权利要求线索和保护边界。',
  },
  {
    title: '数字电力系统智能体',
    href: '#digital-system',
    text: '围绕多功能智能体、数字化电力系统、多生产要素协同形成系统级方案。',
  },
  {
    title: '调度控制智能体',
    href: '#dispatch-control',
    text: '连接电网出清、发电调度、网厂协同、节能减排与稳定安全校验。',
  },
  {
    title: '新能源预测智能体',
    href: '#renewable',
    text: '服务风电点位、光伏有功无功、短期功率预测和结果修正。',
  },
  {
    title: '煤电参数智能体',
    href: '#thermal-coal',
    text: '处理火电调峰、煤质参数、锅炉燃煤参数、热耗煤耗建模评估。',
  },
  {
    title: 'API 元数据接口',
    href: '/api/patent-agent',
    text: '以 JSON 形式返回站点的智能体接口规则、端点说明和安全边界。',
  },
];

const apiRules = [
  ['Base URL', 'https://power-patent-agent.sherrikiwuckertizn78.chatgpt.site/api/patent-agent'],
  ['认证', 'Authorization: Bearer <PATENT_AGENT_TOKEN>'],
  ['内容类型', 'Content-Type: application/json; charset=utf-8'],
  ['幂等键', 'Idempotency-Key: <uuid>，用于分析任务、派单和策略生成。'],
  ['调用边界', '仅返回建议、依据、风险和校验状态，不直接执行一次设备动作。'],
  ['审计字段', '每次请求记录 trace_id、来源文件、智能体版本、规则版本和人工复核状态。'],
];

const flow = [
  ['资料接入', '专利 PDF、PCT 文本、技术交底、图纸与电力运行数据'],
  ['主题归并', '数字化系统、源网荷储协同、新能源预测、煤电能耗、调度控制'],
  ['智能体协作', '检索、抽取、比对、撰写、校验、审计六类智能体联动'],
  ['输出交付', '专利族地图、应用方案、接口规则、风险清单和复核记录'],
];

function PatentGroup({
  group,
}: {
  group: (typeof patentGroups)[number];
}) {
  return (
    <Card className="rounded-lg" id={group.name.includes('新能源') ? 'renewable' : undefined}>
      <CardHeader>
        <Badge variant="outline" className="mb-2 w-fit border-emerald-700 text-emerald-800">
          {group.tone}
        </Badge>
        <CardTitle>{group.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {group.items.map(([no, title, text]) => (
          <div className="rounded-md border border-border bg-white p-3" key={no}>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-slate-950 font-mono text-xs text-white">
                {no}
              </span>
              <div>
                <h3 className="text-sm font-semibold leading-6 text-slate-950">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="border-b border-border bg-[radial-gradient(circle_at_22%_18%,rgba(10,132,120,0.18),transparent_28%),linear-gradient(135deg,#f8fbfa_0%,#edf5f0_48%,#fbfaf4_100%)]">
        <div className="mx-auto grid min-h-[88vh] w-full max-w-7xl gap-10 px-5 py-6 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:px-10">
          <nav className="col-span-full flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Zap className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">华电电力专利智能体库</p>
                <p className="text-xs text-muted-foreground">
                  22 patent documents and agent links
                </p>
              </div>
            </div>
            <a
              className="hidden h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted sm:inline-flex"
              href="#agent-links"
            >
              智能体链接
              <ArrowRight className="size-4" />
            </a>
          </nav>

          <div className="flex flex-col justify-center pb-4">
            <Badge className="mb-5 w-fit bg-emerald-800 text-white">
              已纳入 19 项国内专利 + 3 项 PCT/国际申请材料
            </Badge>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              电力发明专利及智能体应用门户
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
              网站已按你提供的专利全文和申请文件建立内容框架，覆盖数字化电力系统、多功能智能体、
              电网出清、源网厂协同、新能源预测、火电调峰、煤质参数和国际专利布局。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
                href="#patent-library"
              >
                查看专利库
                <FileText className="size-4" />
              </a>
              <a
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-secondary px-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                href="#api-rules"
              >
                API 调用规则
                <KeyRound className="size-4" />
              </a>
            </div>
          </div>

          <div className="flex items-center lg:justify-end">
            <div className="w-full max-w-xl rounded-lg border border-emerald-900/15 bg-white/86 p-5 shadow-2xl shadow-emerald-900/10 backdrop-blur">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-950">
                    专利智能体总览
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Patent corpus, agent orchestration and API contract
                  </p>
                </div>
                <Badge variant="outline" className="border-emerald-700 text-emerald-800">
                  资料已归并
                </Badge>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['国内专利材料', '19 份', FileText],
                  ['国际申请材料', '3 份', Network],
                  ['主题智能体', '5 类', Bot],
                  ['API 规则', '已发布', ShieldCheck],
                ].map(([label, value, Icon]) => (
                  <div className="rounded-md border border-border bg-slate-50 p-4" key={label as string}>
                    <Icon className="mb-5 size-5 text-emerald-700" />
                    <p className="text-xs text-muted-foreground">{label as string}</p>
                    <p className="mt-1 text-2xl font-semibold text-slate-950">
                      {value as string}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-md bg-slate-950 p-4 font-mono text-xs leading-6 text-emerald-100">
                <p>corpus: domestic_patents[1..19] + pct_family[20..22]</p>
                <p>agents: mining + digital_grid + dispatch + renewable + coal</p>
                <p>guardrail: human_review_required = true</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="digital-system" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="mb-8 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold text-emerald-800">System Method</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-normal">
              基于资料的智能体应用框架
            </h2>
          </div>
          <p className="text-sm leading-7 text-muted-foreground">
            框架把专利文本、PCT 申请、运行数据和业务场景汇聚到统一知识底座，由不同智能体负责检索、
            归纳、权利要求映射、工程应用建议和安全复核。
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {flow.map(([title, text], index) => {
            const icons = [DatabaseZap, SearchCheck, BrainCircuit, BadgeCheck];
            const Icon = icons[index];
            return (
              <Card className="rounded-lg" key={title}>
                <CardHeader>
                  <Icon className="mb-4 size-6 text-emerald-700" />
                  <CardTitle>{title}</CardTitle>
                  <CardDescription className="leading-6">{text}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="agent-links" className="border-y border-border bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-300">Agent Links</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-normal">
                相关智能体链接
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-300">
              每个入口对应一个专利主题智能体，点击即可跳转到站内主题区或 API 元数据接口。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {agentLinks.map((agent) => (
              <a
                className="rounded-lg border border-white/12 bg-white/7 p-5 transition-colors hover:bg-white/12"
                href={agent.href}
                key={agent.title}
              >
                <Bot className="mb-5 size-6 text-emerald-300" />
                <h3 className="font-semibold">{agent.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{agent.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="patent-library" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-emerald-800">Patent Library</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-normal">
            专利与申请材料清单
          </h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {patentGroups.map((group) => (
            <div
              id={
                group.name.includes('调度') ? 'dispatch-control' :
                group.name.includes('煤电') ? 'thermal-coal' :
                undefined
              }
              key={group.name}
            >
              <PatentGroup group={group} />
            </div>
          ))}
        </div>
      </section>

      <section id="api-rules" className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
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
                  外部系统可先访问元数据接口读取规则，再按业务端点对接智能体服务。
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {apiRules.map(([name, value]) => (
                  <div className="rounded-md border border-border p-3" key={name}>
                    <p className="text-xs font-semibold text-slate-500">{name}</p>
                    <p className="mt-1 break-words text-sm leading-6 text-slate-900">
                      {value}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CircuitBoard className="size-5 text-emerald-700" />
                  推荐业务端点
                </CardTitle>
                <CardDescription>
                  当前站点提供 API 规则说明；真实业务调用可在后端智能体服务中实现。
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  ['POST', '/v1/patent/analyze', '专利交底、权利要求、技术效果和规避风险分析。'],
                  ['POST', '/v1/agent/dispatch', '按资料主题调用专利挖掘、调度、新能源、煤电等智能体。'],
                  ['POST', '/v1/grid/control-plan', '生成电网、电厂侧协同控制和安全校验建议。'],
                  ['GET', '/v1/jobs/{job_id}', '查询异步任务状态、阶段结果和最终报告。'],
                ].map(([method, path, text]) => (
                  <div className="grid gap-3 rounded-md border border-border p-3 sm:grid-cols-[86px_1fr]" key={path}>
                    <Badge className="h-6 w-fit bg-slate-950 text-white">{method}</Badge>
                    <div>
                      <p className="font-mono text-sm text-slate-950">{path}</p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          <div className="mt-5 rounded-lg border border-emerald-900/15 bg-emerald-50 p-5">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-1 size-5 shrink-0 text-emerald-700" />
              <p className="text-sm leading-7 text-slate-800">
                重要边界：网站中的智能体链接是面向专利材料组织、方案检索、规则说明和应用规划的入口。
                涉及电网调度、保护定值、负荷转供或设备动作时，输出必须作为建议进入人工复核流程。
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
