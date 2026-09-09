'use client';
/* localized-jsx */
import { useLocale } from '@/components/locale-provider';
import type { RecordData } from '@/lib/portal-demo';
export default function ProjectNetwork({ nodes }: { nodes: RecordData[] }) {
  const { t } = useLocale();

  if (!nodes.length) return null;
  const w = Math.max(720, nodes.length * 245);
  return (
    <div className="p-network-chart">
      <svg
        width={w}
        height="230"
        role="img"
        aria-label={t('建设网络图：箭头表示前置里程碑依赖')}
      >
        <defs>
          <marker
            id="network-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 Z" fill="#5a9476" />
          </marker>
        </defs>
        {t(
          nodes.map((n, i) => {
            const p = nodes.findIndex((x) => x.id === n.dependsOn);
            if (p < 0) return null;
            const y = 45 + (i % 3) * 13;
            return (
              <path
                key={'edge' + n.id}
                d={`M${p * 245 + 130},95 V${y} H${i * 245 + 130} V95`}
                fill="none"
                stroke="#5a9476"
                strokeWidth="2"
                markerEnd="url(#network-arrow)"
              />
            );
          }),
        )}
        {t(
          nodes.map((n, i) => (
            <g key={n.id} transform={`translate(${i * 245 + 25},95)`}>
              <title>
                {t(n.title)}
                {t('；前置：')}
                {t(nodes.find((x) => x.id === n.dependsOn)?.title || '无')}；
                {t(n.status)}
              </title>
              <rect
                width="210"
                height="95"
                rx="9"
                fill={n.status === '已完成' ? '#e1f0e4' : '#fff'}
                stroke="#8aaf98"
              />
              <text x="14" y="28" fill="#244b37" fontSize="14" fontWeight="600">
                {t(n.title.length > 13 ? n.title.slice(0, 13) + '…' : n.title)}
              </text>
              <text x="14" y="52" fill="#68826e" fontSize="12">
                {t(n.start)} → {t(n.end)}
              </text>
              <text x="14" y="76" fill="#126453" fontSize="12">
                {t(n.status)}
              </text>
            </g>
          )),
        )}
      </svg>
      <p className="p-caption">
        {t(
          '箭头表示前置节点依赖；下方可维护负责人和状态。节点较多时横向滚动查看。',
        )}
      </p>
    </div>
  );
}
