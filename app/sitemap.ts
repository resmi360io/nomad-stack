import type { MetadataRoute } from 'next';
import { CORRIDORS } from '@/data/corridors';
import { RATE_PAGES } from '@/data/ratePages';
import { getLatestAffiliateUpdate, HOW_WE_MAKE_MONEY_UPDATED } from '@/data/affiliate-status';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://paidacross.com';

export default function sitemap(): MetadataRoute.Sitemap {
  // lastmod must be accurate and verifiable (Google Search Central), so no entry uses the build time.
  // `/` and the pillar render the corridor table, so they change when a corridor's reader-facing copy
  // does: take the newest corridor updatedDate. ISO dates sort as strings.
  const latestCorridor = new Date(
    CORRIDORS.reduce((latest, c) => (c.updatedDate > latest ? c.updatedDate : latest), CORRIDORS[0].updatedDate),
  );

  const corridorPages: MetadataRoute.Sitemap = CORRIDORS.map((c) => ({
    url: `${SITE_URL}/receive/${c.slug}`,
    lastModified: new Date(c.updatedDate),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Provider rate pages. Priority sits just under the corridor pages: they target a narrower,
  // more transactional query and they link UP to the corridor page rather than competing with it.
  const ratePages: MetadataRoute.Sitemap = RATE_PAGES.map((p) => ({
    url: `${SITE_URL}/rates/${p.slug}`,
    lastModified: new Date(p.updatedDate),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: latestCorridor,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/receive-international-payments`,
      lastModified: latestCorridor,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/pay-freelancers-internationally`,
      lastModified: new Date('2026-10-26'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/freelancer-payment-cost-index`,
      lastModified: new Date('2026-10-30'),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/how-we-make-money`,
      // The newer of the page's printed "Last updated" and its affiliate table's own date.
      lastModified: new Date([HOW_WE_MAKE_MONEY_UPDATED, getLatestAffiliateUpdate()].sort().at(-1)!),
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/about/author`,
      // Static page: change this date when its copy changes (last edited 2026-11-18).
      lastModified: new Date('2026-11-18'),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    ...corridorPages,
    ...ratePages,
  ];
}
