import { GetSiteMapData } from '@/actions/general';

export default async function sitemap() {
  const res = await GetSiteMapData();

  const baseUrls = [
    { url: `${process.env.NEXT_PUBLIC_URL}`, priority: 1 },
    { url: `${process.env.NEXT_PUBLIC_URL}/about`, priority: 0.5 },
    { url: `${process.env.NEXT_PUBLIC_URL}/articles`, priority: 0.6 },
    { url: `${process.env.NEXT_PUBLIC_URL}/contact`, priority: 0.6 },
    { url: `${process.env.NEXT_PUBLIC_URL}/products`, priority: 0.6 },
    { url: `${process.env.NEXT_PUBLIC_URL}/categories`, priority: 0.6 },
  ].map((item) => ({
    ...item,
    lastModified: new Date(),
    changeFrequency: 'yearly',
  }));

  const dynamicUrls = Array.isArray(res.data) ? res.data : [];

  return [...baseUrls, ...dynamicUrls];
}
