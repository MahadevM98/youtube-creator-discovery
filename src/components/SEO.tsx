import { safeJsonStringify } from '../lib/security';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  structuredData?: Record<string, any>;
}

export default function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  structuredData
}: SEOProps) {
  const siteTitle = 'Mwebs.io';
  const defaultDescription = 'Mwebs.io helps influencer marketers and agencies find niche-relevant YouTube creators in minutes. Automate your creator research and outreach.';
  const defaultKeywords = 'YouTube influencer marketing, find youtube creators, youtube creator search, influencer discovery tool, youtube agency software, modash alternative, find micro influencers, youtube api search, creator database, influencer marketing platform';

  // Use current window location as fallback for URL if not provided
  // Note: In a real SSR setup, we'd need to pass the URL from the server or build time configuration
  const currentUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;

  return (
    <>
      {/* Basic */}
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      {image && <meta property="og:image" content={image} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
      {image && <meta name="twitter:image" content={image} />}

      {/* Canonical */}
      <link rel="canonical" href={currentUrl} />

      {/* Structured Data (JSON-LD) */}
      {structuredData && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonStringify(structuredData) }} />
      )}
    </>
  );
}
