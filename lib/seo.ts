import type { Metadata } from 'next';

const siteName = 'CollinS OS';
const shareImage = {
  url: '/wallpaper_1.png',
  width: 1672,
  height: 941,
  alt: 'CollinS OS project artwork',
};

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const isHome = path === '/';
  const socialTitle = isHome ? title : `${title} — ${siteName}`;

  return {
    title: isHome ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName,
      url: path,
      title: socialTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [shareImage.url],
    },
  };
}
