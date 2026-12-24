import type { Metadata } from 'next';
import { site } from '@/lib/data/site';
import { imageDimensions } from '@/lib/content';

// NEXT_PUBLIC_SITE_URL wins (set it once a custom domain exists); on Vercel fall back
// to the project's production domain so canonical, OG and sitemap URLs are never localhost.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

// Next replaces openGraph and alternates wholesale per route instead of merging them,
// so every page builds its complete metadata here.
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image?: string,
  imageAlt?: string,
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': '/feed.xml' },
    },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      // A post or project with a cover uses it; everything else gets the generated card.
      images: image
        ? [{ url: image, ...imageDimensions(image), alt: imageAlt }]
        : [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${site.name}: ${site.role}` }],
      locale: 'en_US',
      type: 'website',
    },
  };
}

// What every page inherits. Each page adds its own title, description, canonical URL and card.
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  twitter: { card: 'summary_large_image' },
};
