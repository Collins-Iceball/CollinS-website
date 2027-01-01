import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const siteUrl = 'https://collins-os.pages.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: new Date() },
    { url: `${siteUrl}/downloads`, lastModified: new Date() },
    { url: `${siteUrl}/about`, lastModified: new Date() },
    { url: `${siteUrl}/community`, lastModified: new Date() },
    { url: `${siteUrl}/support`, lastModified: new Date() },
  ];
}
