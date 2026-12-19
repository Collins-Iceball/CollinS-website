import type { MetadataRoute } from 'next';

const siteUrl = 'https://collins-os.netlify.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: new Date() },
    { url: `${siteUrl}/downloads`, lastModified: new Date() },
    { url: `${siteUrl}/about`, lastModified: new Date() },
    { url: `${siteUrl}/community`, lastModified: new Date() },
    { url: `${siteUrl}/support`, lastModified: new Date() },
  ];
}
