'use client';
/* localized-jsx */
import { useLocale } from '@/components/locale-provider';

import {
  ArrowUpRight,
  Building2,
  Factory,
  GraduationCap,
  Globe2,
  Library,
  Network,
  ServerCog,
  CircuitBoard,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import './portal.css';
import Metrics from './portal-metrics';
import LocaleSwitch from './locale-switch';
import SiteStatsPanel from './site-stats';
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
  const { t } = useLocale();

  return (
    <div className="portal">
      <header className="p-header">
        <a href="/" className="p-brand">
          <span className="p-logo">
            <Zap size={24} />
          </span>
          <span>
            {t('华电国际业务协同平台')}
            <small>{t('CHDOI · GLOBAL ENERGY COLLABORATION')}</small>
          </span>
        </a>
        <nav>
          <LocaleSwitch />
          <a href="#platforms">{t('业务平台')}</a>
          <a href="#knowledge">{t('总知识库')}</a>
          <a href="/patents">
            {t('专利与智能应用')}
            <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>
      <main className="p-main">
        <div className="p-heading">
          <div>
            <p className="p-eyebrow">{t('华电海投 · 集团统筹')}</p>
            <h1>{t('国际能源业务总览')}</h1>
            <p>{t('建设、生产、研发、交易，在同一工作台协同。')}</p>
          </div>
          <span className="p-status">{t('界面演示 · 实际通讯待国内部署')}</span>
        </div>
        <div id="overview-metrics">
          <SiteStatsPanel page="home" />
          <Metrics />
        </div>
        <section className="p-energy">
          {t(
            ['煤电', '风电', '光伏', '水电'].map((x, i) => (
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
                  <strong>{t(x)}</strong>
                  <small>{t('发电量 · 设备利用 · 电价')}</small>
                </div>
                <ArrowUpRight size={18} />
              </a>
            )),
          )}
        </section>
        <section id="platforms">
          <div className="p-section-title">
            <h2>{t('各单位工作入口')}</h2>
            <span>{t('按单位登录 · 按职责办理')}</span>
          </div>
          <div className="p-units">
            {t(
              units.map((u) => (
                <a
                  className="p-unit"
                  key={u.id}
                  href={'/workspace?unit=' + u.id}
                >
                  <u.icon size={27} />
                  <ArrowUpRight className="p-go" size={19} />
                  <h3>{t(u.title)}</h3>
                  <p>{t(u.subtitle)}</p>
                  <span>{t('进入工作台 →')}</span>
                </a>
              )),
            )}
          </div>
        </section>
        <section className="p-two">
          <article className="p-panel">
            <p className="p-eyebrow">{t('华电环球')}</p>
            <h2>{t('国内监控中心')}</h2>
            <p>{t('境外服务器 → 国内监控中心 → 集团华为算力')}</p>
            <div className="p-topology">
              <span>{t('境外项目 / 电厂')}</span>
              <b>→</b>
              <span>{t('国内监控中心')}</span>
              <b>→</b>
              <span>{t('华为算力')}</span>
            </div>
            <a className="p-button" href="/workspace?unit=global">
              {t('进入监控与运维')}
            </a>
          </article>
          <article className="p-panel p-dark">
            <p className="p-eyebrow">{t('华电海投 × 华电环球')}</p>
            <h2>{t('电力交易平台')}</h2>
            <p>{t('方案申报、海投审批、环球执行、结果回传。')}</p>
            <div className="p-actions">
              <a className="p-button" href="/workspace?unit=haitou&tab=trading">
                {t('海投 · 交易审批')}
              </a>
              <a className="p-button" href="/workspace?unit=global&tab=trading">
                {t('环球 · 交易执行')}
              </a>
            </div>
            <small>{t('演示流程不向交易市场发送指令。')}</small>
          </article>
        </section>
        <section id="knowledge" className="p-panel">
          <div className="p-section-title">
            <div>
              <p className="p-eyebrow">{t('KNOWLEDGE HUB')}</p>
              <h2>{t('总知识库')}</h2>
            </div>
            <Library size={28} />
          </div>
          <p>{t('各单位独立维护，公用资料按授权共享，私人资料仅本人可见。')}</p>
          <div className="p-knowledge">
            {t(
              units.map((u) => (
                <a
                  key={u.id}
                  href={'/workspace?unit=' + u.id + '&tab=knowledge'}
                >
                  <u.icon size={21} />
                  <span>
                    {t(u.title)}
                    {t('知识库')}
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              )),
            )}
          </div>
          <div className="p-note">
            {t(
              '优先建设华电环球知识库：文件目录 · IMA 知识库 · 百度网盘。当前仅演示配置及资料目录，不上传真实文件或第三方密码。',
            )}
          </div>
        </section>
        <section className="p-panel p-legacy">
          <div className="p-section-title">
            <div>
              <p className="p-eyebrow">{t('LEGACY PATENT & AGENT LIBRARY')}</p>
              <h2>{t('发明专利与智能体能力库')}</h2>
            </div>
            <a className="p-button" href="/patents">
              {t('进入原专利页面')}
              <ArrowUpRight size={15} />
            </a>
          </div>
          <p>
            {t(
              '两天前版本的专利查询、L1-L4 能力映射、场景智能体和昇腾 910B 程序入口已合并保留，并与今天的研发流程连接。',
            )}
          </p>
          <div className="p-legacy-grid">
            {t(
              [
                ['22 份', '专利 / PCT 文件'],
                ['5 组', 'L1-L4 能力映射'],
                ['6 个', '场景智能体模块'],
                ['910B', '华为昇腾程序包'],
              ].map(([n, l]) => (
                <div key={l}>
                  <strong>{t(n)}</strong>
                  <span>{t(l)}</span>
                </div>
              )),
            )}
          </div>
          <div className="p-legacy-tags">
            {t(
              [
                '专利挖掘',
                '新能源预测',
                '调度控制',
                '煤电参数',
                '电力交易',
                '故障诊断',
              ].map((x) => (
                <a key={x} href="/patents">
                  {t(x)} →
                </a>
              )),
            )}
          </div>
        </section>
        <section className="p-panel">
          <h2>{t('科研与程序交付闭环')}</h2>
          <div className="p-flow">
            {t(
              [
                '境外单位提出需求',
                '研发中心上传版本',
                '华电海投审批',
                '华电环球执行',
                '境外单位验收归档',
              ].map((x, i) => (
                <div key={x}>
                  <span>0{t(i + 1)}</span>
                  <strong>{t(x)}</strong>
                </div>
              )),
            )}
          </div>
        </section>
        <section className="p-panel p-aii">
          <div className="p-section-title">
            <div>
              <p className="p-eyebrow">
                {t('AII + POWER · AI INDUSTRIAL INTELLIGENCE')}
              </p>
              <h2>{t('AII+电力模块')}</h2>
            </div>
            <span className="p-status">{t('算力调用 · 待国内部署')}</span>
          </div>
          <p>
            {t(
              '把境外现场数据、当地政策和电力场景输入统一送入适配、封装与调试窗口，形成可审计的基座模型部署文件和智能体安装包。',
            )}
          </p>
          <div className="p-aii-grid">
            <a href="/workspace?unit=construction&tab=workflow">
              <b>01</b>
              <Zap size={23} />
              <h3>{t('数据及环境采集')}</h3>
              <p>
                {t(
                  '境外各单位提供现场设备、气象、网络、政策和运行数据，登记采集范围、时间、质量与脱敏状态。',
                )}
              </p>
              <span>{t('进入采集需求窗口 →')}</span>
            </a>
            <a href="/workspace?unit=research&tab=workflow">
              <b>02</b>
              <ServerCog size={23} />
              <h3>{t('算力适配')}</h3>
              <p>
                {t(
                  '按场景数据、当地政策和现场情况选择华为算力环境，制作 Docker、下发基座模型部署文件及安装智能体。',
                )}
              </p>
              <span>{t('进入算力适配窗口 →')}</span>
            </a>
            <a href="/workspace?unit=global&tab=workflow">
              <b>03</b>
              <CircuitBoard size={23} />
              <h3>{t('应用程序调试')}</h3>
              <p>
                {t(
                  '华电环球、北京工业大学、华为、谛声与玖天按分工负责交易、核心程序研发和现场应用调试。',
                )}
              </p>
              <span>{t('进入调试与运维窗口 →')}</span>
            </a>
          </div>
          <div className="p-aii-lanes">
            <span>{t('境外数据 / 环境')}</span>
            <i>→</i>
            <span>{t('910B / 950 适配')}</span>
            <i>→</i>
            <span>{t('Docker + 基座模型')}</span>
            <i>→</i>
            <span>{t('训练')}</span>
            <i>→</i>
            <span>{t('推理 / 现场应用')}</span>
          </div>
          <div className="p-aii-roles">
            <strong>{t('分工窗口')}</strong>
            <span>{t('华电环球：现场部署与运维')}</span>
            <span>{t('北工大：核心算法与产学研研发')}</span>
            <span>{t('华为：910B / 950 算力环境与工具链')}</span>
            <span>{t('谛声与玖天：现场调试与应用集成')}</span>
            <span>{t('华电海投：版本、数据与下发审批')}</span>
          </div>
        </section>
        <footer className="p-footer">
          <span>{t('CHDOI · 华电国际业务协同平台')}</span>
          <a href="/patents">{t('原专利库与智能体应用 →')}</a>
          <span>{t('初始用户名 / 密码：CHDOI')}</span>
        </footer>
      </main>
    </div>
  );
}
