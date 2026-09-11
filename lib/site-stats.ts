export type SiteStats = {
  visitors: number;
  homeViews: number;
  patentPageViews: number;
  patentDownloads: Record<string, number>;
  totalPatentDownloads: number;
};

const STORE_KEY = 'power-patent-site-stats';
const VISITOR_KEY = 'power-patent-visitor-id';

type StoredStats = {
  visitors?: number;
  homeViews?: number;
  patentPageViews?: number;
  patentDownloads?: Record<string, number>;
};

const emptyStats = (): SiteStats => ({
  visitors: 0,
  homeViews: 0,
  patentPageViews: 0,
  patentDownloads: {},
  totalPatentDownloads: 0,
});

const normalize = (stats?: StoredStats | null): SiteStats => {
  const patentDownloads = stats?.patentDownloads ?? {};
  const totalPatentDownloads = Object.values(patentDownloads).reduce(
    (sum, value) => sum + (Number.isFinite(value) ? value : 0),
    0,
  );

  return {
    visitors: Math.max(0, Number(stats?.visitors ?? 0)),
    homeViews: Math.max(0, Number(stats?.homeViews ?? 0)),
    patentPageViews: Math.max(0, Number(stats?.patentPageViews ?? 0)),
    patentDownloads,
    totalPatentDownloads,
  };
};

const readStoredStats = (): SiteStats => {
  if (typeof window === 'undefined') return emptyStats();

  try {
    return normalize(
      JSON.parse(window.localStorage.getItem(STORE_KEY) || '{}'),
    );
  } catch {
    return emptyStats();
  }
};

const writeStoredStats = (stats: SiteStats) => {
  window.localStorage.setItem(
    STORE_KEY,
    JSON.stringify({
      visitors: stats.visitors,
      homeViews: stats.homeViews,
      patentPageViews: stats.patentPageViews,
      patentDownloads: stats.patentDownloads,
    }),
  );
  window.dispatchEvent(new CustomEvent('power-patent-stats-change'));
};

export const readSiteStats = () => readStoredStats();

export const recordPageVisit = (page: 'home' | 'patents') => {
  if (typeof window === 'undefined') return emptyStats();

  const stats = readStoredStats();
  const existingVisitor = window.localStorage.getItem(VISITOR_KEY);
  if (!existingVisitor) {
    const visitorId =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(VISITOR_KEY, visitorId);
    stats.visitors += 1;
  }

  if (page === 'home') {
    stats.homeViews += 1;
  } else {
    stats.patentPageViews += 1;
  }

  writeStoredStats(normalize(stats));
  return readStoredStats();
};

export const recordPatentDownload = (patentId: string) => {
  if (typeof window === 'undefined') return emptyStats();

  const stats = readStoredStats();
  stats.patentDownloads = {
    ...stats.patentDownloads,
    [patentId]: (stats.patentDownloads[patentId] ?? 0) + 1,
  };
  writeStoredStats(normalize(stats));
  return readStoredStats();
};
