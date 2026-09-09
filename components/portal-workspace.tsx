'use client';
/* localized-jsx */
import { useLocale } from '@/components/locale-provider';

import { useEffect, useId, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Download,
  FileText,
  FolderOpen,
  KeyRound,
  LogOut,
  Plus,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Choice, Field, Area, Empty, DataTable } from './portal-controls';
import Metrics from './portal-metrics';
import ProjectNetwork from './portal-network';
import {
  readDemo,
  saveDemo,
  emptyDemo,
  record,
  roleNames,
  subjects,
  servers,
  mayRead,
  allowedActions,
  transition,
  digest,
  type Demo,
  type RecordData,
} from '@/lib/portal-demo';
import './portal.css';
import LocaleSwitch from './locale-switch';

const roleOptions = Object.entries(roleNames).map(([value, label]) => ({
  value,
  label,
}));
const navs: Record<string, [string, string][]> = {
  haitou: [
    ['overview', '管理总览'],
    ['workflow', '科研与程序审批'],
    ['trading', '电力交易审批'],
    ['knowledge', '海投知识库'],
    ['notifications', '通知分发'],
    ['settings', '服务器与账户'],
  ],
  global: [
    ['overview', '监控中心'],
    ['workflow', '程序部署与运维'],
    ['trading', '电力交易执行'],
    ['knowledge', '环球知识库'],
    ['notifications', '通知分发'],
    ['settings', '服务器与账户'],
  ],
  construction: [
    ['overview', '建设平台总览'],
    ['projects', '建设简介与项目'],
    ['network', '建设网络图'],
    ['workflow', '科研项目与程序需求'],
    ['knowledge', '建设知识库'],
    ['notifications', '单位通知'],
    ['settings', '服务器与账户'],
  ],
  production: [
    ['overview', '生产技术总览'],
    ['reports', '生产运营报表'],
    ['workflow', '科研项目与程序需求'],
    ['retrofit', '技改项目'],
    ['knowledge', '生产知识库'],
    ['notifications', '单位通知'],
    ['settings', '服务器与账户'],
  ],
  research: [
    ['overview', '研发平台总览'],
    ['centers', '研发中心与研究方向'],
    ['workflow', '程序版本与研发任务'],
    ['knowledge', '研发知识库'],
    ['notifications', '单位通知'],
    ['settings', '服务器与账户'],
  ],
  partner: [
    ['overview', '协作总览'],
    ['notifications', '通知与配合事项'],
    ['knowledge', '合作单位知识库'],
    ['settings', '服务器与账户'],
  ],
};

const formValues = (e: FormEvent<HTMLFormElement>) =>
  Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<
    string,
    string
  >;
function FileField({ label = '程序文件（仅保存文件名）' }: { label?: string }) {
  const { t } = useLocale();
  const id = useId();
  const [filename, setFilename] = useState('');

  return (
    <label className="p-field p-wide">
      <span>{t(label)}</span>
      <span className="p-file-control">
        <input
          id={id}
          type="file"
          name="file"
          required
          aria-label={t(label)}
          onChange={(e) => setFilename(e.currentTarget.files?.[0]?.name || '')}
        />
        <span className="p-file-button" aria-hidden="true">
          {t('选择文件')}
        </span>
        <span className="p-file-name" aria-hidden="true">
          {filename || t('未选择文件')}
        </span>
      </span>
      <small>
        {t('演示版仅登记文件名称与大小，不读取、上传或保存文件内容。')}
      </small>
    </label>
  );
}
function PermissionChecks({
  name,
  label,
  initial = [],
}: {
  name: string;
  label: string;
  initial?: string[];
}) {
  const { t } = useLocale();

  return (
    <fieldset className="p-wide p-checks">
      <legend>{t(label)}</legend>
      {t(
        roleOptions.map((o) => (
          <label key={o.value}>
            <input
              type="checkbox"
              name={name}
              value={o.value}
              defaultChecked={initial.includes(o.value)}
            />
            {t(o.label)}
          </label>
        )),
      )}
    </fieldset>
  );
}

export default function Workspace() {
  const { t, intlLocale } = useLocale();
  const date = (s: string) => new Date(s).toLocaleString(intlLocale);

  const [role, setRole] = useState('haitou'),
    [tab, setTab] = useState('overview'),
    [energy, setEnergy] = useState('全部'),
    [ready, setReady] = useState(false),
    [logged, setLogged] = useState(false),
    [data, setData] = useState<Demo>(emptyDemo),
    [server, setServer] = useState(servers[0]),
    [msg, setMsg] = useState(''),
    [modal, setModal] = useState(''),
    [selected, setSelected] = useState<RecordData | null>(null),
    [next, setNext] = useState(''),
    [query, setQuery] = useState(''),
    [scope, setScope] = useState('全部'),
    [projectId, setProjectId] = useState(''),
    [connector, setConnector] = useState('IMA');
  useEffect(() => {
    const q = new URLSearchParams(location.search),
      r = q.get('unit') || 'haitou';
    const safe = roleNames[r] ? r : 'haitou';
    setRole(safe);
    const requested = q.get('tab') || 'overview';
    setTab(navs[safe].some(([k]) => k === requested) ? requested : 'overview');
    setEnergy(q.get('energy') || '全部');
    setData(readDemo());
    try {
      setLogged(sessionStorage.getItem('chdoi-demo-role') === safe);
    } catch {}
    setReady(true);
    const update = () => setData(readDemo());
    window.addEventListener('storage', update);
    return () => window.removeEventListener('storage', update);
  }, []);
  function commit(d: Demo) {
    try {
      saveDemo(d);
      setData(d);
      return true;
    } catch {
      setMsg('浏览器存储不可用或已满，未保存。请导出已有目录后重试。');
      return false;
    }
  }
  function append(r: RecordData) {
    if (commit({ ...data, records: [...data.records, r] })) {
      setModal('');
      setMsg('已保存本机演示记录。');
    }
  }
  function replace(r: RecordData) {
    if (
      commit({
        ...data,
        records: data.records.map((x) => (x.id === r.id ? r : x)),
      })
    ) {
      setModal('');
      setMsg('已更新本机演示记录。');
    }
  }
  function open(kind: string, r: RecordData | null = null) {
    setSelected(r);
    setModal(kind);
    setMsg('');
  }
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = formValues(e);
    const hash = await digest(v.password);
    if (
      v.username === 'CHDOI' &&
      hash === (data.passwords[role] || (await digest('CHDOI')))
    ) {
      setLogged(true);
      try {
        sessionStorage.setItem('chdoi-demo-role', role);
      } catch {}
      setMsg('已进入本机演示工作台。');
    } else
      setMsg(
        '用户名或密码不正确。初始用户名、密码均为 CHDOI；已改密则使用新密码。',
      );
  }
  function logout() {
    setLogged(false);
    try {
      sessionStorage.removeItem('chdoi-demo-role');
    } catch {}
    setMsg('已退出演示账户。');
  }
  function exportData() {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            format: 'CHDOI interface demo',
            exportedAt: new Date().toISOString(),
            records: data.records.filter((r) => mayRead(r, role)),
            connections: data.connections,
          },
          null,
          2,
        ),
      ],
      { type: 'application/json' },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CHDOI-' + role + '-演示目录.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const visible = data.records.filter((r) => mayRead(r, role));
  const workflows = visible.filter((r) => r.kind === 'workflow');
  const projects = visible.filter((r) => r.kind === 'project');
  const reports = visible.filter(
    (r) =>
      r.kind === 'report' && (energy === '全部' || r.energyType === energy),
  );
  const notices = visible.filter((r) => r.kind === 'notification');
  const docs = visible.filter(
    (r) =>
      r.kind === 'knowledge' &&
      (scope === '全部' || r.visibility === scope) &&
      (r.title + ' ' + r.category + ' ' + t(r.category) + ' ' + r.region)
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const trading = visible.filter((r) => r.kind === 'trade');
  const panel = (
    title: string,
    body: React.ReactNode,
    action?: React.ReactNode,
  ) => (
    <section className="p-panel">
      <div className="p-section-title">
        <h2>{t(title)}</h2>
        {t(action)}
      </div>
      {t(body)}
    </section>
  );
  const addButton = (label: string, kind: string) => (
    <button className="p-button" onClick={() => open(kind)}>
      <Plus size={16} />
      {t(label)}
    </button>
  );
  const workflowTable = (list: RecordData[]) =>
    list.length ? (
      <DataTable
        headers={['任务 / 研究方向', '需求单位', '版本', '当前环节', '操作']}
        rows={list.map((r) => [
          <>
            <strong>{t(r.title)}</strong>
            <small className="p-block">{t(r.subject || r.market)}</small>
          </>,
          r.organization || roleNames[r.owner],
          r.version || '待提交',
          <span className={'p-tag ' + (r.status === '已闭环' ? 'done' : '')}>
            {t(r.status)}
          </span>,
          <button className="p-link" onClick={() => open('detail', r)}>
            {t('查看 / 办理 →')}
          </button>,
        ])}
      />
    ) : (
      <Empty>{t('新增需求或交易方案后，可切换单位演示审批和执行。')}</Empty>
    );
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      const v = formValues(e),
        fd = new FormData(e.currentTarget),
        file = fd.get('file') as File | null;
      if (modal === 'project' || modal === 'retrofit') {
        if (v.end < v.start) throw Error('结束日期不能早于开始日期');
        const values = {
          ...v,
          investment: Number(v.investment),
          status: v.status || '筹备中',
        };
        selected
          ? replace({ ...selected, ...values })
          : append(
              record(
                modal === 'project' ? 'project' : 'retrofit',
                role,
                values,
              ),
            );
      } else if (modal === 'workflow') {
        append(
          record('workflow', role, {
            ...v,
            status: '待研发受理',
            history: [
              {
                time: new Date().toISOString(),
                role: roleNames[role],
                action: '提出程序需求',
                note: v.details,
              },
            ],
          }),
        );
      } else if (modal === 'trade') {
        append(
          record('trade', role, {
            ...v,
            status: '交易待审批',
            history: [
              {
                time: new Date().toISOString(),
                role: roleNames[role],
                action: '提交交易方案',
                note: v.details,
              },
            ],
          }),
        );
      } else if (modal === 'report') {
        const [y, m] = v.month.split('-').map(Number),
          periodHours = new Date(y, m, 0).getDate() * 24;
        const capacity = Number(v.capacity),
          availableHours = Number(v.availableHours),
          generation = Number(v.energy),
          amount = Number(v.amount);
        if (
          capacity <= 0 ||
          availableHours < 0 ||
          availableHours > periodHours ||
          generation < 0 ||
          amount < 0 ||
          ![capacity, availableHours, generation, amount].every(Number.isFinite)
        )
          throw Error('请填写有效数值；可用小时不能超过当月日历小时');
        if (generation > capacity * periodHours)
          throw Error('发电量超过装机容量与当月小时数的乘积，请核对单位');
        if (
          data.records.some(
            (r) =>
              r.kind === 'report' &&
              r.plant.trim() === v.plant.trim() &&
              r.month === v.month &&
              r.id !== selected?.id,
          )
        )
          throw Error('该电厂当月已有报表，请编辑原报表，避免重复汇总');
        const values = {
          ...v,
          title: v.plant + ' / ' + v.month,
          capacity,
          availableHours,
          energy: generation,
          amount,
          periodHours,
        };
        selected
          ? replace({ ...selected, ...values })
          : append(record('report', role, values));
      } else if (modal === 'knowledge') {
        const visibility = v.visibility,
          grants =
            visibility === '公用知识库' ? fd.getAll('grants').map(String) : [];
        if (!selected && !file?.name) throw Error('请选择资料文件');
        const values = {
          ...v,
          filename: file?.name || selected?.filename,
          size: file?.size || selected?.size,
          grants,
          visibility,
        };
        delete (values as any).file;
        selected
          ? replace({ ...selected, ...values })
          : append(record('knowledge', role, values));
      } else if (modal === 'notification') {
        const recipients = fd.getAll('recipients').map(String);
        if (!recipients.length) throw Error('至少选择一个接收单位');
        append(record('notification', role, { ...v, recipients, readBy: [] }));
      } else if (modal === 'milestone') {
        if (!v.projectId) throw Error('请先建立建设项目');
        if (v.end < v.start) throw Error('完成日期不能早于开始日期');
        append(record('milestone', role, { ...v }));
      } else if (modal === 'action' && selected) {
        if (next === '待海投审批' && !file?.name)
          throw Error('请选择本次提交的程序文件');
        replace(
          transition(selected, role, next, v.note, v.version, file?.name),
        );
      } else if (modal === 'connector') {
        let url: URL;
        try {
          url = new URL(v.url);
        } catch {
          throw Error('请输入完整的 HTTPS 知识库链接');
        }
        const allowed =
          connector === 'IMA'
            ? ['ima.qq.com']
            : ['pan.baidu.com', 'yun.baidu.com'];
        if (
          url.protocol !== 'https:' ||
          !allowed.includes(url.hostname) ||
          url.username ||
          url.password
        )
          throw Error('请使用对应平台的官方 HTTPS 链接');
        const values = {
          title: connector + ' 知识库连接',
          provider: connector,
          url: url.href,
          account: v.account,
          visibility: v.visibility,
          status: '待国内接入',
          region: v.region,
        };
        selected
          ? replace({ ...selected, ...values })
          : append(record('connector', role, values));
      }
    } catch (err) {
      setMsg(err instanceof Error ? err.message : '保存失败，请检查表单。');
    }
  }

  if (!ready)
    return <div className="portal p-loading">{t('正在加载协同工作台…')}</div>;
  return (
    <div className="portal">
      <header className="p-header">
        <a className="p-brand" href="/">
          <span className="p-logo">
            <Zap size={24} />
          </span>
          <span>
            {t('华电国际业务协同平台')}
            <small>
              {t('CHDOI ·')}
              {t(roleNames[role])}
            </small>
          </span>
        </a>
        <nav>
          <LocaleSwitch />
          <a href="/">
            <ArrowLeft size={16} />
            {t('返回主页面')}
          </a>
          <a href="/patents">{t('专利与智能应用')}</a>
          {t(
            logged && (
              <button className="p-link" onClick={logout}>
                <LogOut size={15} />
                {t('退出')}
              </button>
            ),
          )}
        </nav>
      </header>
      <div className="p-demo-banner">
        {t(
          '界面演示｜账号与业务目录仅保存在当前浏览器，权限为演示逻辑，不构成真实访问保护；文件不上传，交易和算力指令不执行。',
        )}
      </div>
      {t(
        !logged ? (
          <main className="p-login">
            <div className="p-login-story">
              <p className="p-eyebrow">{t('单位工作入口')}</p>
              <h1>{t(roleNames[role])}</h1>
              <p>
                {t(
                  navs[role]
                    .filter(([k]) => k !== 'settings')
                    .map(([, v]) => v)
                    .join(' · '),
                )}
              </p>
              <div className="p-flow">
                {t(
                  ['账号登录', '选择服务器', '办理单位事项'].map((s, i) => (
                    <div key={s}>
                      <span>0{t(i + 1)}</span>
                      <strong>{t(s)}</strong>
                    </div>
                  )),
                )}
              </div>
              <p className="p-note">
                {t(
                  '初始用户名和密码均为 CHDOI。进入后可修改本单位的演示密码。正式部署时按人员分配账户、由国内服务器校验权限。',
                )}
              </p>
            </div>
            <form className="p-panel p-login-form" onSubmit={login}>
              <KeyRound size={30} />
              <h2>
                {t('登录')}
                {t(roleNames[role])}
              </h2>
              <Field name="username" label={t('用户名')} initial="CHDOI" />
              <Field name="password" label={t('密码')} type="password" />
              <Choice
                label={t('服务器选项')}
                options={servers}
                value={server}
                onChange={setServer}
              />
              <p className="p-caption">
                {t('所有服务器当前均为“待接入”，选择用于演示路由。')}
              </p>
              <button className="p-button" type="submit">
                {t('进入平台')}
              </button>
              <a href="/" className="p-link">
                {t('切换其他单位')}
              </a>
              {t(
                msg && (
                  <p role="alert" className="p-message">
                    {t(msg)}
                  </p>
                ),
              )}
            </form>
          </main>
        ) : (
          <div className="p-work-layout">
            <aside className="p-side">
              <p className="p-eyebrow">{t(roleNames[role])}</p>
              <nav>
                {t(
                  navs[role].map(([key, label]) => (
                    <button
                      key={key}
                      className={tab === key ? 'active' : ''}
                      onClick={() => {
                        setTab(key);
                        setMsg('');
                      }}
                    >
                      {t(label)}
                    </button>
                  )),
                )}
              </nav>
              <div className="p-side-bottom">
                <Server size={19} />
                <small>
                  {t(server)}
                  <br />
                  {t('待国内注册后接入')}
                </small>
                <a href="/">{t('切换单位 →')}</a>
              </div>
            </aside>
            <main className="p-work-main">
              <div className="p-heading">
                <div>
                  <p className="p-eyebrow">
                    {t(roleNames[role])}
                    {t('/ 工作台')}
                  </p>
                  <h1>{t(navs[role].find(([k]) => k === tab)?.[1])}</h1>
                </div>
                <button className="p-button secondary" onClick={exportData}>
                  <Download size={16} />
                  {t('导出演示目录')}
                </button>
              </div>
              {t(
                msg && (
                  <p className="p-message" role="status">
                    {t(msg)}
                  </p>
                ),
              )}
              {t(
                tab === 'overview' && (
                  <>
                    <Metrics
                      energyType={energy === '全部' ? undefined : energy}
                    />
                    <div className="p-mini-grid">
                      {t(
                        [
                          [
                            '待办流程',
                            String(
                              [...workflows, ...trading].filter(
                                (r) => allowedActions(r, role).length,
                              ).length,
                            ),
                          ],
                          [
                            '可见知识资料',
                            String(
                              visible.filter((r) => r.kind === 'knowledge')
                                .length,
                            ),
                          ],
                          ['单位通知', String(notices.length)],
                        ].map(([k, v]) => (
                          <div className="p-panel" key={k}>
                            <span>{t(k)}</span>
                            <strong>{t(v)}</strong>
                          </div>
                        )),
                      )}
                    </div>
                    {t(
                      role === 'global' &&
                        panel(
                          '国内监控中心 · 网络与算力',
                          <>
                            <div className="p-topology">
                              <span>{t('境外服务器')}</span>
                              <b>→</b>
                              <span>{t('国内监控中心')}</span>
                              <b>→</b>
                              <span>{t('集团华为算力')}</span>
                            </div>
                            <DataTable
                              headers={['节点', '用途', '状态']}
                              rows={servers.map((s) => [
                                s,
                                s.includes('算力')
                                  ? '程序运行与预测推理'
                                  : s.includes('OBS')
                                    ? '知识资料与程序存储'
                                    : '业务数据归集与监控',
                                <span className="p-tag">{t('待接入')}</span>,
                              ])}
                            />
                            <div className="p-actions">
                              <button
                                className="p-button"
                                onClick={() => setTab('workflow')}
                              >
                                {t('查看运维执行任务')}
                              </button>
                              <button
                                className="p-button secondary"
                                onClick={() => setTab('settings')}
                              >
                                {t('配置服务器窗口')}
                              </button>
                            </div>
                          </>,
                        ),
                    )}
                    {t(
                      role === 'research' &&
                        panel(
                          '研发组织与任务',
                          <>
                            <div className="p-two">
                              <div>
                                <h3>{t('华电环球外资研发中心')}</h3>
                                <p>
                                  {t('境外需求适配、算法研发、程序版本维护。')}
                                </p>
                              </div>
                              <div>
                                <h3>{t('产学研（北工大）中心')}</h3>
                                <p>
                                  {t(
                                    '联合研究、算法验证与国家政府间合作项目。',
                                  )}
                                </p>
                              </div>
                            </div>
                            <button
                              className="p-button"
                              onClick={() => setTab('centers')}
                            >
                              {t('进入研究方向')}
                            </button>
                          </>,
                        ),
                    )}
                    {t(
                      role === 'construction' &&
                        panel(
                          '建设项目',
                          <>
                            <p>
                              {t(
                                '投资、周期、简介、建设网络图和科研项目统一维护。',
                              )}
                            </p>
                            <div className="p-actions">
                              <button
                                className="p-button"
                                onClick={() => setTab('projects')}
                              >
                                {t('建设简介与项目')}
                              </button>
                              <button
                                className="p-button secondary"
                                onClick={() => setTab('network')}
                              >
                                {t('建设网络图')}
                              </button>
                            </div>
                          </>,
                        ),
                    )}
                    {t(
                      role === 'production' &&
                        panel(
                          '煤电 · 风电 · 光伏 · 水电',
                          <>
                            <p>
                              {t(
                                '按电厂、月份报送生产数据，自动回到主页面同口径汇总。',
                              )}
                            </p>
                            <div className="p-actions">
                              <button
                                className="p-button"
                                onClick={() => setTab('reports')}
                              >
                                {t('填写生产报表')}
                              </button>
                              <button
                                className="p-button secondary"
                                onClick={() => setTab('retrofit')}
                              >
                                {t('维护技改项目')}
                              </button>
                            </div>
                          </>,
                        ),
                    )}
                    {t(
                      role === 'partner' &&
                        panel(
                          '协作与通知',
                          <>
                            <p>{t('接收分发通知，登记配合事项处理反馈。')}</p>
                            <button
                              className="p-button"
                              onClick={() => setTab('notifications')}
                            >
                              {t('查看单位通知')}
                            </button>
                          </>,
                        ),
                    )}
                    {t(
                      ['haitou', 'global', 'research'].includes(role) &&
                        panel(
                          '科研程序与电力交易待办',
                          workflowTable(
                            [...workflows, ...trading].filter(
                              (r) => allowedActions(r, role).length,
                            ),
                          ),
                        ),
                    )}
                  </>
                ),
              )}
              {t(
                tab === 'projects' &&
                  panel(
                    '建设简介 · 投资与周期',
                    projects.length ? (
                      <div className="p-record-grid">
                        {t(
                          projects.map((r) => (
                            <article className="p-record" key={r.id}>
                              <span className="p-tag">{t(r.status)}</span>
                              <h3>{t(r.title)}</h3>
                              <p>{t(r.description)}</p>
                              <dl>
                                <dt>{t('项目公司 / 区域')}</dt>
                                <dd>
                                  {t(r.organization)} / {t(r.region)}
                                </dd>
                                <dt>{t('计划投资')}</dt>
                                <dd>
                                  {t(
                                    Number(r.investment).toLocaleString(
                                      intlLocale,
                                    ),
                                  )}{' '}
                                  {t(r.currency)}
                                </dd>
                                <dt>{t('建设周期')}</dt>
                                <dd>
                                  {t(r.start)} → {t(r.end)}
                                </dd>
                              </dl>
                              <button
                                className="p-link"
                                onClick={() => open('project', r)}
                              >
                                {t('编辑建设简介')}
                              </button>
                            </article>
                          )),
                        )}
                      </div>
                    ) : (
                      <Empty>
                        {t(
                          '添加项目投资、周期和简介后，可维护对应建设网络图。',
                        )}
                      </Empty>
                    ),
                    addButton('新增建设项目', 'project'),
                  ),
              )}
              {t(
                tab === 'network' &&
                  panel(
                    '建设网络图 · 里程碑与依赖',
                    <>
                      <Choice
                        label={t('建设项目')}
                        options={
                          projects.length
                            ? projects.map((r) => ({
                                value: r.id,
                                label: r.title,
                              }))
                            : [{ value: '', label: '请先添加建设项目' }]
                        }
                        value={projectId || projects[0]?.id || ''}
                        onChange={setProjectId}
                      />
                      <ProjectNetwork
                        nodes={visible.filter(
                          (r) =>
                            r.kind === 'milestone' &&
                            r.projectId === (projectId || projects[0]?.id),
                        )}
                      />
                      <div className="p-network-list">
                        {t(
                          visible
                            .filter(
                              (r) =>
                                r.kind === 'milestone' &&
                                r.projectId === (projectId || projects[0]?.id),
                            )
                            .map((r, i) => (
                              <div className="p-network-item" key={r.id}>
                                <span className="p-network-number">
                                  {t(i + 1)}
                                </span>
                                <div>
                                  <h3>{t(r.title)}</h3>
                                  <p>
                                    {t(r.start)} → {t(r.end)}
                                    {t('· 负责人：')}
                                    {t(r.responsible)}
                                  </p>
                                  <small>
                                    {t('前置节点：')}
                                    {t(
                                      data.records.find(
                                        (x) => x.id === r.dependsOn,
                                      )?.title || '无（起始节点）',
                                    )}
                                  </small>
                                </div>
                                <Choice
                                  label={t('节点状态')}
                                  options={[
                                    '未开始',
                                    '进行中',
                                    '已完成',
                                    '延期',
                                  ]}
                                  value={r.status}
                                  onChange={(status) =>
                                    replace({ ...r, status })
                                  }
                                />
                              </div>
                            )),
                        )}
                      </div>
                      {t(
                        !visible.some((r) => r.kind === 'milestone') && (
                          <Empty>
                            {t(
                              '以里程碑及前置依赖构建网络图；状态可逐项更新。',
                            )}
                          </Empty>
                        ),
                      )}
                    </>,
                    <button
                      className="p-button"
                      disabled={!projects.length}
                      onClick={() => open('milestone')}
                    >
                      {t('新增里程碑')}
                    </button>,
                  ),
              )}
              {t(
                tab === 'reports' && (
                  <>
                    {t(
                      panel(
                        '生产运营报表报送',
                        <>
                          <Choice
                            label={t('能源类型')}
                            options={['全部', '煤电', '风电', '光伏', '水电']}
                            value={energy}
                            onChange={setEnergy}
                          />
                          <Metrics
                            energyType={energy === '全部' ? undefined : energy}
                          />
                          {t(
                            reports.length ? (
                              <DataTable
                                headers={[
                                  '电厂 / 月份',
                                  '类型',
                                  '发电量 MWh',
                                  '装机 MW',
                                  '可用小时',
                                  '总电费',
                                  '操作',
                                ]}
                                rows={reports.map((r) => [
                                  <>
                                    {t(r.plant)}
                                    <small className="p-block">
                                      {t(r.month)}
                                    </small>
                                  </>,
                                  r.energyType,
                                  r.energy,
                                  r.capacity,
                                  r.availableHours,
                                  Number(r.amount).toLocaleString(intlLocale) +
                                    ' ' +
                                    r.currency,
                                  <button
                                    className="p-link"
                                    onClick={() => open('report', r)}
                                  >
                                    {t('编辑')}
                                  </button>,
                                ])}
                              />
                            ) : (
                              <Empty>
                                {t('报送后主页面同步汇总本机演示数据。')}
                              </Empty>
                            ),
                          )}
                        </>,
                        addButton('填写报表', 'report'),
                      ),
                    )}
                  </>
                ),
              )}
              {t(
                tab === 'retrofit' &&
                  panel(
                    '技改项目',
                    visible.filter((r) => r.kind === 'retrofit').length ? (
                      <DataTable
                        headers={[
                          '项目',
                          '电厂 / 单位',
                          '预算',
                          '周期',
                          '状态',
                          '操作',
                        ]}
                        rows={visible
                          .filter((r) => r.kind === 'retrofit')
                          .map((r) => [
                            r.title,
                            r.organization,
                            r.investment + ' ' + r.currency,
                            r.start + ' → ' + r.end,
                            r.status,
                            <button
                              className="p-link"
                              onClick={() => open('retrofit', r)}
                            >
                              {t('编辑')}
                            </button>,
                          ])}
                      />
                    ) : (
                      <Empty>{t('登记技改目标、预算、周期与实施进展。')}</Empty>
                    ),
                    addButton('新增技改项目', 'retrofit'),
                  ),
              )}
              {t(
                tab === 'centers' && (
                  <>
                    {t(
                      panel(
                        '研发中心',
                        <div className="p-two">
                          <article className="p-record">
                            <h3>{t('华电环球外资研发中心')}</h3>
                            <p>
                              {t(
                                '对接境外项目公司需求，维护按区域适配的算法程序。',
                              )}
                            </p>
                          </article>
                          <article className="p-record">
                            <h3>{t('产学研（北工大）中心')}</h3>
                            <p>
                              {t(
                                '组织产学研联合攻关，开展政府间合作项目研究。',
                              )}
                            </p>
                          </article>
                        </div>,
                      ),
                    )}
                    {t(
                      panel(
                        '三大研发板块 · 七个研究方向',
                        <div className="p-research-groups">
                          {t(
                            [
                              ['新能源预测与储能', subjects.slice(0, 4)],
                              ['水电与多能协同', subjects.slice(4, 6)],
                              ['电力交易', subjects.slice(6)],
                            ].map(([name, items]) => (
                              <article className="p-record" key={String(name)}>
                                <h3>{t(name)}</h3>
                                {t(
                                  (items as string[]).map((s) => (
                                    <button
                                      key={s}
                                      className="p-topic"
                                      onClick={() => {
                                        setTab('workflow');
                                        setQuery(s);
                                      }}
                                    >
                                      {t(s)}
                                      <span>{t('查看任务 →')}</span>
                                    </button>
                                  )),
                                )}
                              </article>
                            )),
                          )}
                        </div>,
                      ),
                    )}
                  </>
                ),
              )}
              {t(
                tab === 'workflow' && (
                  <>
                    {t(
                      panel(
                        '需求 → 研发 → 海投审批 → 环球执行 → 验收',
                        <>
                          <div className="p-flow">
                            {t(
                              [
                                '待研发受理',
                                '研发中',
                                '待海投审批',
                                '待环球执行',
                                '待单位验收',
                                '已闭环',
                              ].map((s) => (
                                <div key={s}>
                                  <strong>{t(s)}</strong>
                                  <span>
                                    {t(
                                      workflows.filter((r) => r.status === s)
                                        .length,
                                    )}
                                    {t('项')}
                                  </span>
                                </div>
                              )),
                            )}
                          </div>
                          <div className="p-toolbar">
                            <label className="p-field">
                              <span>{t('搜索任务或研究方向')}</span>
                              <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={t('输入项目、需求或研究方向')}
                              />
                            </label>
                          </div>
                          {t(
                            workflowTable(
                              workflows.filter((r) =>
                                (r.title + ' ' + r.subject).includes(query),
                              ),
                            ),
                          )}
                        </>,
                        [
                          'construction',
                          'production',
                          'global',
                          'research',
                        ].includes(role)
                          ? addButton('提交科研 / 程序需求', 'workflow')
                          : undefined,
                      ),
                    )}
                  </>
                ),
              )}
              {t(
                tab === 'trading' &&
                  panel(
                    '电力交易 · 海投审批 / 环球执行',
                    <>
                      <p>
                        {t(
                          '维护交易方案、计划电量、价格及执行回执。当前仅演示内部流程，不连接市场或下达实际交易指令。',
                        )}
                      </p>
                      {t(workflowTable(trading))}
                    </>,
                    addButton('新增交易方案', 'trade'),
                  ),
              )}
              {t(
                tab === 'knowledge' && (
                  <>
                    {t(
                      panel(
                        roleNames[role] + '知识库',
                        <>
                          <div className="p-toolbar">
                            <label className="p-field">
                              <span>{t('搜索知识资料')}</span>
                              <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={t('标题、分类、境外区域')}
                              />
                            </label>
                            <Choice
                              label={t('资料范围')}
                              options={['全部', '公用知识库', '私人知识库']}
                              value={scope}
                              onChange={setScope}
                            />
                          </div>
                          {t(
                            docs.length ? (
                              <DataTable
                                headers={[
                                  '知识资料',
                                  '单位 / 区域',
                                  '分类 / 存储目标',
                                  '可见范围',
                                  '操作',
                                ]}
                                rows={docs.map((r) => [
                                  <>
                                    <FileText size={16} />
                                    {t(r.title)}
                                    <small className="p-block">
                                      {t(r.filename)}
                                      {t('· 仅目录')}
                                    </small>
                                  </>,
                                  roleNames[r.owner] + ' / ' + r.region,
                                  <>
                                    {t(r.category)}
                                    <small className="p-block">
                                      {t(r.storage)}
                                      {t('（待接入）')}
                                    </small>
                                  </>,
                                  <>
                                    {t(r.visibility)}
                                    <small className="p-block">
                                      {t(
                                        r.visibility === '公用知识库'
                                          ? (r.grants || [])
                                              .map((k: string) => roleNames[k])
                                              .join('、') || '未授权其他单位'
                                          : '仅本演示账户',
                                      )}
                                    </small>
                                  </>,
                                  r.owner === role ? (
                                    <div className="p-actions">
                                      <button
                                        className="p-link"
                                        onClick={() => open('knowledge', r)}
                                      >
                                        {t('维护 / 授权')}
                                      </button>
                                      <button
                                        className="p-link p-danger"
                                        onClick={() => open('delete', r)}
                                      >
                                        {t('移除目录')}
                                      </button>
                                    </div>
                                  ) : (
                                    <span>{t('授权只读目录')}</span>
                                  ),
                                ])}
                              />
                            ) : (
                              <Empty>
                                {t(
                                  '添加资料目录，划分公用或私人知识库；公用资料可勾选授权单位。',
                                )}
                              </Empty>
                            ),
                          )}
                          <div className="p-note">
                            {t(
                              '本机演示只保留资料名称和目录信息。真实文件存储、检索调用、公用 API 授权将在国内服务端实现。',
                            )}
                          </div>
                        </>,
                        addButton('添加知识资料', 'knowledge'),
                      ),
                    )}
                    {t(
                      panel(
                        '外部知识库连接窗口',
                        <>
                          <div className="p-two">
                            {t(
                              ['IMA', '百度网盘'].map((provider) => (
                                <article className="p-record" key={provider}>
                                  <FolderOpen size={27} />
                                  <h3>
                                    {t(provider)}
                                    {t('知识库')}
                                  </h3>
                                  <p>
                                    {t(
                                      provider === 'IMA'
                                        ? '关联研发、运维与区域知识空间。'
                                        : '关联程序包、文档及项目共享资料。',
                                    )}
                                  </p>
                                  <div className="p-actions">
                                    <button
                                      className="p-button"
                                      onClick={() => {
                                        setConnector(provider);
                                        open('connector');
                                      }}
                                    >
                                      {t('配置连接窗口')}
                                    </button>
                                    <a
                                      className="p-link"
                                      href={
                                        provider === 'IMA'
                                          ? 'https://ima.qq.com/'
                                          : 'https://pan.baidu.com/'
                                      }
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      {t('打开官方登录 ↗')}
                                    </a>
                                  </div>
                                </article>
                              )),
                            )}
                          </div>
                          {t(
                            visible
                              .filter((r) => r.kind === 'connector')
                              .map((r) => (
                                <div className="p-external-row" key={r.id}>
                                  <div>
                                    <strong>
                                      {t(r.provider)} ·{' '}
                                      {t(r.account || '未填写账户名称')}
                                    </strong>
                                    <small className="p-block">
                                      {t(r.visibility)} / {t(r.region)}
                                      {t('· 待接入')}
                                    </small>
                                  </div>
                                  <a
                                    className="p-link"
                                    href={r.url}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {t('打开知识库 ↗')}
                                  </a>
                                  {t(
                                    r.owner === role && (
                                      <button
                                        className="p-link"
                                        onClick={() => {
                                          setConnector(r.provider);
                                          open('connector', r);
                                        }}
                                      >
                                        {t('编辑配置')}
                                      </button>
                                    ),
                                  )}
                                </div>
                              )),
                          )}
                        </>,
                      ),
                    )}
                  </>
                ),
              )}
              {t(
                tab === 'notifications' &&
                  panel(
                    '通知分发与协作反馈',
                    notices.length ? (
                      <div className="p-record-grid">
                        {t(
                          notices.map((r) => (
                            <article className="p-record" key={r.id}>
                              <p className="p-eyebrow">
                                {t(roleNames[r.owner])} · {t(date(r.createdAt))}
                              </p>
                              <h3>{t(r.title)}</h3>
                              <p className="p-pre">{t(r.details)}</p>
                              <small>
                                {t('接收单位：')}
                                {t(
                                  r.recipients
                                    .map((k: string) => roleNames[k])
                                    .join('、'),
                                )}
                              </small>
                              <small className="p-block">
                                {t('已确认：')}
                                {t(
                                  (r.readBy || [])
                                    .map((k: string) => roleNames[k])
                                    .join('、') || '暂无',
                                )}
                              </small>
                              <div className="p-actions">
                                {t(
                                  r.recipients.includes(role) &&
                                    !(r.readBy || []).includes(role) && (
                                      <button
                                        className="p-button secondary"
                                        onClick={() =>
                                          replace({
                                            ...r,
                                            readBy: [...(r.readBy || []), role],
                                          })
                                        }
                                      >
                                        {t('确认收到')}
                                      </button>
                                    ),
                                )}
                                {t(
                                  r.recipients.includes(role) && (
                                    <button
                                      className="p-link"
                                      onClick={() => open('feedback', r)}
                                    >
                                      {t('登记配合反馈')}
                                    </button>
                                  ),
                                )}
                              </div>
                              {t(
                                (r.feedback || []).map((f: any, i: number) => (
                                  <p key={i} className="p-note">
                                    {t(roleNames[f.role])}：{t(f.note)}
                                  </p>
                                )),
                              )}
                            </article>
                          )),
                        )}
                      </div>
                    ) : (
                      <Empty>
                        {t('海投、环球发布的通知将在接收单位工作台显示。')}
                      </Empty>
                    ),
                    ['haitou', 'global'].includes(role)
                      ? addButton('分发通知', 'notification')
                      : undefined,
                  ),
              )}
              {t(
                tab === 'settings' && (
                  <>
                    {t(
                      panel(
                        '服务器选项与国内部署',
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const v = formValues(e);
                            if (v.endpoint) {
                              try {
                                const u = new URL(v.endpoint);
                                if (
                                  u.protocol !== 'https:' ||
                                  u.username ||
                                  u.password
                                )
                                  throw Error();
                              } catch {
                                setMsg('请输入不含账号密码的 HTTPS 服务地址');
                                return;
                              }
                            }
                            if (
                              commit({
                                ...data,
                                connections: {
                                  ...data.connections,
                                  [server]: v.endpoint,
                                },
                              })
                            )
                              setMsg('已保存本机连接配置，未尝试连接服务器。');
                          }}
                        >
                          <Choice
                            label={t('服务器')}
                            options={servers}
                            value={server}
                            onChange={setServer}
                          />
                          <Field
                            key={server}
                            name="endpoint"
                            label={t('国内服务地址（后续配置）')}
                            type="url"
                            initial={data.connections[server] || ''}
                            required={false}
                          />
                          <p>
                            {t(
                              '数据路径：境外服务器 → 国内监控中心 → 集团华为算力；知识库目标：国内 OBS 或服务器硬盘。',
                            )}
                          </p>
                          <div className="p-actions">
                            <button className="p-button">
                              {t('保存连接配置')}
                            </button>
                            <span className="p-tag">{t('通讯待接入')}</span>
                          </div>
                          <p className="p-caption">
                            {t(
                              '现有页面仍由原网站托管；此配置不会改变托管地区，也不会使数据自动进入国内服务器。',
                            )}
                          </p>
                        </form>,
                      ),
                    )}
                    {t(
                      panel(
                        '修改本单位演示密码',
                        <form
                          onSubmit={async (e) => {
                            e.preventDefault();
                            const v = formValues(e);
                            if (
                              (await digest(v.old)) !==
                              (data.passwords[role] || (await digest('CHDOI')))
                            ) {
                              setMsg('原密码不正确');
                              return;
                            }
                            if (v.new !== v.confirm) {
                              setMsg('两次新密码不一致');
                              return;
                            }
                            if (v.new.length < 6) {
                              setMsg('新密码至少 6 位');
                              return;
                            }
                            const h = await digest(v.new);
                            if (
                              commit({
                                ...data,
                                passwords: { ...data.passwords, [role]: h },
                              })
                            ) {
                              setMsg(
                                '本单位演示密码已修改，同单位知识库入口同步使用新密码。',
                              );
                            }
                          }}
                        >
                          <div className="p-form-grid">
                            <Field
                              name="old"
                              type="password"
                              label={t('原密码')}
                            />
                            <Field
                              name="new"
                              type="password"
                              label={t('新密码（至少 6 位）')}
                            />
                            <Field
                              name="confirm"
                              type="password"
                              label={t('确认新密码')}
                            />
                          </div>
                          <button className="p-button">{t('修改密码')}</button>
                          <p className="p-caption">
                            {t(
                              '这不是正式账户系统；清除浏览器数据会重置本机演示密码。',
                            )}
                          </p>
                        </form>,
                      ),
                    )}
                  </>
                ),
              )}
            </main>
          </div>
        ),
      )}
      <Dialog
        open={!!modal}
        onOpenChange={(v) => {
          if (!v) setModal('');
        }}
      >
        <DialogContent className="p-modal sm:max-w-3xl">
          <div className="p-modal-locale">
            <LocaleSwitch compact />
          </div>
          <DialogTitle>
            {t(
              (
                {
                  project: '建设项目简介',
                  retrofit: '技改项目',
                  workflow: '科研与程序需求窗口',
                  trade: '电力交易方案',
                  report: '生产运营月报',
                  knowledge: '知识库资料维护',
                  notification: '分发单位通知',
                  milestone: '建设网络里程碑',
                  detail: '流程详情与版本记录',
                  action: '办理流程',
                  connector: connector + ' 连接配置',
                  delete: '移除本机目录',
                  feedback: '协作反馈',
                } as Record<string, string>
              )[modal] || '单位工作台',
            )}
          </DialogTitle>
          <DialogDescription>
            {t(
              '界面演示：仅保存本机目录和表单，不上传真实文件、不发出外部指令。',
            )}
          </DialogDescription>
          {t(
            modal === 'detail' && selected ? (
              <>
                <div className="p-detail">
                  <span className="p-tag">{t(selected.status)}</span>
                  <h2>{t(selected.title)}</h2>
                  <p className="p-pre">{t(selected.details)}</p>
                  <dl>
                    <dt>{t('需求单位')}</dt>
                    <dd>
                      {t(selected.organization || roleNames[selected.owner])}
                    </dd>
                    <dt>{t('研究方向 / 市场')}</dt>
                    <dd>{t(selected.subject || selected.market)}</dd>
                    <dt>{t('研发中心')}</dt>
                    <dd>{t(selected.center || '—')}</dd>
                    <dt>{t('知识底座')}</dt>
                    <dd>{t(selected.knowledge || '—')}</dd>
                    <dt>{t('运行环境 / 目标')}</dt>
                    <dd>{t(selected.environment || selected.region || '—')}</dd>
                    <dt>{t('最新程序')}</dt>
                    <dd>
                      {t(selected.version || '未提交')} ·{t(' ')}
                      {t(selected.filename || '无文件目录')}
                    </dd>
                    {t(
                      selected.kind === 'trade' && (
                        <>
                          <dt>{t('计划交易')}</dt>
                          <dd>
                            {t(selected.volume)}
                            {t('MWh ·')}
                            {t(selected.price)}
                            {t(' ')}
                            {t(selected.currency)}
                            {t('/MWh')}
                          </dd>
                        </>
                      ),
                    )}
                  </dl>
                  <div className="p-actions">
                    {t(
                      allowedActions(selected, role).map((a) => (
                        <button
                          className="p-button"
                          key={a.next}
                          onClick={() => {
                            setNext(a.next);
                            setModal('action');
                          }}
                        >
                          {t(a.label)}
                        </button>
                      )),
                    )}
                  </div>
                  {t(
                    !allowedActions(selected, role).length && (
                      <p className="p-note">
                        {t(
                          selected.status === '已闭环'
                            ? '流程已归档。'
                            : '当前步骤由对应职责单位办理，可返回主页面切换单位演示。',
                        )}
                      </p>
                    ),
                  )}
                  <h3>{t('流转与版本历史')}</h3>
                  {t(
                    (selected.history || []).map((h: any, i: number) => (
                      <div className="p-history" key={i}>
                        <strong>
                          {t(h.role)} · {t(h.action)}
                        </strong>
                        <small>{t(date(h.time))}</small>
                        <p className="p-pre">{t(h.note)}</p>
                        {t(
                          h.version && (
                            <p>
                              {t(h.version)} · {t(h.filename)}
                            </p>
                          ),
                        )}
                      </div>
                    )),
                  )}
                </div>
              </>
            ) : modal === 'delete' && selected ? (
              <>
                <p>
                  {t('移除“')}
                  {t(selected.title)}
                  {t('”的本机演示目录？此操作不涉及任何实际文件。')}
                </p>
                <div className="p-actions">
                  <button
                    className="p-button secondary"
                    onClick={() => setModal('')}
                  >
                    {t('保留')}
                  </button>
                  <button
                    className="p-button"
                    onClick={() => {
                      if (
                        commit({
                          ...data,
                          records: data.records.filter(
                            (r) => r.id !== selected.id,
                          ),
                        })
                      ) {
                        setModal('');
                        setMsg('本机目录已移除。');
                      }
                    }}
                  >
                    {t('确认移除')}
                  </button>
                </div>
              </>
            ) : modal === 'feedback' && selected ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const v = formValues(e);
                  replace({
                    ...selected,
                    feedback: [
                      ...(selected.feedback || []),
                      { role, note: v.note, time: new Date().toISOString() },
                    ],
                  });
                }}
              >
                <Area name="note" label={t('配合进展 / 反馈意见')} />
                <button className="p-button">{t('保存反馈')}</button>
              </form>
            ) : (
              <form
                onSubmit={submit}
                className="p-modal-form"
                key={modal + '-' + (selected?.id || 'new')}
              >
                <div className="p-form-grid">
                  {t(
                    (modal === 'project' || modal === 'retrofit') && (
                      <>
                        <Field
                          name="title"
                          label={t('项目名称')}
                          initial={selected?.title}
                        />
                        <Field
                          name="organization"
                          label={t('项目公司 / 电厂')}
                          initial={selected?.organization}
                        />
                        <Field
                          name="region"
                          label={t('境外国家 / 区域')}
                          initial={selected?.region}
                        />
                        <Field
                          name="investment"
                          label={t('投资 / 预算金额')}
                          type="number"
                          min={0}
                          step="0.01"
                          initial={selected?.investment}
                        />
                        <Choice
                          name="currency"
                          label={t('币种')}
                          options={['CNY', 'EUR', 'USD', 'RON']}
                          initial={selected?.currency}
                        />
                        <Choice
                          name="status"
                          label={t('项目状态')}
                          options={[
                            '筹备中',
                            '建设中',
                            '调试中',
                            '已投产',
                            '已完成',
                          ]}
                          initial={selected?.status}
                        />
                        <Field
                          name="start"
                          label={t('开始日期')}
                          type="date"
                          initial={selected?.start}
                        />
                        <Field
                          name="end"
                          label={t('计划完成日期')}
                          type="date"
                          initial={selected?.end}
                        />
                        <Area
                          name="description"
                          label={t(
                            modal === 'project'
                              ? '建设简介 / 规模 / 目标'
                              : '技改目标 / 方案 / 预期效果',
                          )}
                          initial={selected?.description}
                        />
                      </>
                    ),
                  )}
                  {t(
                    modal === 'workflow' && (
                      <>
                        <Field
                          name="title"
                          label={t('科研项目 / 程序需求名称')}
                        />
                        <Field
                          name="organization"
                          label={t('需求单位 / 境外公司')}
                          initial={roleNames[role]}
                        />
                        <Field name="region" label={t('国家 / 境外区域')} />
                        <Choice
                          name="subject"
                          label={t('研究方向')}
                          options={subjects}
                        />
                        <Choice
                          name="center"
                          label={t('承接研发中心')}
                          options={[
                            '华电环球外资研发中心',
                            '产学研（北工大）中心',
                          ]}
                        />
                        <Choice
                          name="environment"
                          label={t('目标运行环境')}
                          options={[
                            '华为昇腾算力',
                            '国内监控中心服务器',
                            '境外 Linux 服务器',
                            '境外 Windows 服务器',
                          ]}
                        />
                        <Area
                          name="knowledge"
                          label={t('底座知识库 / 区域规则 / 数据字段')}
                        />
                        <Area
                          name="details"
                          label={t(
                            '程序要求：功能、输入输出、版本修改要求、验收指标',
                          )}
                        />
                      </>
                    ),
                  )}
                  {t(
                    modal === 'trade' && (
                      <>
                        <Field name="title" label={t('交易方案名称')} />
                        <Field
                          name="organization"
                          label={t('交易主体')}
                          initial={roleNames[role]}
                        />
                        <Field name="region" label={t('国家 / 区域')} />
                        <Field name="market" label={t('市场 / 交易平台')} />
                        <Field
                          name="volume"
                          label={t('计划电量（MWh）')}
                          type="number"
                          min={0}
                          step="0.001"
                        />
                        <Field
                          name="price"
                          label={t('计划单价（每 MWh）')}
                          type="number"
                          step="0.01"
                        />
                        <Choice
                          name="currency"
                          label={t('币种')}
                          options={['CNY', 'EUR', 'USD', 'RON']}
                        />
                        <Field
                          name="delivery"
                          label={t('交割日期')}
                          type="date"
                        />
                        <Area
                          name="details"
                          label={t('交易策略、约束、风险校核及审批说明')}
                        />
                      </>
                    ),
                  )}
                  {t(
                    modal === 'report' && (
                      <>
                        <Field
                          name="plant"
                          label={t('电厂名称（同电厂同月唯一）')}
                          initial={selected?.plant}
                        />
                        <Choice
                          name="energyType"
                          label={t('能源类型')}
                          options={['煤电', '风电', '光伏', '水电']}
                          initial={
                            selected?.energyType ||
                            (energy === '全部' ? '光伏' : energy)
                          }
                        />
                        <Field
                          name="month"
                          label={t('报表月份')}
                          type="month"
                          initial={
                            selected?.month ||
                            new Date().toISOString().slice(0, 7)
                          }
                        />
                        <Field
                          name="capacity"
                          label={t('装机容量（MW）')}
                          type="number"
                          min={0.001}
                          step="0.001"
                          initial={selected?.capacity}
                        />
                        <Field
                          name="energy"
                          label={t('发电量（MWh）')}
                          type="number"
                          min={0}
                          step="0.001"
                          initial={selected?.energy}
                        />
                        <Field
                          name="availableHours"
                          label={t('等效设备可用小时（当月 h）')}
                          type="number"
                          min={0}
                          step="0.01"
                          initial={selected?.availableHours}
                        />
                        <Field
                          name="amount"
                          label={t('总电费 / 结算金额')}
                          type="number"
                          min={0}
                          step="0.01"
                          initial={selected?.amount}
                        />
                        <Choice
                          name="currency"
                          label={t('结算币种')}
                          options={['CNY', 'EUR', 'USD', 'RON']}
                          initial={selected?.currency}
                        />
                        <Area
                          name="remarks"
                          label={t('生产运营说明 / 异常事件')}
                          required={false}
                          initial={selected?.remarks}
                        />
                        <p className="p-caption p-wide">
                          {t(
                            '设备可用率＝可用小时÷当月日历小时；利用小时＝发电量÷装机容量。单位电价由总电费和发电量计算。',
                          )}
                        </p>
                      </>
                    ),
                  )}
                  {t(
                    modal === 'knowledge' && (
                      <>
                        <Field
                          name="title"
                          label={t('资料标题')}
                          initial={selected?.title}
                        />
                        <Field
                          name="region"
                          label={t('适用国家 / 区域')}
                          initial={selected?.region || '通用'}
                        />
                        <Choice
                          name="category"
                          label={t('知识分类')}
                          options={[
                            '运行规程',
                            '设备手册',
                            '区域电力市场规则',
                            '科研成果',
                            '程序使用文档',
                            '建设资料',
                            '技改资料',
                            '其他',
                          ]}
                          initial={selected?.category}
                        />
                        <Choice
                          name="visibility"
                          label={t('可见范围')}
                          options={['私人知识库', '公用知识库']}
                          initial={selected?.visibility}
                        />
                        <Choice
                          name="storage"
                          label={t('未来存储位置')}
                          options={['国内服务器硬盘', '国内 OBS 对象存储']}
                          initial={selected?.storage}
                        />
                        {t(
                          !selected && (
                            <FileField label={t('资料文件（只登记文件名）')} />
                          ),
                        )}
                        <Area
                          name="description"
                          label={t('资料摘要 / 适用场景')}
                          initial={selected?.description}
                        />
                        <PermissionChecks
                          name="grants"
                          label={t(
                            '公用知识库：授权其他单位查看（私人资料不生效）',
                          )}
                          initial={selected?.grants}
                        />
                      </>
                    ),
                  )}
                  {t(
                    modal === 'notification' && (
                      <>
                        <Field name="title" label={t('通知标题')} />
                        <Field
                          name="deadline"
                          label={t('配合截止日期')}
                          type="date"
                        />
                        <Area name="details" label={t('通知内容 / 配合要求')} />
                        <PermissionChecks
                          name="recipients"
                          label={t('分发给以下单位')}
                        />
                      </>
                    ),
                  )}
                  {t(
                    modal === 'milestone' && (
                      <>
                        <Choice
                          name="projectId"
                          label={t('所属建设项目')}
                          options={projects
                            .filter(
                              (r) => r.id === (projectId || projects[0]?.id),
                            )
                            .map((r) => ({ value: r.id, label: r.title }))}
                          initial={projectId || projects[0]?.id}
                        />
                        <Field name="title" label={t('里程碑 / 节点名称')} />
                        <Field
                          name="responsible"
                          label={t('负责人 / 负责单位')}
                        />
                        <Choice
                          name="status"
                          label={t('状态')}
                          options={['未开始', '进行中', '已完成', '延期']}
                        />
                        <Field name="start" label={t('开始日期')} type="date" />
                        <Field name="end" label={t('完成日期')} type="date" />
                        <Choice
                          name="dependsOn"
                          label={t('前置依赖')}
                          options={[
                            { value: '', label: '无（起始节点）' },
                            ...visible
                              .filter(
                                (r) =>
                                  r.kind === 'milestone' &&
                                  r.projectId ===
                                    (projectId || projects[0]?.id),
                              )
                              .map((r) => ({ value: r.id, label: r.title })),
                          ]}
                        />
                      </>
                    ),
                  )}
                  {t(
                    modal === 'action' && (
                      <>
                        <div className="p-note p-wide">
                          {t('办理后状态：')}
                          {t(next)}
                        </div>
                        {t(
                          next === '待海投审批' && (
                            <>
                              <Field
                                name="version"
                                label={t('新程序版本号')}
                                initial={selected?.version || 'v1.0.0'}
                              />
                              <FileField />
                            </>
                          ),
                        )}
                        <Area
                          name="note"
                          label={t(
                            next === '待海投审批'
                              ? '版本变更说明 / 验证结果'
                              : next === '待单位验收'
                                ? '执行环境 / 部署结果 / 回执'
                                : next === '已闭环'
                                  ? '验收或复核结论'
                                  : next === '交易待复核'
                                    ? '执行成交情况 / 回执 / 结算说明'
                                    : '处理意见 / 修改要求',
                          )}
                        />
                      </>
                    ),
                  )}
                  {t(
                    modal === 'connector' && (
                      <>
                        <Field
                          name="url"
                          label={t('官方知识库 / 网盘链接（HTTPS）')}
                          type="url"
                          initial={
                            selected?.url ||
                            (connector === 'IMA'
                              ? 'https://ima.qq.com/'
                              : 'https://pan.baidu.com/')
                          }
                        />
                        <Field
                          name="account"
                          label={t('账户名称（使用演示名称）')}
                          initial={selected?.account}
                          required={false}
                        />
                        <label className="p-field">
                          <span>{t('第三方密码')}</span>
                          <input
                            type="password"
                            disabled
                            placeholder={t('请在官方登录窗口填写')}
                          />
                          <small>
                            {t('本站不接收、不保存 IMA 或百度网盘密码。')}
                          </small>
                        </label>
                        <Choice
                          name="visibility"
                          label={t('知识空间')}
                          options={['公用知识库', '私人知识库']}
                          initial={selected?.visibility}
                        />
                        <Field
                          name="region"
                          label={t('适用区域')}
                          initial={selected?.region || '通用'}
                        />
                        <div className="p-note p-wide">
                          {t(
                            '当前保存连接目录；使用“打开官方登录”在提供方页面完成用户名和密码登录。API 授权、同步和国内存储后续接入。',
                          )}
                        </div>
                      </>
                    ),
                  )}
                </div>
                <div className="p-actions">
                  <button type="submit" className="p-button">
                    <ShieldCheck size={16} />
                    {t('保存演示记录')}
                  </button>
                  <button
                    type="button"
                    className="p-button secondary"
                    onClick={() => setModal('')}
                  >
                    {t('取消')}
                  </button>
                </div>
              </form>
            ),
          )}
          {t(
            msg && (
              <p className="p-message" role="alert">
                {t(msg)}
              </p>
            ),
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
