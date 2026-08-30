const contract = {
  name: 'Power Patent Agent API',
  version: 'v1',
  purpose: '电力发明专利分析与智能体协同处置接口规则',
  corpus: {
    domestic_patent_documents: 19,
    pct_and_international_documents: 3,
    themes: [
      '数字化电力系统与智能体',
      '新能源预测与控制',
      '电网调度、出清与协同控制',
      '煤电、煤质与能耗建模',
      'PCT 与国际申请材料',
    ],
  },
  agent_links: [
    { name: '专利挖掘智能体', href: '#patent-library' },
    { name: '数字电力系统智能体', href: '#digital-system' },
    { name: '调度控制智能体', href: '#dispatch-control' },
    { name: '新能源预测智能体', href: '#renewable' },
    { name: '煤电参数智能体', href: '#thermal-coal' },
    { name: '申请访问入口', href: '#access-request' },
  ],
  ascend_910b_program: {
    download: '/agent-programs/ascend_910b_power_patent_agents.py',
    runtime: 'Huawei Ascend 910B with CANN and MindSpore Ascend build',
    commands: [
      'python ascend_910b_power_patent_agents.py --list-agents',
      'python ascend_910b_power_patent_agents.py --agent renewable --patents 04,05,15,16,18',
      'python ascend_910b_power_patent_agents.py --agent dispatch --patents 07,08,09,11,13,14',
      'python ascend_910b_power_patent_agents.py --agent thermal --patents 06,10,12,17,19',
    ],
    note:
      '网页内运行按钮为前端演示；真实 910B 推理需要下载 Python 程序后在已安装 CANN、驱动和 MindSpore Ascend 版的服务器执行。',
  },
  access_request: {
    status: 'client_side_review_demo',
    wechat: '18813191846',
    required_fields: ['姓名', '单位', '邮箱', '访问用途', '专利编号或智能体模块'],
    workflow: [
      '申请人在专利卡片点击申请访问',
      '填写姓名、单位、邮箱、用途',
      '复制生成的微信审批消息并发送给管理员',
      '管理员在站内审批面板点击通过或不通过',
      '通过后对应专利卡片显示授权状态',
    ],
    production_note:
      '当前版本为受限站点内的审批与下载演示。若要自动推送到个人微信并跨设备持久授权，需要接入企业微信/公众号/小程序 webhook 与持久化后端。',
    pdf_access: 'PDF 原文包含在受限站点中；管理员通过后，前端显示下载原文按钮并触发浏览器保存。',
  },
  authentication: {
    header: 'Authorization',
    scheme: 'Bearer <PATENT_AGENT_TOKEN>',
    note: '生产环境应由服务端代理调用，不在浏览器端暴露 token。',
  },
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Idempotency-Key': '建议在创建任务、派单、策略生成类请求中传入 UUID。',
  },
  endpoints: [
    {
      method: 'POST',
      path: '/v1/access-requests',
      description: '创建专利原文访问申请，生成管理员审批消息。',
    },
    {
      method: 'POST',
      path: '/v1/access-requests/{request_id}/review',
      description: '管理员审批通过或不通过，并更新专利访问授权状态。',
    },
    {
      method: 'GET',
      path: '/patents/patent-{patent_id}.pdf',
      description: '审批通过后，前端下载按钮指向对应 PDF 原文并触发保存。',
    },
    {
      method: 'POST',
      path: '/v1/grid/events/diagnose',
      description: '基于告警、量测、拓扑和工单生成故障诊断建议。',
    },
    {
      method: 'POST',
      path: '/v1/agent/dispatch',
      description: '按资料主题调用专利挖掘、调度、新能源、煤电等智能体。',
    },
    {
      method: 'GET',
      path: '/agent-programs/ascend_910b_power_patent_agents.py',
      description: '下载可在华为昇腾 910B 环境部署运行的专利智能体 Python 程序。',
    },
    {
      method: 'POST',
      path: '/v1/grid/control-plan',
      description: '生成电网、电厂侧协同控制和安全校验建议。',
    },
    {
      method: 'GET',
      path: '/v1/jobs/{job_id}',
      description: '查询异步任务状态、阶段结果和最终报告。',
    },
  ],
  safety: [
    '接口仅返回建议、风险和校验结果，不直接执行电力一次设备动作。',
    '涉及调度、保护定值、负荷转供的结果必须保留人工复核。',
    '所有请求应记录 trace_id、模型版本、规则版本和调用主体。',
    '专利 PDF 原文访问需要管理员人工审批。',
  ],
};

export async function GET() {
  return Response.json(contract, {
    headers: {
      'Cache-Control': 'public, max-age=300',
    },
  });
}
