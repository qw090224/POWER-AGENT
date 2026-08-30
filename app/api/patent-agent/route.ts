const contract = {
  name: 'Power Patent Agent API',
  version: 'v1',
  purpose: '电力发明专利分析与智能体协同处置接口规则',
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
      path: '/v1/agent/plans',
      description: '生成多智能体协同计划、校验门槛和人工确认节点。',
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
  ],
};

export async function GET() {
  return Response.json(contract, {
    headers: {
      'Cache-Control': 'public, max-age=300',
    },
  });
}
