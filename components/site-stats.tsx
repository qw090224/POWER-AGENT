'use client';

import { Download, Eye, FileText, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

import { useLocale } from '@/components/locale-provider';
import {
  readSiteStats,
  recordPageVisit,
  type SiteStats,
} from '@/lib/site-stats';

type SiteStatsPanelProps = {
  page: 'home' | 'patents';
  variant?: 'portal' | 'patent';
};

const format = (value: number, locale: string) =>
  value.toLocaleString(locale, { maximumFractionDigits: 0 });

const initialStats: SiteStats = {
  visitors: 0,
  homeViews: 0,
  patentPageViews: 0,
  patentDownloads: {},
  totalPatentDownloads: 0,
};

export default function SiteStatsPanel({
  page,
  variant = 'portal',
}: SiteStatsPanelProps) {
  const { t, intlLocale } = useLocale();
  const [stats, setStats] = useState<SiteStats>(initialStats);

  useEffect(() => {
    setStats(recordPageVisit(page));

    const update = () => setStats(readSiteStats());
    window.addEventListener('power-patent-stats-change', update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('power-patent-stats-change', update);
      window.removeEventListener('storage', update);
    };
  }, [page]);

  const rows = [
    {
      label: t('访问人数'),
      value: format(stats.visitors, intlLocale),
      note: t('累计访客'),
      icon: Users,
    },
    {
      label: t(page === 'home' ? '首页流量' : '专利页流量'),
      value: format(
        page === 'home' ? stats.homeViews : stats.patentPageViews,
        intlLocale,
      ),
      note: t('页面访问次数'),
      icon: Eye,
    },
    {
      label: t('专利下载次数'),
      value: format(stats.totalPatentDownloads, intlLocale),
      note: t('PDF 原文下载'),
      icon: Download,
    },
    {
      label: t('专利文件'),
      value: '22',
      note: t('已上架材料'),
      icon: FileText,
    },
  ];

  if (variant === 'patent') {
    return (
      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 lg:px-10">
        <div className="grid gap-3 md:grid-cols-4">
          {rows.map((row) => (
            <article
              className="rounded-lg border border-emerald-900/15 bg-white p-4 shadow-sm"
              key={row.label}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-500">
                  {row.label}
                </span>
                <row.icon className="size-4 text-emerald-700" />
              </div>
              <strong className="mt-2 block text-2xl font-semibold text-slate-950">
                {row.value}
              </strong>
              <small className="text-xs text-muted-foreground">
                {row.note}
              </small>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="p-metrics p-site-stats" aria-label={t('网站统计')}>
      {rows.map((row) => (
        <article key={row.label}>
          <span>
            <row.icon size={15} />
            {row.label}
          </span>
          <strong>{row.value}</strong>
          <small>{row.note}</small>
        </article>
      ))}
    </section>
  );
}
