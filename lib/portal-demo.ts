export const STORE = 'chdoi-portal-interface-v1';
export const roleNames: Record<string, string> = {
  haitou: '华电海投',
  global: '华电环球',
  construction: '境外项目公司',
  production: '境外已建电厂',
  research: '大学与研发中心',
  partner: '其他合作单位',
};
export const subjects = [
  '光功率预测',
  '光储能',
  '风电预测',
  '风电故障检测',
  '水电水资源调度',
  '光风水一体化（国家政府间合作项目）',
  '电力交易',
];
export const servers = [
  '国内监控中心服务器',
  '境外项目服务器',
  '境外电厂服务器',
  '集团华为算力',
  '国内 OBS 对象存储',
];
export type RecordData = {
  id: string;
  kind: string;
  owner: string;
  title: string;
  createdAt: string;
  [key: string]: any;
};
export type Demo = {
  records: RecordData[];
  passwords: Record<string, string>;
  connections: Record<string, string>;
};
export const emptyDemo: Demo = { records: [], passwords: {}, connections: {} };
export function readDemo(): Demo {
  try {
    const d = JSON.parse(localStorage.getItem(STORE) || 'null');
    return d && Array.isArray(d.records) && d.passwords && d.connections
      ? d
      : structuredClone(emptyDemo);
  } catch {
    return structuredClone(emptyDemo);
  }
}
export function saveDemo(d: Demo) {
  localStorage.setItem(STORE, JSON.stringify(d));
  window.dispatchEvent(new Event('chdoi-change'));
}
export function record(
  kind: string,
  owner: string,
  values: Record<string, any>,
): RecordData {
  return {
    ...values,
    id: crypto.randomUUID(),
    kind,
    owner,
    createdAt: new Date().toISOString(),
    title: String(values.title || '未命名'),
  };
}
export async function digest(value: string) {
  return Array.from(
    new Uint8Array(
      await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)),
    ),
  )
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('');
}
export function aggregate(reports: RecordData[]) {
  const energy = reports.reduce((s, r) => s + Number(r.energy), 0),
    capacity = reports.reduce((s, r) => s + Number(r.capacity), 0),
    amount = reports.reduce((s, r) => s + Number(r.amount), 0),
    period = reports.reduce(
      (s, r) => s + Number(r.capacity) * Number(r.periodHours),
      0,
    ),
    available = reports.reduce(
      (s, r) => s + Number(r.capacity) * Number(r.availableHours),
      0,
    );
  return {
    energy,
    amount,
    hours: capacity ? energy / capacity : 0,
    utilization: period ? (available / period) * 100 : 0,
    price: energy ? amount / (energy * 1000) : 0,
  };
}
export function mayRead(r: RecordData, role: string) {
  if (r.kind === 'knowledge')
    return (
      r.owner === role ||
      (r.visibility === '公用知识库' && (r.grants || []).includes(role))
    );
  if (r.kind === 'notification')
    return r.owner === role || (r.recipients || []).includes(role);
  return (
    r.owner === role ||
    role === 'haitou' ||
    role === 'global' ||
    (r.kind === 'workflow' && role === 'research')
  );
}
export const actions: Record<
  string,
  { role: string; next: string; label: string }[]
> = {
  待研发受理: [{ role: 'research', next: '研发中', label: '受理需求' }],
  研发中: [{ role: 'research', next: '待海投审批', label: '提交程序版本' }],
  待海投审批: [
    { role: 'haitou', next: '待环球执行', label: '审批通过' },
    { role: 'haitou', next: '退回修改', label: '退回修改' },
  ],
  退回修改: [{ role: 'research', next: '待海投审批', label: '重新提交版本' }],
  待环球执行: [{ role: 'global', next: '待单位验收', label: '登记执行结果' }],
  待单位验收: [
    { role: 'owner', next: '已闭环', label: '验收归档' },
    { role: 'owner', next: '退回修改', label: '反馈问题' },
  ],
  交易待审批: [
    { role: 'haitou', next: '交易待执行', label: '审批通过' },
    { role: 'haitou', next: '交易退回', label: '退回方案' },
  ],
  交易退回: [{ role: 'owner', next: '交易待审批', label: '修订后重新提交' }],
  交易待执行: [
    { role: 'global', next: '交易待复核', label: '登记交易执行回执' },
  ],
  交易待复核: [{ role: 'haitou', next: '已闭环', label: '复核归档' }],
};
export function allowedActions(r: RecordData, role: string) {
  return (actions[r.status] || []).filter(
    (a) => a.role === role || (a.role === 'owner' && r.owner === role),
  );
}
export function transition(
  r: RecordData,
  role: string,
  next: string,
  note: string,
  version = '',
  filename = '',
) {
  if (!allowedActions(r, role).some((a) => a.next === next))
    throw Error('当前单位无权办理该步骤');
  if (!note.trim()) throw Error('请填写处理意见');
  if (next === '待海投审批' && (!version.trim() || !filename))
    throw Error('请填写版本号并选择程序文件');
  return {
    ...r,
    status: next,
    version: version || r.version,
    filename: filename || r.filename,
    history: [
      ...(r.history || []),
      {
        time: new Date().toISOString(),
        role: roleNames[role],
        action: next,
        note,
        version,
        filename,
      },
    ],
  };
}
