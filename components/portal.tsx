'use client';
import {
  ArrowUpRight,
  Building2,
  Factory,
  GraduationCap,
  Globe2,
  Library,
  Network,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import './portal.css';
import Metrics from './portal-metrics';
export const units = [
  {
    id: 'haitou',
    title: '华电海投',
    subtitle: '统筹管理 · 审批决策',
    icon: ShieldCheck,
  },
  {
    id: 'global',
    title: '华电环球',
    subtitle: '监控中心 · 运维执行',
    icon: Globe2,
  },
  {
    id: 'construction',
    title: '境外项目公司',
    subtitle: '建设平台',
    icon: Building2,
  },
  {
    id: 'production',
    title: '境外已建电厂',
    subtitle: '生产技术平台',
    icon: Factory,
  },
  {
    id: 'research',
    title: '大学与研发中心',
    subtitle: '研发平台',
    icon: GraduationCap,
  },
  {
    id: 'partner',
    title: '其他合作单位',
    subtitle: '协作配合 · 通知接收',
    icon: Network,
  },
];
export default function Portal() {
  return (
    <div className="portal">
      <header className="p-header">
        <a href="/" className="p-brand">
          <span className="p-logo">
            <Zap size={24} />
          </span>
          <span>
            华电国际业务协同平台
            <small>CHDOI · GLOBAL ENERGY COLLABORATION</small>
          </span>
        </a>
        <nav>
          <a href="#platforms">业务平台</a>
          <a href="#knowledge">总知识库</a>
          <a href="/patents">
            专利与智能应用 <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>
      <main className="p-main">
        <div className="p-heading">
          <div>
            <p className="p-eyebrow">华电海投 · 集团统筹</p>
            <h1>国际能源业务总览</h1>
            <p>建设、生产、研发、交易，在同一工作台协同。</p>
          </div>
          <span className="p-status">界面演示 · 实际通讯待国内部署</span>
        </div>
        <div id="overview-metrics">
          <Metrics />
        </div>
        <section className="p-energy">
          {['煤电', '风电', '光伏', '水电'].map((x, i) => (
            <a
              key={x}
              href={
                '/workspace?unit=production&energy=' + encodeURIComponent(x)
              }
            >
              <span className={'p-energy-icon e' + i}>
                <Zap size={20} />
              </span>
              <div>
                <strong>{x}</strong>
                <small>发电量 · 设备利用 · 电价</small>
              </div>
              <ArrowUpRight size={18} />
            </a>
          ))}
        </section>
        <section id="platforms">
          <div className="p-section-title">
            <h2>各单位工作入口</h2>
            <span>按单位登录 · 按职责办理</span>
          </div>
          <div className="p-units">
            {units.map((u) => (
              <a className="p-unit" key={u.id} href={'/workspace?unit=' + u.id}>
                <u.icon size={27} />
                <ArrowUpRight className="p-go" size={19} />
                <h3>{u.title}</h3>
                <p>{u.subtitle}</p>
                <span>进入工作台 →</span>
              </a>
            ))}
          </div>
        </section>
        <section className="p-two">
          <article className="p-panel">
            <p className="p-eyebrow">华电环球</p>
            <h2>国内监控中心</h2>
            <p>境外服务器 → 国内监控中心 → 集团华为算力</p>
            <div className="p-topology">
              <span>境外项目 / 电厂</span>
              <b>→</b>
              <span>国内监控中心</span>
              <b>→</b>
              <span>华为算力</span>
            </div>
            <a className="p-button" href="/workspace?unit=global">
              进入监控与运维
            </a>
          </article>
          <article className="p-panel p-dark">
            <p className="p-eyebrow">华电海投 × 华电环球</p>
            <h2>电力交易平台</h2>
            <p>方案申报、海投审批、环球执行、结果回传。</p>
            <div className="p-actions">
              <a className="p-button" href="/workspace?unit=haitou&tab=trading">
                海投 · 交易审批
              </a>
              <a className="p-button" href="/workspace?unit=global&tab=trading">
                环球 · 交易执行
              </a>
            </div>
            <small>演示流程不向交易市场发送指令。</small>
          </article>
        </section>
        <section id="knowledge" className="p-panel">
          <div className="p-section-title">
            <div>
              <p className="p-eyebrow">KNOWLEDGE HUB</p>
              <h2>总知识库</h2>
            </div>
            <Library size={28} />
          </div>
          <p>各单位独立维护，公用资料按授权共享，私人资料仅本人可见。</p>
          <div className="p-knowledge">
            {units.map((u) => (
              <a key={u.id} href={'/workspace?unit=' + u.id + '&tab=knowledge'}>
                <u.icon size={21} />
                <span>{u.title}知识库</span>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
          <div className="p-note">
            优先建设华电环球知识库：文件目录 · IMA 知识库 ·
            百度网盘。当前仅演示配置及资料目录，不上传真实文件或第三方密码。
          </div>
        </section>
        <section className="p-panel">
          <h2>科研与程序交付闭环</h2>
          <div className="p-flow">
            {[
              '境外单位提出需求',
              '研发中心上传版本',
              '华电海投审批',
              '华电环球执行',
              '境外单位验收归档',
            ].map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                <strong>{x}</strong>
              </div>
            ))}
          </div>
        </section>
        <footer className="p-footer">
          <span>CHDOI · 华电国际业务协同平台</span>
          <a href="/patents">原专利库与智能体应用 →</a>
          <span>初始用户名 / 密码：CHDOI</span>
        </footer>
      </main>
    </div>
  );
}
