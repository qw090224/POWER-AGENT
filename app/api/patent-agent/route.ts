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
  access_request: {
    status: 'manual_review_required',
    wechat: '18813191846',
    required_fields: ['姓名', '单位', '邮箱', '访问用途', '专利编号或智能体模块'],
    pdf_access: '专利 PDF 原文不公开裸链展示；管理员同意后加入访问白名单或发送授权访问链接。',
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
      path: '/v1/patent/analyze',
      description: '抽取技术问题、创新点、权利要求和可规避风险。',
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
