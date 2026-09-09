'use client';
/* localized-jsx */
import { useLocale } from '@/components/locale-provider';

import { useEffect, useState } from 'react';
import { aggregate, readDemo, type RecordData } from '@/lib/portal-demo';
import { Choice } from './portal-controls';
export default function Metrics({ energyType }: { energyType?: string }) {
  const { t, intlLocale } = useLocale();

  const [reports, setReports] = useState<RecordData[]>([]),
    [month, setMonth] = useState(''),
    [currency, setCurrency] = useState('CNY');
  useEffect(() => {
    const update = () => {
      const list = readDemo().records.filter((r) => r.kind === 'report');
      setReports(list);
      setMonth(
        (v) =>
          v ||
          list
            .map((r) => r.month)
            .sort()
            .at(-1) ||
          new Date().toISOString().slice(0, 7),
      );
    };
    update();
    window.addEventListener('chdoi-change', update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('chdoi-change', update);
      window.removeEventListener('storage', update);
    };
  }, []);
  const filtered = reports.filter(
    (r) =>
      r.month === month &&
      r.currency === currency &&
      (!energyType || r.energyType === energyType),
  );
  const a = aggregate(filtered);
  const fmt = (n: number, d = 2) =>
    filtered.length
      ? n.toLocaleString(intlLocale, { maximumFractionDigits: d })
      : '—';
  return (
    <>
      <div className="p-metric-filter">
        <label className="p-field">
          <span>{t('报表月份')}</span>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </label>
        <Choice
          label={t('结算币种')}
          value={currency}
          onChange={setCurrency}
          options={['CNY', 'EUR', 'USD', 'RON']}
        />
        <span>
          {t('本机演示数据 ·')}
          {t(filtered.length)}
          {t('份报表')}
        </span>
      </div>
      <section className="p-metrics">
        {t(
          [
            ['发电量 / MWh', fmt(a.energy)],
            ['设备可用率 / %', fmt(a.utilization)],
            ['等效利用小时 / h', fmt(a.hours)],
            ['单位电价 / ' + currency + '/kWh', fmt(a.price, 4)],
            ['总电费 / ' + currency, fmt(a.amount)],
          ].map(([label, value]) => (
            <article key={label}>
              <span>{t(label)}</span>
              <strong>{t(value)}</strong>
              <small>
                {t(filtered.length ? '按当月报送汇总' : '等待电厂报送')}
              </small>
            </article>
          )),
        )}
      </section>
      <p className="p-caption">
        {t(
          '设备利用指标采用容量加权可用率；等效利用小时＝发电量÷装机容量；单位电价＝总电费÷发电量。仅合计同月、同币种报表，不进行汇率换算。',
        )}
      </p>
    </>
  );
}
