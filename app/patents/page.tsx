'use client';
/* localized-jsx */
import { useLocale } from '@/components/locale-provider';
import LocaleSwitch from '@/components/locale-switch';
import SiteStatsPanel from '@/components/site-stats';

import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  CircuitBoard,
  Clipboard,
  Code2,
  DatabaseZap,
  Download,
  FileSearch,
  FileText,
  Gauge,
  KeyRound,
  Link as LinkIcon,
  Network,
  PlayCircle,
  Search,
  Send,
  ServerCog,
  ShieldCheck,
  Sparkles,
  UserCheck,
  XCircle,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Locale } from '@/lib/i18n';
import { readSiteStats, recordPatentDownload } from '@/lib/site-stats';

type Patent = {
  id: string;
  title: string;
  group: string;
  layer: string;
  href: string;
  essence: string;
  agent: string;
  tags: string[];
};

type PatentView = {
  title: string;
  group: string;
  essence: string;
  agent: string;
  tags: string[];
};

type AccessRequest = {
  id: string;
  patentId: string;
  patentTitle: string;
  name: string;
  organization: string;
  email: string;
  purpose: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
};

type Lang = 'zh' | 'en';

const uiText = {
  zh: {
    brand: '华电电力专利智能体库',
    brandSub: 'Patent corpus, query and agent mapping',
    navAgents: '智能体模块',
    badge: '22 份专利/PCT 文件已上传并可链接查询',
    heroTitle: '电力发明专利及智能体应用门户',
    heroBody:
      '首页已归纳每份专利的核心要义，并将专利能力映射到 L1 数据基座、L2 算子库、L3 场景智能体和 L4 生态拓展。可直接搜索专利、查看核心要义、进入相关智能体模块；原文 PDF 通过申请访问流程获取，智能体程序可下载后部署到华为昇腾 910B 算力服务器运行。',
    queryPatent: '查询专利',
    appModules: '应用模块',
    viewArchitecture: '查看架构图',
    opcomRef: 'OPCOM 市场参考',
    downloadProgram: '下载 910B 程序',
    heroSummary: '首页核心归纳',
    heroSummarySub: '资料 - 能力 - 智能体 - 链接',
    searchable: '可查询',
    wechatLabel: '申请授权微信号',
    wechatText:
      '提交申请后复制微信审批消息给管理员；管理员通过后，专利列表中对应条目显示下载状态。',
    applicationTitle: '电力智能应用模块',
    applicationBody:
      '在原有专利库和智能体模块上增加应用层，面向光功率预测、储能、电力交易、故障诊断和运维场景进行窗口化配置、调用方案生成和结果说明。',
    forecastTitle: '光功率预测调用窗口',
    forecastDesc:
      '选择数据源、清洗流程、模型、算力和算法环境，生成一套可执行的预测调用方案。',
    dataSource: '数据源选取',
    model: '模型选择',
    compute: '算力选择',
    algorithm: '算法选择',
    cleaning: '数据清洗流程',
    autoRun: '自动执行',
    currentConfig: '当前配置',
    generatePlan: '生成调用方案',
    architectureTitle: '专利能力映射架构图',
    architectureBody:
      '图中 L1-L4 和底部“专利能力来源映射”区域已加链接，点击可跳转到对应内容区。',
    opcomTitle: '罗马尼亚 OPCOM 电力交易市场参考',
    opcomBody:
      '已把 OPCOM 官网栏目整理为中文市场参考框架，用于对比中国电力交易中的日前、日内、中长期合同、绿证、天然气联动、结算和市场监管规则。原始来源保留为',
    opcomSource: 'OPCOM 官方网站',
    opcomNote: '，本站不替代官方实时数据。',
    mappingTitle: '与本站智能体能力的对应关系',
    mappingDesc:
      'OPCOM 市场栏目可作为电力交易规则、数据字段和跨市场联动的样例库。',
    dataFlow: '可落地的数据流',
    dataFlowItems: [
      '1. 采集：交易结果、产品规则、公告、参与者、清算和监管报告。',
      '2. 标准化：统一市场、产品、时段、价格、电量、容量、状态和来源字段。',
      '3. 入库：形成市场数据表、规则表、异常事件表和审计日志。',
      '4. 调用：由出清、预测、合规、专利检索智能体按场景读取并生成建议。',
    ],
    apiRules: '查看 API 规则',
    agentTitle: '由专利生成的相关智能体模块',
    agentBody:
      '每个智能体都绑定相关专利编号，并提供昇腾 910B Python 程序下载、源码查看和站内运行演示。',
    runAgent: '运行智能体',
    downloadCode: '下载程序',
    editSource: '修改源码',
    currentPatent: '当前申请专利',
    choosePatent: '请先在下方专利列表中点击“申请访问”',
    name: '姓名',
    namePlaceholder: '申请人姓名',
    organization: '单位',
    organizationPlaceholder: '单位/部门',
    email: '邮箱',
    emailPlaceholder: '用于授权的邮箱',
    adminWechat: '管理员微信',
    purpose: '访问用途',
    purposePlaceholder: '例如：项目申报、技术调研、专利族梳理、智能体演示',
    approvalMessage: '微信审批消息',
    approvalEmpty: '选择专利并填写信息后自动生成。',
    submitRequest: '提交申请',
    copyMessage: '复制微信消息',
    copied: '已复制',
    approvalNote:
      '当前网页会生成可复制的微信审批消息；若要让管理员微信里直接出现“通过/不通过”按钮并自动回写，需要接入企业微信、公众号或小程序审批接口。',
    adminPanel: '管理员审批面板',
    adminPanelDesc:
      '管理员收到微信消息后，可在这里对对应专利申请点击通过或不通过；通过后申请人页面会显示下载状态。',
    noRequests: '暂无申请。请先在专利列表中选择专利并提交申请。',
    approvedStatus: '已通过',
    rejectedStatus: '未通过',
    pendingStatus: '待审核',
    approve: '通过',
    reject: '不通过',
    purposeLabel: '用途',
    approvedHint:
      '已通过：申请人可回到专利列表，点击对应条目的“下载原文”保存 PDF。',
    ascendPanel: '昇腾 910B 运行面板',
    ascendPanelBody:
      '网页按钮会生成对应智能体的运行命令和结果摘要；下载的 Python 程序可部署到已安装 CANN、MindSpore Ascend 版和 910B 驱动的服务器上执行。',
    ascendEmpty:
      '点击上方任一“运行智能体”，这里会显示该专利智能体的 910B 运行命令、输入专利范围和输出摘要。',
    accessTitle: '申请访问专利原文与智能体能力',
    accessBody:
      '访客可先在首页查询核心要义。需要查看 22 份发明专利/PCT 原文或进入完整智能体能力时，请提交访问申请，由管理员确认后加入访问白名单。',
    patentQueryTitle: '首页专利查询与核心要义',
    searchPlaceholder: '例如：智能体、光伏、出清、煤耗、PCT、调度',
    shown: '当前显示',
    materials: '份材料',
  },
  en: {
    brand: 'Power Patent Agent Library',
    brandSub: 'Patent corpus, application modules and agent mapping',
    navAgents: 'Agent Modules',
    badge: '22 patent/PCT files are indexed and linked',
    heroTitle: 'Power Patent and Agent Application Portal',
    heroBody:
      'The site summarizes each patent, maps patent capabilities to the L1 data foundation, L2 operator library, L3 scenario agents and L4 ecosystem layer, and provides search, application modules, OPCOM market references and Ascend 910B program downloads.',
    queryPatent: 'Search Patents',
    appModules: 'Applications',
    viewArchitecture: 'Architecture',
    opcomRef: 'OPCOM Reference',
    downloadProgram: 'Download 910B Program',
    heroSummary: 'Site Summary',
    heroSummarySub: 'Files - capabilities - agents - links',
    searchable: 'Searchable',
    wechatLabel: 'Authorization WeChat',
    wechatText:
      'After submitting a request, copy the approval message to the administrator. Once approved, the relevant patent item will show the download state.',
    applicationTitle: 'Power Application Modules',
    applicationBody:
      'An application layer has been added on top of the patent library and agent modules for PV power forecasting, energy storage, power trading, fault diagnosis and power operations.',
    forecastTitle: 'PV Power Forecasting Call Window',
    forecastDesc:
      'Select the data source, cleaning flow, model, compute platform and algorithm environment to generate an executable forecasting plan.',
    dataSource: 'Data Source',
    model: 'Model',
    compute: 'Compute',
    algorithm: 'Algorithm Environment',
    cleaning: 'Data Cleaning Flow',
    autoRun: 'Auto Run',
    currentConfig: 'Current Configuration',
    generatePlan: 'Generate Call Plan',
    architectureTitle: 'Patent Capability Architecture Map',
    architectureBody:
      'The L1-L4 layers and patent capability source area are linked to the corresponding sections.',
    opcomTitle: 'Romanian OPCOM Power Market Reference',
    opcomBody:
      'OPCOM website sections are organized here as a market reference for day-ahead, intraday, bilateral contracts, green certificates, gas linkage, settlement and market surveillance. Original source:',
    opcomSource: 'OPCOM Official Website',
    opcomNote: '. This site does not replace official real-time data.',
    mappingTitle: 'Mapping to This Site’s Agent Capabilities',
    mappingDesc:
      'OPCOM sections provide useful examples for market rules, data fields and cross-market coordination.',
    dataFlow: 'Implementable Data Flow',
    dataFlowItems: [
      '1. Collect trading results, product rules, announcements, participants, settlement and surveillance reports.',
      '2. Standardize market, product, interval, price, energy, capacity, status and source fields.',
      '3. Store market data, rule tables, abnormal events and audit logs.',
      '4. Invoke clearing, forecasting, compliance and patent-mining agents by scenario.',
    ],
    apiRules: 'View API Rules',
    agentTitle: 'Agent Modules Generated from Patents',
    agentBody:
      'Each agent is bound to patent IDs and provides Ascend 910B Python downloads, source viewing and in-site run demos.',
    runAgent: 'Run Agent',
    downloadCode: 'Download Code',
    editSource: 'Edit Source',
    currentPatent: 'Selected Patent',
    choosePatent: 'Select a patent below and click “Request access” first.',
    name: 'Name',
    namePlaceholder: 'Applicant name',
    organization: 'Organization',
    organizationPlaceholder: 'Organization / department',
    email: 'Email',
    emailPlaceholder: 'Authorization email',
    adminWechat: 'Administrator WeChat',
    purpose: 'Access Purpose',
    purposePlaceholder:
      'Example: project application, technical research, patent-family mapping, agent demo',
    approvalMessage: 'Approval Message',
    approvalEmpty:
      'Select a patent and fill in the form to generate the message.',
    submitRequest: 'Submit Request',
    copyMessage: 'Copy Message',
    copied: 'Copied',
    approvalNote:
      'This page generates a copyable approval message. Direct approve/reject buttons in WeChat require Enterprise WeChat, official-account or mini-program integration.',
    adminPanel: 'Administrator Review Panel',
    adminPanelDesc:
      'After receiving the message, the administrator can approve or reject the patent request here. Approved items show the download state.',
    noRequests:
      'No requests yet. Select a patent and submit an access request first.',
    approvedStatus: 'Approved',
    rejectedStatus: 'Rejected',
    pendingStatus: 'Pending',
    approve: 'Approve',
    reject: 'Reject',
    purposeLabel: 'Purpose',
    approvedHint:
      'Approved: the applicant can return to the patent list and download the corresponding PDF.',
    ascendPanel: 'Ascend 910B Run Panel',
    ascendPanelBody:
      'Buttons generate run commands and result summaries. The downloaded Python program can run on servers with CANN, MindSpore Ascend and Ascend 910B drivers.',
    ascendEmpty:
      'Click any “Run Agent” button above to show its 910B command, patent scope and output summary.',
    accessTitle: 'Request Access to Patent Files and Agent Capabilities',
    accessBody:
      'Visitors can search summaries first. To view the 22 patent/PCT PDFs or full agent capabilities, submit an access request for administrator approval.',
    patentQueryTitle: 'Patent Search and Core Summaries',
    searchPlaceholder:
      'Try: agent, PV, clearing, coal consumption, PCT, dispatch',
    shown: 'Showing',
    materials: 'materials',
  },
};

const patents: Patent[] = [
  {
    id: '01',
    title: '基于多功能智能体的数字化电力系统的构建方法及装置',
    group: '数字化电力系统与智能体',
    layer: 'L2/L3',
    href: '/patents/patent-01.pdf',
    essence:
      '构建由多功能智能体驱动的数字化电力系统，把数据采集、特征提取、算子封装、场景智能体生成和协同验证串成闭环。',
    agent: '多功能智能体编排智能体',
    tags: ['智能体', '数字化电力系统', '算子库', '场景构建'],
  },
  {
    id: '02',
    title: '一种数字化电力系统的构建方法及相关装置',
    group: '数字化电力系统与智能体',
    layer: 'L1/L2',
    href: '/patents/patent-02.pdf',
    essence:
      '面向电力系统对象、业务流程和运行数据建立数字化映射，为后续预测、调度、控制和智能体调用提供统一底座。',
    agent: '数字电力系统建模智能体',
    tags: ['数据底座', '系统建模', '对象关联'],
  },
  {
    id: '03',
    title: '协同多生产要素',
    group: '协同优化与综合建模',
    layer: 'L2/L4',
    href: '/patents/patent-03.pdf',
    essence:
      '围绕大机小网、源网荷储、机组、煤耗和市场要素建立协同控制关系，提升跨主体运行优化能力。',
    agent: '多生产要素协同智能体',
    tags: ['协同优化', '源网荷储', '多要素'],
  },
  {
    id: '04',
    title: '风电风机点位',
    group: '新能源预测与控制',
    layer: 'L1/L2',
    href: '/patents/patent-04.pdf',
    essence:
      '结合风机点位、风速风向、出力状态和历史运行数据，支撑风电场选址、点位评估和发电效率优化。',
    agent: '风电点位评估智能体',
    tags: ['风电', '点位', '资源评估'],
  },
  {
    id: '05',
    title: '光伏有功无功',
    group: '新能源预测与控制',
    layer: 'L1/L2',
    href: '/patents/patent-05.pdf',
    essence:
      '围绕光伏照射、天气、有功/无功、温度气象等数据形成控制与评估方法，提高并网友好性和电压支撑能力。',
    agent: '光伏有功无功控制智能体',
    tags: ['光伏', '有功', '无功', '并网控制'],
  },
  {
    id: '06',
    title: '火电高频次调峰',
    group: '煤电、煤质与能耗建模',
    layer: 'L2/L3',
    href: '/patents/patent-06.pdf',
    essence:
      '面向火电机组高频调峰建立运行状态、寿命消耗、安全约束和经济性评估模型，支撑灵活性调度。',
    agent: '火电调峰评估智能体',
    tags: ['火电', '调峰', '寿命', '安全'],
  },
  {
    id: '07',
    title: '电网网格',
    group: '电网调度、出清与协同控制',
    layer: 'L1/L2',
    href: '/patents/patent-07.pdf',
    essence:
      '基于电网拓扑、线路参数、负荷与运行状态进行网格结构构建和分区分析，为调度控制提供空间化结构基础。',
    agent: '电网网格建模智能体',
    tags: ['电网拓扑', '网格结构', '运行状态'],
  },
  {
    id: '08',
    title: '电网出清',
    group: '电网调度、出清与协同控制',
    layer: 'L2',
    href: '/patents/patent-08.pdf',
    essence:
      '以市场电价、交易数据、出清结果和规则数据为输入，形成电网出清方案、约束校验与风险提示。',
    agent: '交易出清智能体',
    tags: ['市场交易', '出清', '约束校验'],
  },
  {
    id: '09',
    title: '大机小网',
    group: '协同优化与综合建模',
    layer: 'L2/L3',
    href: '/patents/patent-09.pdf',
    essence:
      '针对大容量机组接入弱网或小网场景，识别稳定性、调频、潮流和运行协调风险，生成多维协同优化建议。',
    agent: '大机小网协同智能体',
    tags: ['大机小网', '稳定性', '协同控制'],
  },
  {
    id: '10',
    title: '一种煤电联动采用技术参数设计的方法',
    group: '煤电、煤质与能耗建模',
    layer: 'L1/L2',
    href: '/patents/patent-10.pdf',
    essence:
      '将煤质、锅炉、机组、环保和经济参数联动建模，形成煤电耦合运行的技术参数设计方法。',
    agent: '煤电联动参数智能体',
    tags: ['煤电联动', '技术参数', '机组优化'],
  },
  {
    id: '11',
    title: '基于节能减排及稳定安全性的电网电厂侧调度控制方法',
    group: '电网调度、出清与协同控制',
    layer: 'L2/L4',
    href: '/patents/patent-11.pdf',
    essence:
      '兼顾节能减排、稳定安全和电厂侧响应能力，生成调度控制策略并进行安全性与低碳目标校验。',
    agent: '节能安全调度智能体',
    tags: ['节能减排', '稳定安全', '调度控制'],
  },
  {
    id: '12',
    title: '一种电站热耗煤耗建模评估方法',
    group: '煤电、煤质与能耗建模',
    layer: 'L2',
    href: '/patents/patent-12.pdf',
    essence:
      '建立热耗、煤耗与运行工况之间的评估模型，输出能效诊断、异常识别和优化运行建议。',
    agent: '热耗煤耗评估智能体',
    tags: ['热耗', '煤耗', '能效评估'],
  },
  {
    id: '13',
    title: '一种电网及关联电厂的协同控制方法及相关装置',
    group: '电网调度、出清与协同控制',
    layer: 'L2/L4',
    href: '/patents/patent-13.pdf',
    essence:
      '把电网运行约束与关联电厂响应能力统一考虑，形成网厂协同控制、计划修正和安全校验机制。',
    agent: '网厂协同控制智能体',
    tags: ['网厂协同', '控制策略', '安全校验'],
  },
  {
    id: '14',
    title: '一种发电调度的方法及相关装置',
    group: '电网调度、出清与协同控制',
    layer: 'L2',
    href: '/patents/patent-14.pdf',
    essence:
      '根据负荷、机组、约束和预测信息生成发电调度方案，并支持计划修正、控制校验和调度执行建议。',
    agent: '发电调度智能体',
    tags: ['发电调度', '计划修正', '负荷预测'],
  },
  {
    id: '15',
    title: '一种发电功率的预测方法和装置',
    group: '新能源预测与控制',
    layer: 'L2',
    href: '/patents/patent-15.pdf',
    essence:
      '利用历史功率、气象、设备状态等数据预测发电功率，为调度计划、出力评估和风险预警提供输入。',
    agent: '发电功率预测智能体',
    tags: ['功率预测', '气象数据', '调度输入'],
  },
  {
    id: '16',
    title: '一种光伏发电功率的短期预测方法和装置',
    group: '新能源预测与控制',
    layer: 'L2',
    href: '/patents/patent-16.pdf',
    essence:
      '聚焦短期光伏功率预测，融合天气、辐照、组件状态和历史出力，服务日前、日内和实时调度。',
    agent: '光伏短期预测智能体',
    tags: ['光伏预测', '短期预测', '辐照'],
  },
  {
    id: '17',
    title: '一种基于煤质参数确定煤质量的方法和装置',
    group: '煤电、煤质与能耗建模',
    layer: 'L1/L2',
    href: '/patents/patent-17.pdf',
    essence:
      '根据煤质参数识别煤质量等级和燃用适配性，为入厂验收、掺烧策略和燃烧优化提供量化依据。',
    agent: '煤质参数识别智能体',
    tags: ['煤质参数', '煤质量', '掺烧优化'],
  },
  {
    id: '18',
    title: '一种发电功率的预测方法和装置',
    group: '新能源预测与控制',
    layer: 'L2',
    href: '/patents/patent-18.pdf',
    essence:
      '补充发电功率预测的数据清洗、特征构造、模型修正和预测结果评估机制。',
    agent: '功率预测校正智能体',
    tags: ['功率预测', '模型修正', '数据清洗'],
  },
  {
    id: '19',
    title: '煤炉煤参数的确定方法、装置及设备',
    group: '煤电、煤质与能耗建模',
    layer: 'L1/L2',
    href: '/patents/patent-19.pdf',
    essence:
      '确定煤炉运行相关煤参数，关联锅炉状态、煤质、燃烧效率和污染排放，支撑设备运行优化。',
    agent: '锅炉煤参优化智能体',
    tags: ['锅炉', '煤参数', '燃烧优化'],
  },
  {
    id: '20',
    title: 'OP2524-EP-1525 specification',
    group: 'PCT 与国际申请材料',
    layer: 'L4',
    href: '/patents/patent-20.pdf',
    essence:
      'PCT/欧洲阶段说明书材料，承接数字化电力系统、智能体构建和国际专利族布局。',
    agent: '国际专利族映射智能体',
    tags: ['PCT', 'EPO', '国际申请'],
  },
  {
    id: '21',
    title: 'WO_2026129999_A1',
    group: 'PCT 与国际申请材料',
    layer: 'L4',
    href: '/patents/patent-21.pdf',
    essence: '国际公布文本，用于展示海外公开版本、专利族关系和国际保护路径。',
    agent: '国际公开文本解析智能体',
    tags: ['WO', '国际公布', '专利族'],
  },
  {
    id: '22',
    title: 'OP2525-EP-1789 specification as filed with the EPO',
    group: 'PCT 与国际申请材料',
    layer: 'L4',
    href: '/patents/patent-22.pdf',
    essence:
      'EPO 提交版本说明书，用于支撑海外申请状态、技术方案映射和权利要求对比。',
    agent: 'EPO 文本对比智能体',
    tags: ['EPO', '说明书', '权利要求对比'],
  },
];

const groups = [
  '全部',
  ...Array.from(new Set(patents.map((item) => item.group))),
];

const groupLabelsEn: Record<string, string> = {
  全部: 'All',
  数字化电力系统与智能体: 'Digital Power Systems and Agents',
  协同优化与综合建模: 'Collaborative Optimization and Integrated Modeling',
  新能源预测与控制: 'Renewable Forecasting and Control',
  '煤电、煤质与能耗建模': 'Coal Power, Coal Quality and Energy-Use Modeling',
  '电网调度、出清与协同控制': 'Grid Dispatch, Clearing and Coordinated Control',
  'PCT 与国际申请材料': 'PCT and International Application Materials',
};

const patentTranslations: Record<string, PatentView> = {
  '01': {
    title:
      'Method and Apparatus for Building a Digital Power System Based on Multifunctional Agents',
    group: groupLabelsEn['数字化电力系统与智能体'],
    essence:
      'Builds a digital power system driven by multifunctional agents, connecting data collection, feature extraction, operator packaging, scenario-agent generation and collaborative validation into one loop.',
    agent: 'Multifunctional Agent Orchestration Agent',
    tags: [
      'Agents',
      'Digital power system',
      'Operator library',
      'Scenario building',
    ],
  },
  '02': {
    title: 'Method and Related Apparatus for Building a Digital Power System',
    group: groupLabelsEn['数字化电力系统与智能体'],
    essence:
      'Creates digital mappings for power-system objects, business processes and operating data, providing a unified base for forecasting, dispatch, control and agent calls.',
    agent: 'Digital Power System Modeling Agent',
    tags: ['Data foundation', 'System modeling', 'Object linkage'],
  },
  '03': {
    title: 'Collaborative Method for Multiple Production Factors',
    group: groupLabelsEn['协同优化与综合建模'],
    essence:
      'Builds coordination relationships across large-unit small-grid scenarios, source-grid-load-storage resources, generating units, coal consumption and market factors.',
    agent: 'Multi-Factor Coordination Agent',
    tags: [
      'Collaborative optimization',
      'Source-grid-load-storage',
      'Multiple factors',
    ],
  },
  '04': {
    title: 'Wind Turbine Site-Point Evaluation Method',
    group: groupLabelsEn['新能源预测与控制'],
    essence:
      'Combines turbine locations, wind speed and direction, output state and historical operation data to support wind-farm siting, point evaluation and generation-efficiency optimization.',
    agent: 'Wind Site Evaluation Agent',
    tags: ['Wind power', 'Site points', 'Resource evaluation'],
  },
  '05': {
    title: 'PV Active and Reactive Power Control Method',
    group: groupLabelsEn['新能源预测与控制'],
    essence:
      'Uses irradiance, weather, active/reactive power and temperature data to form control and assessment methods that improve grid-friendliness and voltage support.',
    agent: 'PV Active-Reactive Control Agent',
    tags: ['PV', 'Active power', 'Reactive power', 'Grid connection control'],
  },
  '06': {
    title: 'High-Frequency Peak-Shaving Method for Thermal Power',
    group: groupLabelsEn['煤电、煤质与能耗建模'],
    essence:
      'Models operating state, life consumption, safety constraints and economics for high-frequency thermal-unit peak shaving and flexible dispatch.',
    agent: 'Thermal Peak-Shaving Assessment Agent',
    tags: ['Thermal power', 'Peak shaving', 'Equipment life', 'Safety'],
  },
  '07': {
    title: 'Power Grid Mesh Modeling Method',
    group: groupLabelsEn['电网调度、出清与协同控制'],
    essence:
      'Builds grid mesh structures and partition analysis from topology, line parameters, load and operating state, providing a spatial basis for dispatch control.',
    agent: 'Grid Mesh Modeling Agent',
    tags: ['Grid topology', 'Mesh structure', 'Operating state'],
  },
  '08': {
    title: 'Power Market Clearing Method',
    group: groupLabelsEn['电网调度、出清与协同控制'],
    essence:
      'Uses market prices, trading data, clearing results and rule data to form clearing plans, constraint checks and risk prompts.',
    agent: 'Trading Clearing Agent',
    tags: ['Market trading', 'Clearing', 'Constraint checking'],
  },
  '09': {
    title: 'Large-Unit Small-Grid Coordination Method',
    group: groupLabelsEn['协同优化与综合建模'],
    essence:
      'Identifies stability, frequency regulation, power-flow and operational coordination risks when large units connect to weak or small grids.',
    agent: 'Large-Unit Small-Grid Coordination Agent',
    tags: ['Large-unit small-grid', 'Stability', 'Coordinated control'],
  },
  '10': {
    title: 'Technical Parameter Design Method for Coal-Power Coordination',
    group: groupLabelsEn['煤电、煤质与能耗建模'],
    essence:
      'Links coal quality, boiler, unit, environmental and economic parameters to model coal-power coupling and technical parameter design.',
    agent: 'Coal-Power Parameter Agent',
    tags: [
      'Coal-power coordination',
      'Technical parameters',
      'Unit optimization',
    ],
  },
  '11': {
    title:
      'Grid and Plant-Side Dispatch Control Method Based on Energy Saving, Emission Reduction and Stability',
    group: groupLabelsEn['电网调度、出清与协同控制'],
    essence:
      'Generates dispatch-control strategies while balancing energy saving, emissions reduction, system stability and plant-side response capability.',
    agent: 'Energy-Saving Safety Dispatch Agent',
    tags: [
      'Energy saving',
      'Emission reduction',
      'Stability',
      'Dispatch control',
    ],
  },
  '12': {
    title:
      'Power Plant Heat-Rate and Coal-Consumption Modeling Assessment Method',
    group: groupLabelsEn['煤电、煤质与能耗建模'],
    essence:
      'Models heat rate, coal consumption and operating conditions to output efficiency diagnosis, anomaly detection and optimized operation suggestions.',
    agent: 'Heat-Rate and Coal-Consumption Assessment Agent',
    tags: ['Heat rate', 'Coal consumption', 'Efficiency assessment'],
  },
  '13': {
    title:
      'Coordinated Control Method and Related Apparatus for Power Grids and Associated Plants',
    group: groupLabelsEn['电网调度、出清与协同控制'],
    essence:
      'Considers grid operating constraints and associated plant response capability together to support grid-plant coordination, plan correction and safety checks.',
    agent: 'Grid-Plant Coordinated Control Agent',
    tags: ['Grid-plant coordination', 'Control strategy', 'Safety check'],
  },
  '14': {
    title: 'Power Generation Dispatch Method and Related Apparatus',
    group: groupLabelsEn['电网调度、出清与协同控制'],
    essence:
      'Generates generation-dispatch plans from load, units, constraints and forecasts, supporting plan correction, control checks and dispatch execution advice.',
    agent: 'Generation Dispatch Agent',
    tags: ['Generation dispatch', 'Plan correction', 'Load forecasting'],
  },
  '15': {
    title: 'Power Generation Forecasting Method and Apparatus',
    group: groupLabelsEn['新能源预测与控制'],
    essence:
      'Uses historical power, weather and equipment state data to forecast generation power for dispatch plans, output assessment and risk warnings.',
    agent: 'Generation Power Forecasting Agent',
    tags: ['Power forecasting', 'Weather data', 'Dispatch input'],
  },
  '16': {
    title: 'Short-Term PV Power Forecasting Method and Apparatus',
    group: groupLabelsEn['新能源预测与控制'],
    essence:
      'Focuses on short-term PV forecasting by combining weather, irradiance, module state and historical output for day-ahead, intraday and real-time dispatch.',
    agent: 'Short-Term PV Forecasting Agent',
    tags: ['PV forecasting', 'Short-term forecasting', 'Irradiance'],
  },
  '17': {
    title:
      'Method and Apparatus for Determining Coal Quality Based on Coal-Quality Parameters',
    group: groupLabelsEn['煤电、煤质与能耗建模'],
    essence:
      'Identifies coal-quality grades and combustion suitability from coal-quality parameters for acceptance, blending strategy and combustion optimization.',
    agent: 'Coal-Quality Parameter Recognition Agent',
    tags: ['Coal-quality parameters', 'Coal quality', 'Blending optimization'],
  },
  '18': {
    title:
      'Power Generation Forecasting Method and Apparatus with Correction Mechanisms',
    group: groupLabelsEn['新能源预测与控制'],
    essence:
      'Adds data cleaning, feature construction, model correction and forecast-result evaluation mechanisms for power generation forecasting.',
    agent: 'Power Forecast Correction Agent',
    tags: ['Power forecasting', 'Model correction', 'Data cleaning'],
  },
  '19': {
    title:
      'Method, Apparatus and Device for Determining Coal Parameters of a Boiler',
    group: groupLabelsEn['煤电、煤质与能耗建模'],
    essence:
      'Determines boiler-related coal parameters and links boiler state, coal quality, combustion efficiency and emissions for equipment optimization.',
    agent: 'Boiler Coal-Parameter Optimization Agent',
    tags: ['Boiler', 'Coal parameters', 'Combustion optimization'],
  },
  '20': {
    title: 'OP2524-EP-1525 Specification',
    group: groupLabelsEn['PCT 与国际申请材料'],
    essence:
      'European/PCT-stage specification materials supporting digital power systems, agent construction and international patent-family strategy.',
    agent: 'International Patent-Family Mapping Agent',
    tags: ['PCT', 'EPO', 'International application'],
  },
  '21': {
    title: 'WO_2026129999_A1 International Publication',
    group: groupLabelsEn['PCT 与国际申请材料'],
    essence:
      'International publication text used to present overseas publication versions, patent-family relationships and international protection paths.',
    agent: 'International Publication Parsing Agent',
    tags: ['WO', 'International publication', 'Patent family'],
  },
  '22': {
    title: 'OP2525-EP-1789 Specification as Filed with the EPO',
    group: groupLabelsEn['PCT 与国际申请材料'],
    essence:
      'EPO filing version used for overseas application status, technical-solution mapping and claim comparison.',
    agent: 'EPO Text Comparison Agent',
    tags: ['EPO', 'Specification', 'Claim comparison'],
  },
};

function getPatentView(patent: Patent, lang: Lang): PatentView {
  return lang === 'en' ? patentTranslations[patent.id] : patent;
}

const agentModules = [
  {
    title: '专利挖掘智能体',
    key: 'orchestrator',
    icon: FileSearch,
    href: '#patent-library',
    scope: '对 22 份 PDF 进行检索、归纳、权利要求线索抽取和保护范围映射。',
    patents: ['01', '02', '20', '21', '22'],
    runText: '运行专利语义检索、核心要义聚类、权利要求线索抽取和专利族映射。',
  },
  {
    title: '算子封装智能体',
    key: 'digital_system',
    icon: BrainCircuit,
    href: '#architecture-map',
    scope: '把预测、调度、出清、热耗煤耗、协同控制等方法封装为可调用能力算子。',
    patents: ['01', '11', '13', '14', '15', '16', '18'],
    runText: '运行数据对象识别、能力算子注册、输入输出参数校验和组合编排。',
  },
  {
    title: '新能源预测智能体',
    key: 'renewable',
    icon: Gauge,
    href: '#renewable',
    scope: '关联风电点位、光伏有功无功、短期功率预测和发电功率修正。',
    patents: ['04', '05', '15', '16', '18'],
    runText: '运行风电点位评估、光伏有功无功控制、短期功率预测和偏差校正。',
  },
  {
    title: '调度出清智能体',
    key: 'dispatch',
    icon: CircuitBoard,
    href: '#dispatch',
    scope: '支撑市场出清、发电调度、网厂协同、大机小网和稳定安全校验。',
    patents: ['07', '08', '09', '11', '13', '14'],
    runText: '运行电网网格约束识别、市场出清复核、发电调度和网厂协同校验。',
  },
  {
    title: '煤电参数智能体',
    key: 'thermal',
    icon: DatabaseZap,
    href: '#thermal',
    scope: '面向火电调峰、煤质参数、锅炉煤参、热耗煤耗和煤电联动。',
    patents: ['06', '10', '12', '17', '19'],
    runText: '运行火电调峰风险、煤质参数识别、锅炉煤参优化和热耗煤耗评估。',
  },
  {
    title: '生态集成智能体',
    key: 'international',
    icon: Network,
    href: '#api-rules',
    scope: '管理 API 规则、智能体注册、能力共享、审计日志和国际标准输出。',
    patents: ['03', '20', '21', '22'],
    runText:
      '运行智能体注册、专利族对齐、标准输出、审计日志和生态共享规则校验。',
  },
];

const agentProgramHref = '/agent-programs/ascend_910b_power_patent_agents.py';

const mapHotspots = [
  {
    label: 'L1 数据基座',
    href: '#data-layer',
    className: 'left-[1%] top-[7%] h-[20%] w-[98%]',
  },
  {
    label: 'L2 算子库',
    href: '#operator-layer',
    className: 'left-[1%] top-[29%] h-[21%] w-[98%]',
  },
  {
    label: 'L3 场景智能体',
    href: '#agent-modules',
    className: 'left-[1%] top-[52%] h-[20%] w-[98%]',
  },
  {
    label: 'L4 生态拓展',
    href: '#ecosystem',
    className: 'left-[1%] top-[75%] h-[16%] w-[98%]',
  },
  {
    label: '专利能力来源',
    href: '#patent-library',
    className: 'left-[1%] top-[92%] h-[7%] w-[98%]',
  },
];

const mapHotspotLabelsEn: Record<string, string> = {
  'L1 数据基座': 'L1 Data Foundation',
  'L2 算子库': 'L2 Operator Library',
  'L3 场景智能体': 'L3 Scenario Agents',
  'L4 生态拓展': 'L4 Ecosystem Layer',
  专利能力来源: 'Patent Capability Sources',
};

const architectureVisualText: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    layers: [string, string][];
    source: string;
  }
> = {
  zh: {
    title: '基于多要素数字化与 AI 算子驱动的电力系统智能体技术架构图',
    subtitle: '数据基座 · 算子库 · 场景智能体 · 生态拓展',
    layers: [
      ['L1 数据基座', '风电、光伏、火电、电网与电力市场交易等多源异构数据。'],
      ['L2 算子库', '预测、调度、出清、煤耗、协同控制等专利能力封装。'],
      ['L3 场景智能体', '新能源预测、调度出清、煤电参数、专利挖掘与生态集成。'],
      ['L4 生态拓展', 'API 治理、国际申请、标准输出、审计日志与能力共享。'],
    ],
    source: '专利能力来源映射：22 份发明专利 / PCT 文件',
  },
  en: {
    title:
      'Power System Agent Architecture Driven by Multi-factor Data and AI Operators',
    subtitle:
      'Data foundation · operator library · scenario agents · ecosystem layer',
    layers: [
      [
        'L1 Data Foundation',
        'Multi-source data from wind, PV, thermal power, grids and power-market trading.',
      ],
      [
        'L2 Operator Library',
        'Patent-backed operators for forecasting, dispatch, clearing, coal consumption and coordination.',
      ],
      [
        'L3 Scenario Agents',
        'Renewable forecasting, dispatch clearing, coal-power parameters, patent mining and ecosystem integration.',
      ],
      [
        'L4 Ecosystem Layer',
        'API governance, international filings, standard outputs, audit logs and capability sharing.',
      ],
    ],
    source: 'Patent capability source mapping: 22 invention patent / PCT files',
  },
  ro: {
    title:
      'Arhitectura agenților pentru sisteme energetice, bazată pe date multifactoriale și operatori AI',
    subtitle:
      'Bază de date · bibliotecă de operatori · agenți pe scenarii · ecosistem',
    layers: [
      [
        'L1 Bază de date',
        'Date multi-sursă din eolian, fotovoltaic, termic, rețele și tranzacționare pe piața energiei.',
      ],
      [
        'L2 Bibliotecă de operatori',
        'Operatori susținuți de brevete pentru prognoză, dispecerizare, clearing, consum de cărbune și coordonare.',
      ],
      [
        'L3 Agenți pe scenarii',
        'Prognoză regenerabilă, clearing, parametri termoenergetici, analiză brevete și integrare de ecosistem.',
      ],
      [
        'L4 Strat ecosistem',
        'Guvernanță API, depuneri internaționale, ieșiri standard, jurnale de audit și partajare de capabilități.',
      ],
    ],
    source: 'Mapare surse capabilități brevetate: 22 fișiere brevet / PCT',
  },
  id: {
    title:
      'Arsitektur Agen Sistem Tenaga Berbasis Data Multifaktor dan Operator AI',
    subtitle:
      'Fondasi data · pustaka operator · agen skenario · lapisan ekosistem',
    layers: [
      [
        'L1 Fondasi Data',
        'Data multi-sumber dari angin, PV, pembangkit termal, jaringan, dan perdagangan pasar listrik.',
      ],
      [
        'L2 Pustaka Operator',
        'Operator berbasis paten untuk prakiraan, dispatch, clearing, konsumsi batu bara, dan koordinasi.',
      ],
      [
        'L3 Agen Skenario',
        'Prakiraan energi terbarukan, dispatch clearing, parameter batu bara, penambangan paten, dan integrasi ekosistem.',
      ],
      [
        'L4 Lapisan Ekosistem',
        'Tata kelola API, pengajuan internasional, keluaran standar, log audit, dan berbagi kapabilitas.',
      ],
    ],
    source: 'Pemetaan sumber kapabilitas paten: 22 file paten / PCT',
  },
  ru: {
    title:
      'Архитектура агентов энергосистемы на основе многофакторных данных и AI-операторов',
    subtitle:
      'База данных · библиотека операторов · сценарные агенты · экосистема',
    layers: [
      [
        'L1 База данных',
        'Многоканальные данные ветра, PV, ТЭС, сетей и торговли электроэнергией.',
      ],
      [
        'L2 Библиотека операторов',
        'Патентные операторы прогнозирования, диспетчеризации, клиринга, расхода угля и координации.',
      ],
      [
        'L3 Сценарные агенты',
        'Прогноз ВИЭ, клиринг, параметры угольной генерации, анализ патентов и интеграция экосистемы.',
      ],
      [
        'L4 Экосистемный уровень',
        'Управление API, международные заявки, стандартные выходы, журналы аудита и обмен возможностями.',
      ],
    ],
    source: 'Карта источников патентных возможностей: 22 файла патентов / PCT',
  },
};

function ArchitectureVisual({ locale }: { locale: Locale }) {
  const text = architectureVisualText[locale] || architectureVisualText.zh;

  if (locale === 'zh') {
    return (
      <>
        <img
          alt={text.title}
          className="block w-full"
          src="/architecture-map.png"
        />
        {mapHotspots.map((spot) => (
          <a
            aria-label={spot.label}
            className={`absolute rounded-md border border-transparent transition-colors hover:border-emerald-400 hover:bg-emerald-400/10 ${spot.className}`}
            href={spot.href}
            key={spot.label}
          >
            <span className="sr-only">{spot.label}</span>
          </a>
        ))}
      </>
    );
  }

  return (
    <div
      aria-label={text.title}
      className="grid gap-4 bg-[linear-gradient(135deg,#f8fbfa,#eef7f3)] p-5 md:p-7"
      role="img"
    >
      <div className="rounded-lg border border-emerald-900/15 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
          AI Power Architecture
        </p>
        <h3 className="mt-2 text-2xl font-semibold leading-tight text-slate-950">
          {text.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{text.subtitle}</p>
      </div>
      <div className="grid gap-3">
        {text.layers.map(([title, body], index) => (
          <a
            className="grid gap-3 rounded-lg border border-border bg-white p-4 shadow-sm transition-colors hover:border-emerald-700/40 hover:bg-emerald-50 sm:grid-cols-[110px_1fr]"
            href={mapHotspots[index]?.href}
            key={title}
          >
            <span className="rounded-md bg-emerald-800 px-3 py-2 text-center text-sm font-semibold text-white">
              {title.split(' ')[0]}
            </span>
            <span>
              <strong className="block text-base text-slate-950">
                {title}
              </strong>
              <span className="mt-1 block text-sm leading-6 text-slate-700">
                {body}
              </span>
            </span>
          </a>
        ))}
      </div>
      <a
        className="rounded-lg border border-emerald-800/20 bg-emerald-50 p-4 text-sm font-semibold text-emerald-950 transition-colors hover:bg-emerald-100"
        href="#patent-library"
      >
        {text.source}
      </a>
    </div>
  );
}

function mapHotspotLabel(label: string, locale: Locale) {
  const index = mapHotspots.findIndex((spot) => spot.label === label);
  if (locale === 'en') return mapHotspotLabelsEn[label] || label;
  if (
    locale !== 'zh' &&
    index >= 0 &&
    index < architectureVisualText[locale].layers.length
  ) {
    return architectureVisualText[locale].layers[index][0];
  }
  if (locale !== 'zh' && label === '专利能力来源') {
    return architectureVisualText[locale].source.split(':')[0];
  }
  return label;
}

const apiRules = [
  [
    '元数据接口',
    'GET https://power-patent-agent.sherrikiwuckertizn78.chatgpt.site/api/patent-agent',
  ],
  [
    'PDF 原文规则',
    '第二界面每个专利均有下载/申请按钮；管理员通过后，按钮会变为下载原文并保存 PDF 到下载者硬盘。',
  ],
  [
    '910B 程序下载',
    'GET /agent-programs/ascend_910b_power_patent_agents.py；下载后在昇腾 910B 服务器执行 python ascend_910b_power_patent_agents.py --agent renewable --patents 04,05,15,16,18。',
  ],
  [
    '应用模块入口',
    '首页 #application-workbench 已提供光功率预测、储能、电力交易、电力故障诊断和电力运维五类应用模块。',
  ],
  [
    'OPCOM 市场参考',
    '首页已加入罗马尼亚 OPCOM 电力交易市场参考模块，用于对比日前、日内、双边合同、绿证、天然气、清算和市场监管数据结构。',
  ],
  ['查询参数', '首页支持按标题、核心要义、标签、智能体名称搜索。'],
  [
    '微信审批规则',
    '申请提交后生成微信审批消息，复制发送给管理员微信 18813191846；自动微信回调需企业微信/公众号接口。',
  ],
  [
    '国内访问规则',
    '当前 Sites 地址为受限演示地址；面向中国大陆稳定访问时，建议把同一源码部署到华为云/阿里云/腾讯云并完成 ICP 备案、HTTPS 与对象存储私有下载配置。',
  ],
];

const opcomMarkets = [
  {
    title: '日前市场 PZU',
    text: '关注次日逐时电量、电价、价格耦合结果、可用跨境传输容量 ATC、聚合供需曲线和块订单价格。',
    tags: ['日市场', '价格耦合', 'ATC', '聚合曲线'],
  },
  {
    title: '日内市场 PI',
    text: '包括连续交易 IDCT 和日内拍卖 IDA，适合映射新能源预测偏差修正、滚动出清和临近实时交易。',
    tags: ['IDCT', 'IDA', '滚动修正', '交易块'],
  },
  {
    title: '双边合同市场',
    text: '覆盖 PC-OTC、PCCB-LE-flex、PCCB-NC、长期交割合约等，适合沉淀中长期交易产品、报价、成交和异常合同规则。',
    tags: ['PC-OTC', 'PCCB', '长期合约', '异常合同'],
  },
  {
    title: '绿证与可再生能源',
    text: '包含可再生能源支持交易、绿色证书现货和远期市场，可作为新能源消纳、绿色权益和证书履约的规则样本。',
    tags: ['绿色证书', '可再生能源', '履约', '消纳'],
  },
  {
    title: '天然气市场',
    text: '包括天然气日前、日内和集中交易市场，有助于电气耦合、燃机成本、能源品种联动和跨市场风控建模。',
    tags: ['天然气', '电气耦合', '燃机成本', '跨市场'],
  },
  {
    title: '清算与市场监管',
    text: '覆盖结算、偏差、平衡成本、市场监督报告和集中度指标，可服务出清校验、合规审计和异常交易识别。',
    tags: ['结算', '偏差', 'REMIT', '集中度'],
  },
];

const opcomAgentMappings = [
  [
    '数据基座',
    '把 OPCOM 的交易结果、公告、产品规则、参与者、结算与监管报告转成市场数据字典。',
  ],
  [
    '出清智能体',
    '用日前、日内、ATC、聚合曲线和成交块数据校验电力市场出清逻辑。',
  ],
  [
    '新能源预测智能体',
    '把光伏、风电短期预测偏差与日内市场滚动交易机制连接起来。',
  ],
  [
    '合规审计智能体',
    '用绿证、合同异常、偏差结算和市场集中度指标形成监管审查清单。',
  ],
];

const applicationModules = [
  {
    key: 'forecast',
    title: '光功率预测',
    badge: '可窗口操作',
    icon: Gauge,
    text: '面向光伏电站短期、超短期和日前功率预测，支持气象源、模型、算力和算法环境组合调用。',
    outputs: ['预测曲线', '置信区间', '误差评估', '调度建议'],
  },
  {
    key: 'storage',
    title: '储能',
    badge: '光储/多能互补',
    icon: DatabaseZap,
    text: '覆盖光储能、光风水一体储能、削峰填谷、充放电策略、SOC 约束和收益测算。',
    outputs: ['SOC 计划', '充放电策略', '收益测算', '安全边界'],
  },
  {
    key: 'trading',
    title: '电力交易',
    badge: '交易规则',
    icon: CircuitBoard,
    text: '承接日前、日内、中长期、绿证和辅助服务交易，联动 OPCOM 市场参考与本站出清专利。',
    outputs: ['报价建议', '出清复核', '交易风险', '合同要点'],
  },
  {
    key: 'fault',
    title: '电力故障诊断',
    badge: '诊断推理',
    icon: ShieldCheck,
    text: '接入告警、保护动作、拓扑、录波和运维票据，输出故障定位、原因链和处置优先级。',
    outputs: ['故障定位', '原因分析', '处置步骤', '复核清单'],
  },
  {
    key: 'maintenance',
    title: '电力运维',
    badge: '闭环工单',
    icon: ServerCog,
    text: '面向巡视、缺陷、检修、设备状态和备品备件，形成计划、派单、验收和复盘闭环。',
    outputs: ['巡检计划', '风险等级', '工单建议', '复盘报告'],
  },
];

const forecastOptions = {
  dataSource: ['欧洲气象数据', '盘古', '其他数据源'],
  model: ['GLM', 'CHATGPT', 'KIMI', 'CLAUDE'],
  compute: ['华为', '英伟达'],
  algorithm: ['VScode', 'CAUDE', 'codex'],
};

const optionLabelsEn: Record<string, string> = {
  欧洲气象数据: 'European Weather Data',
  盘古: 'Pangu',
  其他数据源: 'Other Data Sources',
  华为: 'Huawei',
  英伟达: 'NVIDIA',
};

const cleaningSteps = [
  '剔除夜间零功率样本或按业务口径单独标记',
  '处理缺测、异常尖峰、限电和逆变器停机状态',
  '统一 15 分钟/5 分钟时间粒度并对齐气象预报时效',
  '生成辐照度、温度、云量、历史功率和节假日特征',
];

const cleaningStepsEn = [
  'Remove night zero-power samples or tag them by business rules',
  'Handle missing values, spikes, curtailment and inverter outage states',
  'Normalize 15-minute/5-minute intervals and align weather forecast horizons',
  'Generate irradiance, temperature, cloud, historical power and calendar features',
];

const applicationModulesEn: Record<
  string,
  {
    title: string;
    badge: string;
    text: string;
    outputs: string[];
  }
> = {
  forecast: {
    title: 'PV Power Forecasting',
    badge: 'Operable window',
    text: 'For short-term, ultra-short-term and day-ahead PV plant forecasting, combining weather sources, models, compute and algorithm environments.',
    outputs: [
      'Forecast curve',
      'Confidence band',
      'Error metrics',
      'Dispatch advice',
    ],
  },
  storage: {
    title: 'Energy Storage',
    badge: 'PV storage / hybrid storage',
    text: 'Covers PV-storage, PV-wind-hydro integrated storage, peak shaving, charge/discharge strategy, SOC constraints and revenue estimation.',
    outputs: [
      'SOC plan',
      'Charge strategy',
      'Revenue estimate',
      'Safety limits',
    ],
  },
  trading: {
    title: 'Power Trading',
    badge: 'Market rules',
    text: 'Supports day-ahead, intraday, mid/long-term, green certificate and ancillary service trading, linked with OPCOM references and clearing patents.',
    outputs: [
      'Bid advice',
      'Clearing check',
      'Trading risk',
      'Contract points',
    ],
  },
  fault: {
    title: 'Power Fault Diagnosis',
    badge: 'Diagnostic reasoning',
    text: 'Uses alarms, protection actions, topology, fault records and work orders to produce location, cause chain and response priorities.',
    outputs: [
      'Fault location',
      'Cause analysis',
      'Action steps',
      'Review list',
    ],
  },
  maintenance: {
    title: 'Power Operations',
    badge: 'Work-order loop',
    text: 'For inspection, defects, maintenance, equipment state and spare parts, forming planning, dispatch, acceptance and review loops.',
    outputs: [
      'Inspection plan',
      'Risk level',
      'Work-order advice',
      'Review report',
    ],
  },
};

const opcomMarketsEn = [
  {
    title: 'Day-Ahead Market PZU',
    text: 'Tracks next-day hourly energy, prices, price coupling results, available transfer capacity, aggregate curves and block order prices.',
    tags: ['Day-ahead', 'Price coupling', 'ATC', 'Aggregate curves'],
  },
  {
    title: 'Intraday Market PI',
    text: 'Includes continuous trading IDCT and intraday auctions IDA, useful for renewable forecast correction, rolling clearing and near-real-time trading.',
    tags: ['IDCT', 'IDA', 'Rolling correction', 'Trade blocks'],
  },
  {
    title: 'Bilateral Contract Markets',
    text: 'Covers PC-OTC, PCCB-LE-flex, PCCB-NC and long-delivery contracts for mid/long-term products, quotations, trades and abnormal contracts.',
    tags: ['PC-OTC', 'PCCB', 'Long-term contracts', 'Abnormal contracts'],
  },
  {
    title: 'Green Certificates and Renewables',
    text: 'Includes renewable support transactions and green certificate spot/forward markets for renewable integration and certificate compliance.',
    tags: ['Green certificates', 'Renewables', 'Compliance', 'Integration'],
  },
  {
    title: 'Natural Gas Markets',
    text: 'Covers gas day-ahead, intraday and centralized markets for power-gas coupling, gas turbine costs and cross-market risk modeling.',
    tags: [
      'Natural gas',
      'Power-gas coupling',
      'Gas-turbine cost',
      'Cross-market',
    ],
  },
  {
    title: 'Settlement and Market Surveillance',
    text: 'Covers settlement, imbalances, balancing costs, surveillance reports and concentration indicators for clearing checks and compliance audits.',
    tags: ['Settlement', 'Imbalance', 'REMIT', 'Concentration'],
  },
];

const opcomAgentMappingsEn = [
  [
    'Data Foundation',
    'Turn OPCOM trading results, announcements, product rules, participants, settlement and surveillance reports into a market data dictionary.',
  ],
  [
    'Clearing Agent',
    'Use day-ahead, intraday, ATC, aggregate curves and block trades to validate market clearing logic.',
  ],
  [
    'Renewable Forecasting Agent',
    'Connect PV/wind forecast deviations with intraday rolling trading mechanisms.',
  ],
  [
    'Compliance Audit Agent',
    'Build review checklists from green certificates, abnormal contracts, imbalance settlement and concentration indicators.',
  ],
];

const agentModulesEn: Record<
  string,
  {
    title: string;
    scope: string;
    runText: string;
  }
> = {
  orchestrator: {
    title: 'Patent Mining Agent',
    scope:
      'Searches 22 PDFs, summarizes content, extracts claim clues and maps protection scope.',
    runText:
      'Run semantic patent search, core-topic clustering, claim-clue extraction and patent-family mapping.',
  },
  digital_system: {
    title: 'Operator Packaging Agent',
    scope:
      'Packages forecasting, dispatch, clearing, heat-rate, coal-consumption and coordinated-control methods as callable capability operators.',
    runText:
      'Run data-object recognition, capability-operator registration, I/O validation and orchestration.',
  },
  renewable: {
    title: 'Renewable Forecasting Agent',
    scope:
      'Connects wind site points, PV active/reactive control, short-term power forecasting and forecast correction.',
    runText:
      'Run wind-site assessment, PV active/reactive control, short-term power forecasting and deviation correction.',
  },
  dispatch: {
    title: 'Dispatch and Clearing Agent',
    scope:
      'Supports market clearing, generation dispatch, grid-plant coordination, large-unit small-grid scenarios and stability checks.',
    runText:
      'Run grid-mesh constraint recognition, market-clearing review, generation dispatch and grid-plant coordination checks.',
  },
  thermal: {
    title: 'Coal-Power Parameter Agent',
    scope:
      'Covers thermal peak shaving, coal-quality parameters, boiler coal parameters, heat rate, coal consumption and coal-power coordination.',
    runText:
      'Run peak-shaving risk analysis, coal-quality recognition, boiler coal-parameter optimization and heat-rate assessment.',
  },
  international: {
    title: 'Ecosystem Integration Agent',
    scope:
      'Manages API rules, agent registration, capability sharing, audit logs and international standard outputs.',
    runText:
      'Run agent registration, patent-family alignment, standard output checks, audit logs and ecosystem sharing-rule validation.',
  },
};

const apiRulesEn = [
  [
    'Metadata API',
    'GET https://power-patent-agent.sherrikiwuckertizn78.chatgpt.site/api/patent-agent',
  ],
  [
    'PDF Access Rule',
    'Each patent item has a request/download button. After administrator approval, it changes to a PDF download action.',
  ],
  [
    '910B Program Download',
    'GET /agent-programs/ascend_910b_power_patent_agents.py. Run it on an Ascend 910B server after downloading.',
  ],
  [
    'Application Modules',
    'The #application-workbench section provides PV forecasting, storage, power trading, fault diagnosis and power operations modules.',
  ],
  [
    'OPCOM Reference',
    'The site includes a Romanian OPCOM market-reference module covering day-ahead, intraday, bilateral contracts, green certificates, gas, settlement and surveillance data structures.',
  ],
  [
    'Search Parameters',
    'Search supports title, summary, tags and agent names.',
  ],
  [
    'WeChat Approval Rule',
    'After submitting a request, copy the generated approval message to the administrator WeChat account 18813191846. Automated callbacks require Enterprise WeChat, official-account or mini-program integration.',
  ],
  [
    'Mainland China Access',
    'For stable mainland China access, deploy the same source to Huawei Cloud, Alibaba Cloud or Tencent Cloud with ICP filing, HTTPS and private object storage for protected downloads.',
  ],
];

const topicCardsEn = [
  [
    'Dispatch Control Core',
    'Market clearing, generation dispatch, grid-plant coordination and stability checks provide decision constraints for system-level agents.',
  ],
  [
    'Renewable Forecasting Core',
    'Wind site evaluation, PV control and power forecasting become reusable forecasting operators for intraday and real-time optimization.',
  ],
  [
    'Coal-Power Energy Core',
    'Thermal peak shaving, coal-quality recognition, boiler parameters and heat-rate modeling support flexible and energy-saving operation.',
  ],
];

function PatentCard({
  patent,
  request,
  onRequest,
  onRunPatentAgent,
  onPatentDownload,
  downloadCount,
  lang,
}: {
  patent: Patent;
  request?: AccessRequest;
  onRequest: (patent: Patent) => void;
  onRunPatentAgent: (patent: Patent) => void;
  onPatentDownload: (patentId: string) => void;
  downloadCount: number;
  lang: Lang;
}) {
  const { t } = useLocale();

  const approved = request?.status === 'approved';
  const pending = request?.status === 'pending';
  const rejected = request?.status === 'rejected';
  const isEn = lang === 'en';
  const view = getPatentView(patent, lang);

  return (
    <article className="rounded-lg border border-border bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-slate-950 font-mono text-xs text-white">
            {t(patent.id)}
          </span>
          <div>
            <h3 className="text-sm font-semibold leading-6 text-slate-950">
              {t(view.title)}
            </h3>
            <p className="mt-1 text-xs text-emerald-800">
              {t(view.group)} · {t(patent.layer)}
            </p>
          </div>
        </div>
        {t(
          approved ? (
            <a
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-emerald-800 px-2.5 text-xs font-medium text-white transition-colors hover:bg-emerald-900"
              download={`patent-${patent.id}.pdf`}
              href={patent.href}
              onClick={() => onPatentDownload(patent.id)}
            >
              {t(isEn ? 'Download PDF' : '下载原文')}
              <Download className="size-3.5" />
            </a>
          ) : (
            <button
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-slate-900 transition-colors hover:bg-slate-100"
              onClick={() => onRequest(patent)}
              type="button"
            >
              {t(
                pending
                  ? isEn
                    ? 'Pending'
                    : '待审核'
                  : rejected
                    ? isEn
                      ? 'Apply again'
                      : '重新申请'
                    : isEn
                      ? 'Request access'
                      : '下载/申请',
              )}
              <KeyRound className="size-3.5" />
            </button>
          ),
        )}
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-700">{t(view.essence)}</p>
      <p className="mt-2 text-xs font-medium text-emerald-800">
        {t(isEn ? 'Patent downloads' : '专利下载次数')}:{' '}
        {downloadCount.toLocaleString()}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Badge className="bg-emerald-800 text-white">{t(view.agent)}</Badge>
        {t(
          request ? (
            <Badge
              variant={
                approved ? 'default' : rejected ? 'destructive' : 'secondary'
              }
            >
              {t(
                approved
                  ? isEn
                    ? 'Approved'
                    : '已通过'
                  : rejected
                    ? isEn
                      ? 'Rejected'
                      : '未通过'
                    : isEn
                      ? 'Reviewing'
                      : '审核中',
              )}
            </Badge>
          ) : null,
        )}
        {t(
          view.tags.map((tag) => (
            <Badge variant="outline" key={tag}>
              {t(tag)}
            </Badge>
          )),
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-3">
        <button
          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-slate-950 px-2.5 text-xs font-medium text-white transition-colors hover:bg-slate-800"
          onClick={() => onRunPatentAgent(patent)}
          type="button"
        >
          {t(isEn ? 'Run Agent' : '运行智能体')}
          <PlayCircle className="size-3.5" />
        </button>
        <a
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-slate-900 transition-colors hover:bg-slate-100"
          download="ascend_910b_power_patent_agents.py"
          href={agentProgramHref}
        >
          {t(isEn ? 'Download Code' : '程序下载')}
          <Download className="size-3.5" />
        </a>
        <a
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-slate-900 transition-colors hover:bg-slate-100"
          href={agentProgramHref}
          target="_blank"
          rel="noreferrer"
        >
          {t(isEn ? 'Edit Python' : '修改 Python')}
          <Code2 className="size-3.5" />
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  const { t, locale, intlLocale } = useLocale();

  // Keep source content and stored demo results language-neutral; localize when rendered.
  const lang = 'zh' as Lang;
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('全部');
  const [selectedPatent, setSelectedPatent] = useState<Patent | null>(null);
  const [requests, setRequests] = useState<AccessRequest[]>([]);
  const [downloadStats, setDownloadStats] = useState<Record<string, number>>(
    {},
  );
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');
  const [activeAgentRun, setActiveAgentRun] = useState<{
    title: string;
    command: string;
    output: string[];
  } | null>(null);
  const [selectedApplication, setSelectedApplication] = useState('forecast');
  const [forecastConfig, setForecastConfig] = useState({
    dataSource: '欧洲气象数据',
    model: 'GLM',
    compute: '华为',
    algorithm: 'codex',
  });
  const [forecastOutput, setForecastOutput] = useState<string[]>([
    '选择数据源、模型、算力和算法环境后，点击“生成调用方案”。',
    '系统会给出光功率预测的数据流、执行窗口和可交付结果。',
  ]);
  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    purpose: '',
  });
  const copy = uiText[lang];
  const isEn = lang === 'en';

  useEffect(() => {
    const saved = window.localStorage.getItem('power-patent-access-requests');
    if (saved) {
      setRequests(JSON.parse(saved) as AccessRequest[]);
    }
  }, []);

  useEffect(() => {
    const update = () => setDownloadStats(readSiteStats().patentDownloads);
    update();
    window.addEventListener('power-patent-stats-change', update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('power-patent-stats-change', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      'power-patent-access-requests',
      JSON.stringify(requests),
    );
  }, [requests]);

  useEffect(() => {
    setForecastOutput(
      isEn
        ? [
            'Select a data source, model, compute platform and algorithm environment, then click “Generate Call Plan”.',
            'The system will generate a PV forecasting data flow, execution window and deliverable summary.',
          ]
        : [
            '选择数据源、模型、算力和算法环境后，点击“生成调用方案”。',
            '系统会给出光功率预测的数据流、执行窗口和可交付结果。',
          ],
    );
  }, [isEn]);

  const handlePatentDownload = (patentId: string) => {
    const stats = recordPatentDownload(patentId);
    setDownloadStats(stats.patentDownloads);
  };

  const filteredPatents = useMemo(() => {
    const term = query.trim().toLowerCase();
    return patents.filter((patent) => {
      const matchesGroup = group === '全部' || patent.group === group;
      const translated = patentTranslations[patent.id];
      const haystack = [
        patent.id,
        patent.title,
        patent.group,
        patent.layer,
        patent.essence,
        patent.agent,
        ...patent.tags,
        ...t([
          patent.title,
          patent.group,
          patent.essence,
          patent.agent,
          ...patent.tags,
        ]),
        translated.title,
        translated.group,
        translated.essence,
        translated.agent,
        ...translated.tags,
      ]
        .join(' ')
        .toLowerCase();
      return matchesGroup && (!term || haystack.includes(term));
    });
  }, [group, query, t]);

  const requestsByPatent = useMemo(() => {
    const map = new Map<string, AccessRequest>();
    for (const request of requests) {
      map.set(request.patentId, request);
    }
    return map;
  }, [requests]);

  const selectedPatentView = selectedPatent
    ? getPatentView(selectedPatent, lang)
    : null;

  const wechatMessage =
    selectedPatent && selectedPatentView
      ? t('专利访问申请\n姓名：') +
        (form.name || t('未填写')) +
        t('\n单位：') +
        (form.organization || t('未填写')) +
        t('\n邮箱：') +
        (form.email || t('未填写')) +
        t('\n用途：') +
        (form.purpose || t('未填写')) +
        t('\n申请专利：') +
        selectedPatent.id +
        ' - ' +
        t(selectedPatentView.title) +
        t('\n相关智能体：') +
        t(selectedPatentView.agent) +
        t('\n请管理员审核：通过 / 不通过')
      : '';

  useEffect(() => {
    setCopied(false);
    setCopyError('');
  }, [wechatMessage]);

  function openRequest(patent: Patent) {
    setSelectedPatent(patent);
    setCopied(false);
    document
      .getElementById('access-request')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  async function copyWechatMessage() {
    if (!wechatMessage) return;
    setCopyError('');
    try {
      await navigator.clipboard.writeText(wechatMessage);
      setCopied(true);
    } catch {
      setCopied(false);
      setCopyError('复制失败，请手动复制消息');
    }
  }

  function submitRequest() {
    if (!selectedPatent || !form.name || !form.email || !form.purpose) return;
    const existing = requests.find(
      (request) => request.patentId === selectedPatent.id,
    );
    const nextRequest: AccessRequest = {
      id: existing?.id ?? `${selectedPatent.id}-${Date.now()}`,
      patentId: selectedPatent.id,
      patentTitle: selectedPatent.title,
      name: form.name,
      organization: form.organization,
      email: form.email,
      purpose: form.purpose,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setRequests((current) => [
      nextRequest,
      ...current.filter((request) => request.patentId !== selectedPatent.id),
    ]);
  }

  function reviewRequest(id: string, status: 'approved' | 'rejected') {
    setRequests((current) =>
      current.map((request) =>
        request.id === id ? { ...request, status } : request,
      ),
    );
  }

  function runAgentDemo(agent: (typeof agentModules)[number]) {
    const relatedPatents = patents.filter((patent) =>
      agent.patents.includes(patent.id),
    );
    const agentView = isEn ? agentModulesEn[agent.key] : agent;
    const command = `python ascend_910b_power_patent_agents.py --agent ${agent.key} --patents ${agent.patents.join(',')}`;
    setActiveAgentRun({
      title: agentView.title,
      command,
      output: isEn
        ? [
            'Ascend 910B profile: MindSpore GRAPH_MODE / device_target=Ascend / DEVICE_ID=0',
            `Linked patents: ${relatedPatents.map((patent) => `${patent.id} ${getPatentView(patent, 'en').title}`).join('; ')}`,
            `Task chain: ${agentView.runText}`,
            'Output: risk level, confidence, recommended actions, manual-review checklist and traceable patent basis.',
            'Safety boundary: dispatch control, protection settings, market clearing and equipment actions are advisory and require human review.',
          ]
        : [
            `Ascend 910B profile: MindSpore GRAPH_MODE / device_target=Ascend / DEVICE_ID=0`,
            `绑定专利：${relatedPatents.map((patent) => `${patent.id} ${patent.title}`).join('；')}`,
            `任务链路：${agent.runText}`,
            '输出结果：生成风险等级、置信度、推荐动作、人工复核清单和可追溯专利依据。',
            '安全约束：调度控制、保护定值、市场出清和设备动作只输出建议，必须人工复核。',
          ],
    });
  }

  function runPatentAgent(patent: Patent) {
    const agent =
      agentModules.find((item) => item.patents.includes(patent.id)) ??
      agentModules[0];
    const patentView = getPatentView(patent, lang);
    const agentView = isEn ? agentModulesEn[agent.key] : agent;
    setActiveAgentRun({
      title: patentView.agent,
      command: `python ascend_910b_power_patent_agents.py --agent ${agent.key} --patents ${patent.id}`,
      output: isEn
        ? [
            'Ascend 910B profile: MindSpore GRAPH_MODE / device_target=Ascend / DEVICE_ID=0',
            `Related invention: ${patent.id} ${patentView.title}`,
            `Core summary: ${patentView.essence}`,
            `Agent action: ${agentView.runText}`,
            'Output: data inputs, algorithm operators, scenario decision advice and a manual-review checklist for this invention.',
          ]
        : [
            `Ascend 910B profile: MindSpore GRAPH_MODE / device_target=Ascend / DEVICE_ID=0`,
            `对应发明：${patent.id} ${patent.title}`,
            `核心要义：${patent.essence}`,
            `智能体动作：${agent.runText}`,
            '输出结果：生成该发明对应的数据输入、算法算子、场景决策建议和人工复核清单。',
          ],
    });
    document
      .getElementById('agent-modules')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  function runForecastWindow() {
    const computeTarget =
      forecastConfig.compute === '华为'
        ? isEn
          ? 'Ascend 910B / CANN / MindSpore or torch_npu'
          : 'Ascend 910B / CANN / MindSpore 或 torch_npu'
        : 'NVIDIA GPU / CUDA / PyTorch';
    const modelEndpoint =
      forecastConfig.model === 'CHATGPT'
        ? 'OpenAI API'
        : forecastConfig.model === 'CLAUDE'
          ? 'Claude API'
          : forecastConfig.model === 'KIMI'
            ? 'Kimi API'
            : 'GLM API';
    setForecastOutput([
      isEn
        ? `Window task: PV power forecasting - ${optionLabelsEn[forecastConfig.dataSource] ?? forecastConfig.dataSource}`
        : `窗口任务：光功率预测 - ${forecastConfig.dataSource}`,
      isEn
        ? 'Data cleaning: missing value filling, spike detection, night-sample policy, curtailment/outage tagging and interval alignment.'
        : '数据清洗：缺测补齐、异常点识别、夜间样本口径处理、限电/停机状态标记、时间粒度对齐。',
      isEn
        ? `Model call: ${forecastConfig.model} via ${modelEndpoint} for forecast explanation, feature advice and error attribution.`
        : `模型调用：${forecastConfig.model} 通过 ${modelEndpoint} 生成预测解释、特征建议和误差归因。`,
      isEn
        ? `Compute: ${optionLabelsEn[forecastConfig.compute] ?? forecastConfig.compute}, target environment ${computeTarget}.`
        : `算力执行：${forecastConfig.compute}，目标环境为 ${computeTarget}。`,
      isEn
        ? `Algorithm environment: ${forecastConfig.algorithm} orchestrates code, experiment config, training scripts, metrics and deployment notes.`
        : `算法环境：${forecastConfig.algorithm} 负责编排代码、实验配置、训练脚本、评估指标和部署说明。`,
      isEn
        ? 'Output: 24-72 hour power curve, P50/P90 intervals, MAE/RMSE/pass rate, dispatch and trading advice.'
        : '输出结果：未来 24-72 小时功率曲线、P50/P90 区间、MAE/RMSE/合格率、调度和交易建议。',
    ]);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-emerald-950 px-6 py-3 text-sm text-white">
        <a href="/">{t('← 返回华电国际业务协同主页面')}</a>
        <LocaleSwitch compact />
      </div>
      <section className="border-b border-border bg-[radial-gradient(circle_at_22%_18%,rgba(10,132,120,0.18),transparent_28%),linear-gradient(135deg,#f8fbfa_0%,#edf5f0_48%,#fbfaf4_100%)]">
        <div className="mx-auto grid min-h-[88vh] w-full max-w-7xl gap-8 px-5 py-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <nav className="col-span-full flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Zap className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{t(copy.brand)}</p>
                <p className="text-xs text-muted-foreground">
                  {t(copy.brandSub)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <LocaleSwitch />
              <a
                className="hidden h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted sm:inline-flex"
                href="#agent-modules"
              >
                {t(copy.navAgents)}
                <ArrowRight className="size-4" />
              </a>
            </div>
          </nav>

          <div className="flex flex-col justify-center pb-4">
            <Badge className="mb-5 w-fit bg-emerald-800 text-white">
              {t(copy.badge)}
            </Badge>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              {t(copy.heroTitle)}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
              {t(copy.heroBody)}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
                href="#patent-library"
              >
                {t(copy.queryPatent)}
                <Search className="size-4" />
              </a>
              <a
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-slate-950 px-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
                href="#application-workbench"
              >
                {t(copy.appModules)}
                <PlayCircle className="size-4" />
              </a>
              <a
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-secondary px-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                href="#architecture-map"
              >
                {t(copy.viewArchitecture)}
                <LinkIcon className="size-4" />
              </a>
              <a
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-emerald-800/25 bg-white px-2.5 text-sm font-medium text-emerald-900 transition-colors hover:bg-emerald-50"
                href="#opcom-market"
              >
                {t(copy.opcomRef)}
                <ArrowRight className="size-4" />
              </a>
              <a
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted"
                download="ascend_910b_power_patent_agents.py"
                href={agentProgramHref}
              >
                {t(copy.downloadProgram)}
                <Download className="size-4" />
              </a>
            </div>
          </div>

          <div className="flex items-center lg:justify-end">
            <div className="w-full rounded-lg border border-emerald-900/15 bg-white/86 p-5 shadow-2xl shadow-emerald-900/10 backdrop-blur">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-950">
                    {t(copy.heroSummary)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t(copy.heroSummarySub)}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="border-emerald-700 text-emerald-800"
                >
                  {t(copy.searchable)}
                </Badge>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {t(
                  [
                    [
                      isEn ? 'Patent/PCT Files' : '专利与申请文件',
                      '22',
                      FileText,
                    ],
                    [isEn ? 'Topic Groups' : '主题归纳', '5', FileSearch],
                    [isEn ? 'Agent Modules' : '智能体模块', '6', Bot],
                    [isEn ? 'Applications' : '应用模块', '5', PlayCircle],
                    [isEn ? 'OPCOM Markets' : 'OPCOM 市场', '6', CircuitBoard],
                    [isEn ? '910B Program' : '910B 程序', '1', ServerCog],
                  ].map(([label, value, Icon]) => (
                    <div
                      className="rounded-md border border-border bg-slate-50 p-4"
                      key={label as string}
                    >
                      <Icon className="mb-5 size-5 text-emerald-700" />
                      <p className="text-xs text-muted-foreground">
                        {t(label as string)}
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-slate-950">
                        {t(value as string)}
                      </p>
                    </div>
                  )),
                )}
              </div>
              <div className="mt-4 rounded-md bg-slate-950 p-4 font-mono text-xs leading-6 text-emerald-100">
                <p>{t('query: title | essence | tag | agent')}</p>
                <p>
                  {t(
                    'access: request -&gt; wechat review -&gt; authorized delivery',
                  )}
                </p>
                <p>
                  {t(
                    'agents: mining + operator + dispatch + renewable + coal + ecosystem',
                  )}
                </p>
              </div>
              <div className="mt-4 rounded-md border border-emerald-800/20 bg-emerald-50 p-4">
                <div className="flex items-start gap-3">
                  <UserCheck className="mt-1 size-5 shrink-0 text-emerald-800" />
                  <div>
                    <p className="text-xs font-semibold text-emerald-900">
                      {t(copy.wechatLabel)}
                    </p>
                    <p className="mt-1 font-mono text-2xl font-semibold text-slate-950">
                      18813191846
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {t(copy.wechatText)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteStatsPanel page="patents" variant="patent" />

      <section
        id="application-workbench"
        className="border-b border-border bg-white"
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="mb-8 grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold text-emerald-800">
                {t('Application Workbench')}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-normal">
                {t(copy.applicationTitle)}
              </h2>
            </div>
            <p className="text-sm leading-7 text-muted-foreground">
              {t(copy.applicationBody)}
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="grid gap-3">
              {t(
                applicationModules.map((module) => {
                  const Icon = module.icon;
                  const active = selectedApplication === module.key;
                  const moduleCopy = isEn
                    ? applicationModulesEn[module.key]
                    : module;
                  return (
                    <button
                      className={`rounded-lg border p-4 text-left transition-colors ${
                        active
                          ? 'border-emerald-800 bg-emerald-50'
                          : 'border-border bg-slate-50 hover:bg-emerald-50/60'
                      }`}
                      key={module.key}
                      onClick={() => setSelectedApplication(module.key)}
                      type="button"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span
                            className={`flex size-10 shrink-0 items-center justify-center rounded-md ${
                              active
                                ? 'bg-emerald-800 text-white'
                                : 'bg-white text-emerald-800'
                            }`}
                          >
                            <Icon className="size-5" />
                          </span>
                          <div>
                            <h3 className="font-semibold text-slate-950">
                              {t(moduleCopy.title)}
                            </h3>
                            <p className="mt-1 text-sm leading-6 text-slate-700">
                              {t(moduleCopy.text)}
                            </p>
                          </div>
                        </div>
                        <Badge
                          className={
                            active
                              ? 'bg-emerald-800 text-white'
                              : 'bg-white text-slate-800'
                          }
                        >
                          {t(moduleCopy.badge)}
                        </Badge>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {t(
                          moduleCopy.outputs.map((output) => (
                            <Badge variant="outline" key={output}>
                              {t(output)}
                            </Badge>
                          )),
                        )}
                      </div>
                    </button>
                  );
                }),
              )}
            </div>

            <Card className="rounded-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gauge className="size-5 text-emerald-700" />
                  {t(copy.forecastTitle)}
                </CardTitle>
                <CardDescription>{t(copy.forecastDesc)}</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5">
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="text-sm font-medium text-slate-800">
                    {t(copy.dataSource)}
                    <select
                      className="mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-700/20"
                      onChange={(event) =>
                        setForecastConfig({
                          ...forecastConfig,
                          dataSource: event.target.value,
                        })
                      }
                      value={forecastConfig.dataSource}
                    >
                      {t(
                        forecastOptions.dataSource.map((option) => (
                          <option key={option} value={option}>
                            {t(isEn ? optionLabelsEn[option] : option)}
                          </option>
                        )),
                      )}
                    </select>
                  </label>
                  <label className="text-sm font-medium text-slate-800">
                    {t(copy.model)}
                    <select
                      className="mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-700/20"
                      onChange={(event) =>
                        setForecastConfig({
                          ...forecastConfig,
                          model: event.target.value,
                        })
                      }
                      value={forecastConfig.model}
                    >
                      {t(
                        forecastOptions.model.map((option) => (
                          <option key={option} value={option}>
                            {t(option)}
                          </option>
                        )),
                      )}
                    </select>
                  </label>
                  <label className="text-sm font-medium text-slate-800">
                    {t(copy.compute)}
                    <select
                      className="mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-700/20"
                      onChange={(event) =>
                        setForecastConfig({
                          ...forecastConfig,
                          compute: event.target.value,
                        })
                      }
                      value={forecastConfig.compute}
                    >
                      {t(
                        forecastOptions.compute.map((option) => (
                          <option key={option} value={option}>
                            {t(isEn ? optionLabelsEn[option] : option)}
                          </option>
                        )),
                      )}
                    </select>
                  </label>
                  <label className="text-sm font-medium text-slate-800">
                    {t(copy.algorithm)}
                    <select
                      className="mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-700/20"
                      onChange={(event) =>
                        setForecastConfig({
                          ...forecastConfig,
                          algorithm: event.target.value,
                        })
                      }
                      value={forecastConfig.algorithm}
                    >
                      {t(
                        forecastOptions.algorithm.map((option) => (
                          <option key={option} value={option}>
                            {t(option)}
                          </option>
                        )),
                      )}
                    </select>
                  </label>
                </div>

                <div className="rounded-lg border border-border bg-slate-50 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-950">
                      {t(copy.cleaning)}
                    </p>
                    <Badge variant="secondary">{t(copy.autoRun)}</Badge>
                  </div>
                  <div className="grid gap-2 md:grid-cols-2">
                    {t(
                      (isEn ? cleaningStepsEn : cleaningSteps).map((step) => (
                        <div
                          className="flex items-start gap-2 rounded-md bg-white p-3"
                          key={step}
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                          <p className="text-sm leading-6 text-slate-700">
                            {t(step)}
                          </p>
                        </div>
                      )),
                    )}
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
                  <div className="rounded-lg border border-emerald-900/15 bg-emerald-50 p-4">
                    <p className="text-sm font-semibold text-emerald-900">
                      {t(copy.currentConfig)}
                    </p>
                    <div className="mt-3 space-y-2 text-sm leading-6 text-slate-800">
                      <p>
                        {t(copy.dataSource)}:{t(' ')}
                        {t(
                          isEn
                            ? optionLabelsEn[forecastConfig.dataSource]
                            : forecastConfig.dataSource,
                        )}
                      </p>
                      <p>
                        {t(copy.model)}: {t(forecastConfig.model)}
                      </p>
                      <p>
                        {t(copy.compute)}:{t(' ')}
                        {t(
                          isEn
                            ? optionLabelsEn[forecastConfig.compute]
                            : forecastConfig.compute,
                        )}
                      </p>
                      <p>
                        {t(copy.algorithm)}: {t(forecastConfig.algorithm)}
                      </p>
                    </div>
                    <button
                      className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-md bg-emerald-800 px-3 text-sm font-medium text-white transition-colors hover:bg-emerald-900"
                      onClick={runForecastWindow}
                      type="button"
                    >
                      {t(copy.generatePlan)}
                      <PlayCircle className="size-4" />
                    </button>
                  </div>
                  <pre className="min-h-56 whitespace-pre-wrap rounded-lg bg-slate-950 p-4 text-xs leading-6 text-emerald-100">
                    {t(forecastOutput.join('\n'))}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section
        id="architecture-map"
        className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10"
      >
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-800">
              {t('Architecture Map')}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-normal">
              {t(copy.architectureTitle)}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            {t(copy.architectureBody)}
          </p>
        </div>
        <div className="relative overflow-hidden rounded-lg border border-border bg-white shadow-sm">
          <ArchitectureVisual locale={locale} />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {mapHotspots.map((spot) => (
            <a
              className="rounded-md border border-border bg-white p-3 text-sm font-medium text-slate-900 transition-colors hover:bg-emerald-50"
              href={spot.href}
              key={spot.label}
            >
              {mapHotspotLabel(spot.label, locale)}
            </a>
          ))}
        </div>
      </section>

      <section id="opcom-market" className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="mb-8 grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold text-emerald-800">
                {t('OPCOM Market Reference')}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-normal">
                {t(copy.opcomTitle)}
              </h2>
            </div>
            <div className="rounded-lg border border-emerald-900/15 bg-emerald-50 p-4">
              <p className="text-sm leading-7 text-slate-800">
                {t(copy.opcomBody)}
                <a
                  className="mx-1 font-semibold text-emerald-900 underline underline-offset-4"
                  href="https://opcom.ro/acasa/ro"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t(copy.opcomSource)}
                </a>
                {t(copy.opcomNote)}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t(
              opcomMarkets.map((market, index) => {
                const marketCopy = isEn ? opcomMarketsEn[index] : market;
                return (
                  <article
                    className="rounded-lg border border-border bg-slate-50 p-5"
                    key={market.title}
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className="font-semibold text-slate-950">
                        {t(marketCopy.title)}
                      </h3>
                      <Badge
                        variant="outline"
                        className="border-emerald-700 text-emerald-800"
                      >
                        {t('OPCOM')}
                      </Badge>
                    </div>
                    <p className="text-sm leading-7 text-slate-700">
                      {t(marketCopy.text)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {t(
                        (isEn ? marketCopy.tags : market.tags).map((tag) => (
                          <Badge variant="secondary" key={tag}>
                            {t(tag)}
                          </Badge>
                        )),
                      )}
                    </div>
                  </article>
                );
              }),
            )}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <Card className="rounded-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Network className="size-5 text-emerald-700" />
                  {t(copy.mappingTitle)}
                </CardTitle>
                <CardDescription>{t(copy.mappingDesc)}</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3">
                {t(
                  (isEn ? opcomAgentMappingsEn : opcomAgentMappings).map(
                    ([name, value]) => (
                      <div
                        className="rounded-md border border-border bg-white p-4"
                        key={name}
                      >
                        <p className="text-sm font-semibold text-slate-950">
                          {t(name)}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {t(value)}
                        </p>
                      </div>
                    ),
                  ),
                )}
              </CardContent>
            </Card>
            <div className="rounded-lg border border-slate-900 bg-slate-950 p-5 text-white">
              <p className="text-sm font-semibold text-emerald-300">
                {t(copy.dataFlow)}
              </p>
              <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                {t(
                  copy.dataFlowItems.map((item) => <p key={item}>{t(item)}</p>),
                )}
              </div>
              <a
                className="mt-5 inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-emerald-400 px-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-300"
                href="#api-rules"
              >
                {t(copy.apiRules)}
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="agent-modules"
        className="border-y border-border bg-slate-950 text-white"
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-300">
                {t('Agent Modules')}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-normal">
                {t(copy.agentTitle)}
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-300">
              {t(copy.agentBody)}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t(
              agentModules.map((agent) => {
                const Icon = agent.icon;
                const agentView = isEn ? agentModulesEn[agent.key] : agent;
                return (
                  <article
                    className="rounded-lg border border-white/12 bg-white/7 p-5 transition-colors hover:bg-white/12"
                    key={agent.title}
                  >
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <Icon className="size-6 text-emerald-300" />
                      <Badge className="bg-emerald-300 text-slate-950">
                        {t('Ascend 910B')}
                      </Badge>
                    </div>
                    <h3 className="font-semibold">{t(agentView.title)}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      {t(agentView.scope)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {t(
                        agent.patents.map((id) => (
                          <span
                            className="rounded-md bg-white/10 px-2 py-1 font-mono text-xs"
                            key={id}
                          >
                            {t(id)}
                          </span>
                        )),
                      )}
                    </div>
                    <div className="mt-5 grid gap-2 sm:grid-cols-3">
                      <button
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-emerald-400 px-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-300"
                        onClick={() => runAgentDemo(agent)}
                        type="button"
                      >
                        {t(copy.runAgent)}
                        <PlayCircle className="size-3.5" />
                      </button>
                      <a
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-white/20 px-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                        download="ascend_910b_power_patent_agents.py"
                        href={agentProgramHref}
                      >
                        {t(copy.downloadCode)}
                        <Download className="size-3.5" />
                      </a>
                      <a
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-white/20 px-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                        href={agentProgramHref}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t(copy.editSource)}
                        <Code2 className="size-3.5" />
                      </a>
                    </div>
                  </article>
                );
              }),
            )}
          </div>
          <div className="mt-5 rounded-lg border border-white/12 bg-white/7 p-5">
            <div className="flex items-start gap-3">
              <ServerCog className="mt-1 size-5 shrink-0 text-emerald-300" />
              <div>
                <h3 className="font-semibold">{t(copy.ascendPanel)}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {t(copy.ascendPanelBody)}
                </p>
                <pre className="mt-4 min-h-32 whitespace-pre-wrap rounded-md bg-slate-900 p-4 text-xs leading-6 text-emerald-100">
                  {t(
                    activeAgentRun
                      ? [
                          `# ${activeAgentRun.title}`,
                          `$ ${activeAgentRun.command}`,
                          ...activeAgentRun.output,
                        ].join('\n')
                      : copy.ascendEmpty,
                  )}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="access-request" className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div>
            <p className="text-sm font-semibold text-emerald-800">
              {t('Access Request')}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-normal">
              {t(copy.accessTitle)}
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              {t(copy.accessBody)}
            </p>
          </div>
          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="size-5 text-emerald-700" />
                {t(isEn ? 'Patent Access Request' : '专利访问申请')}
              </CardTitle>
              <CardDescription>
                {t(
                  isEn
                    ? 'Click “Request access” in the patent list, fill in the form, and copy the approval message to the administrator.'
                    : '从专利列表点击“下载/申请”后填写信息，并复制微信审批消息发送给管理员。',
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="rounded-md border border-border bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">
                  {t(copy.currentPatent)}
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-slate-950">
                  {t(
                    selectedPatent && selectedPatentView
                      ? `${selectedPatent.id} - ${selectedPatentView.title}`
                      : copy.choosePatent,
                  )}
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <label className="text-sm font-medium text-slate-800">
                  {t(copy.name)}
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-700/20"
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    placeholder={t(copy.namePlaceholder)}
                    value={form.name}
                  />
                </label>
                <label className="text-sm font-medium text-slate-800">
                  {t(copy.organization)}
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-700/20"
                    onChange={(event) =>
                      setForm({ ...form, organization: event.target.value })
                    }
                    placeholder={t(copy.organizationPlaceholder)}
                    value={form.organization}
                  />
                </label>
                <label className="text-sm font-medium text-slate-800">
                  {t(copy.email)}
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-emerald-700/20"
                    onChange={(event) =>
                      setForm({ ...form, email: event.target.value })
                    }
                    placeholder={t(copy.emailPlaceholder)}
                    type="email"
                    value={form.email}
                  />
                </label>
                <label className="text-sm font-medium text-slate-800">
                  {t(copy.adminWechat)}
                  <input
                    className="mt-1 h-10 w-full rounded-md border border-border bg-slate-100 px-3 font-mono text-sm text-slate-950"
                    readOnly
                    value="18813191846"
                  />
                </label>
              </div>
              <label className="text-sm font-medium text-slate-800">
                {t(copy.purpose)}
                <textarea
                  className="mt-1 min-h-24 w-full rounded-md border border-border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-700/20"
                  onChange={(event) =>
                    setForm({ ...form, purpose: event.target.value })
                  }
                  placeholder={t(copy.purposePlaceholder)}
                  value={form.purpose}
                />
              </label>
              <div className="rounded-md border border-border bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">
                  {t(copy.approvalMessage)}
                </p>
                <pre className="mt-2 whitespace-pre-wrap rounded-md bg-slate-950 p-3 text-xs leading-6 text-emerald-100">
                  {wechatMessage || t(copy.approvalEmpty)}
                </pre>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    className="inline-flex h-9 items-center gap-1.5 rounded-md bg-emerald-800 px-3 text-sm font-medium text-white disabled:opacity-50"
                    disabled={
                      !selectedPatent ||
                      !form.name ||
                      !form.email ||
                      !form.purpose
                    }
                    onClick={submitRequest}
                    type="button"
                  >
                    {t(copy.submitRequest)}
                    <Send className="size-4" />
                  </button>
                  <button
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-white px-3 text-sm font-medium text-slate-900 disabled:opacity-50"
                    disabled={!wechatMessage}
                    onClick={copyWechatMessage}
                    type="button"
                  >
                    {t(copied ? copy.copied : copy.copyMessage)}
                    <Clipboard className="size-4" />
                  </button>
                </div>
                {copyError && <p role="alert">{t(copyError)}</p>}
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  {t(copy.approvalNote)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8 lg:px-10">
          <Card className="rounded-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-emerald-700" />
                {t(copy.adminPanel)}
              </CardTitle>
              <CardDescription>{t(copy.adminPanelDesc)}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {t(
                requests.length === 0 ? (
                  <div className="rounded-md border border-dashed border-border bg-slate-50 p-4 text-sm text-muted-foreground">
                    {t(copy.noRequests)}
                  </div>
                ) : (
                  requests.map((request) => (
                    <div
                      className="grid gap-3 rounded-md border border-border bg-slate-50 p-4 lg:grid-cols-[1fr_auto]"
                      key={request.id}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge className="bg-slate-950 text-white">
                            {t(request.patentId)}
                          </Badge>
                          <Badge
                            variant={
                              request.status === 'approved'
                                ? 'default'
                                : request.status === 'rejected'
                                  ? 'destructive'
                                  : 'secondary'
                            }
                          >
                            {t(
                              request.status === 'approved'
                                ? copy.approvedStatus
                                : request.status === 'rejected'
                                  ? copy.rejectedStatus
                                  : copy.pendingStatus,
                            )}
                          </Badge>
                        </div>
                        <h3 className="mt-2 text-sm font-semibold leading-6 text-slate-950">
                          {t(
                            isEn
                              ? getPatentView(
                                  patents.find(
                                    (patent) => patent.id === request.patentId,
                                  ) ?? patents[0],
                                  'en',
                                ).title
                              : request.patentTitle,
                          )}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-slate-700">
                          {request.name} ·{' '}
                          {request.organization || t('未填单位')} ·{' '}
                          {request.email}
                        </p>
                        <p className="text-sm leading-6 text-muted-foreground">
                          {t(copy.purposeLabel)}: {request.purpose} ·{' '}
                          {Number.isNaN(Date.parse(request.createdAt))
                            ? request.createdAt
                            : new Date(request.createdAt).toLocaleString(
                                intlLocale,
                              )}
                        </p>
                        {t(
                          request.status === 'approved' ? (
                            <p className="mt-1 text-sm font-medium text-emerald-800">
                              {t(copy.approvedHint)}
                            </p>
                          ) : null,
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          className="inline-flex h-9 items-center gap-1.5 rounded-md bg-emerald-800 px-3 text-sm font-medium text-white"
                          onClick={() => reviewRequest(request.id, 'approved')}
                          type="button"
                        >
                          {t(copy.approve)}
                          <CheckCircle2 className="size-4" />
                        </button>
                        <button
                          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-white px-3 text-sm font-medium text-slate-900"
                          onClick={() => reviewRequest(request.id, 'rejected')}
                          type="button"
                        >
                          {t(copy.reject)}
                          <XCircle className="size-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ),
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <section
        id="patent-library"
        className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10"
      >
        <div className="mb-7 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold text-emerald-800">
              {t('Patent Query')}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-normal">
              {t(copy.patentQueryTitle)}
            </h2>
          </div>
          <div className="rounded-lg border border-border bg-white p-4">
            <label
              className="text-xs font-semibold text-slate-500"
              htmlFor="patent-search"
            >
              {t(isEn ? 'Enter keywords' : '输入关键词查询')}
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-md border border-border bg-slate-50 px-3">
              <Search className="size-4 text-slate-500" />
              <input
                className="h-10 w-full bg-transparent text-sm outline-none"
                id="patent-search"
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t(copy.searchPlaceholder)}
                value={query}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {t(
                groups.map((item) => (
                  <button
                    className={`h-8 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                      item === group
                        ? 'border-emerald-800 bg-emerald-800 text-white'
                        : 'border-border bg-white text-slate-800 hover:bg-emerald-50'
                    }`}
                    key={item}
                    onClick={() => setGroup(item)}
                    type="button"
                  >
                    {t(isEn ? groupLabelsEn[item] : item)}
                  </button>
                )),
              )}
            </div>
          </div>
        </div>

        <div className="mb-4 text-sm text-muted-foreground">
          {t(copy.shown)} {t(filteredPatents.length)} / {t(patents.length)}{' '}
          {t(copy.materials)}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {t(
            filteredPatents.map((patent) => (
              <PatentCard
                onRequest={openRequest}
                onRunPatentAgent={runPatentAgent}
                onPatentDownload={handlePatentDownload}
                downloadCount={downloadStats[patent.id] ?? 0}
                patent={patent}
                request={requestsByPatent.get(patent.id)}
                lang={lang}
                key={patent.id}
              />
            )),
          )}
        </div>
      </section>

      <section id="data-layer" className="border-t border-border bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:px-8 lg:grid-cols-4 lg:px-10">
          {t(
            (isEn
              ? [
                  [
                    'L1 Data Foundation',
                    'Multi-source heterogeneous datasets from wind, PV, thermal power, grids and market trading.',
                  ],
                  [
                    'L2 Operator Library',
                    'Patent capability operators for forecasting, dispatch, clearing, thermal optimization and multi-factor coordination.',
                  ],
                  [
                    'L3 Scenario Agents',
                    'Operator composition, scenario packaging, single-scenario validation and multi-agent collaboration tests.',
                  ],
                  [
                    'L4 Ecosystem Layer',
                    'Management platform, cross-border integration, international standard outputs and strategic expansion.',
                  ],
                ]
              : [
                  [
                    'L1 数据基座',
                    '风电、光伏、火电、电网、市场交易等多源异构数据集。',
                  ],
                  [
                    'L2 算子库',
                    '预测、调度、出清、火电优化、多要素协同等专利能力算子。',
                  ],
                  [
                    'L3 场景智能体',
                    '算子组合、场景封装、单场景验证、多智能体协同测试。',
                  ],
                  [
                    'L4 生态拓展',
                    '管理平台、跨境系统集成、国际标准输出和战略目标承接。',
                  ],
                ]
            ).map(([title, text], index) => {
              const ids = [
                'data-layer',
                'operator-layer',
                'agent-modules',
                'ecosystem',
              ];
              return (
                <Card className="rounded-lg" id={ids[index]} key={title}>
                  <CardHeader>
                    <CardTitle>{t(title)}</CardTitle>
                    <CardDescription className="leading-6">
                      {t(text)}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            }),
          )}
        </div>
      </section>

      <section
        id="renewable"
        className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10"
      >
        <Card className="rounded-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="size-5 text-emerald-700" />
              {t(isEn ? 'Key Theme Summary' : '重点主题归纳')}
            </CardTitle>
            <CardDescription>
              {t(
                isEn
                  ? 'Renewables, dispatch, coal power and international filings form a data-operator-agent-ecosystem patent capability chain.'
                  : '新能源、调度、煤电和国际申请共同构成“数据 - 算子 - 智能体 - 生态”的专利能力链。',
              )}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {t(
              (isEn
                ? topicCardsEn
                : [
                    [
                      '调度控制核心',
                      '电网出清、发电调度、网厂协同与稳定安全校验为系统级智能体提供决策约束。',
                    ],
                    [
                      '新能源预测核心',
                      '风电点位、光伏控制和功率预测形成可复用预测算子，支撑日内和实时优化。',
                    ],
                    [
                      '煤电能耗核心',
                      '火电调峰、煤质识别、锅炉煤参和热耗煤耗建模支撑灵活性与节能运行。',
                    ],
                  ]
              ).map(([title, text], index) => (
                <div
                  className="rounded-md border border-border p-4"
                  id={
                    index === 0
                      ? 'dispatch'
                      : index === 2
                        ? 'thermal'
                        : undefined
                  }
                  key={title}
                >
                  <h3 className="font-semibold">{t(title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {t(text)}
                  </p>
                </div>
              )),
            )}
          </CardContent>
        </Card>
      </section>

      <section id="api-rules" className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="mb-8">
            <p className="text-sm font-semibold text-emerald-800">
              {t('API Contract')}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-normal">
              {t(
                isEn
                  ? 'Website Links and API Query Rules'
                  : '网站链接与 API 查询规则',
              )}
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {t(
              (isEn ? apiRulesEn : apiRules).map(([name, value]) => (
                <div
                  className="rounded-lg border border-border bg-slate-50 p-4"
                  key={name}
                >
                  <p className="text-xs font-semibold text-slate-500">
                    {t(name)}
                  </p>
                  <p className="mt-2 break-words text-sm leading-6 text-slate-900">
                    {t(value)}
                  </p>
                </div>
              )),
            )}
          </div>
          <div className="mt-5 rounded-lg border border-emerald-900/15 bg-emerald-50 p-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 size-5 shrink-0 text-emerald-700" />
              <p className="text-sm leading-7 text-slate-800">
                {t(
                  isEn
                    ? 'Safety boundary: this site is for patent capability display, document links, core-summary search and agent application planning. Outputs involving grid dispatch, protection settings, load transfer or equipment actions are advisory and must enter manual review.'
                    : '安全边界：本网站用于专利能力展示、资料链接、核心要义查询和智能体应用规划。涉及电网调度、保护定值、负荷转供或设备动作时，输出必须作为建议进入人工复核流程。',
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
