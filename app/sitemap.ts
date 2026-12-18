import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: '/', lastModified: new Date() },
    { url: '/downloads', lastModified: new Date() },
    { url: '/about', lastModified: new Date() },
    { url: '/community', lastModified: new Date() },
    { url: '/support', lastModified: new Date() },
  ];
}
