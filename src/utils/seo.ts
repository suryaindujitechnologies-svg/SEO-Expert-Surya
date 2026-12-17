import { useEffect } from 'react';
import { BRAND } from '../data/brand';

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'profile';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

export function getOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://seoexpertsurya.com';
}

export function buildPersonSchema(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: BRAND.fullName,
    alternateName: BRAND.brandName,
    jobTitle: 'SEO Specialist & Organic Growth Strategist',
    description:
      'SEO professional with experience from 2016 to 2026 across healthcare, dental, local service, and international websites. Specializing in Technical SEO, Local SEO, AEO, and GEO.',
    url: origin,
    telephone: BRAND.phoneDisplay,
    worksFor: {
      '@type': 'Organization',
      name: BRAND.employer,
    },
    sameAs: [BRAND.linkedinUrl, BRAND.googleBusinessProfileUrl],
    knowsAbout: [
      'Search Engine Optimization',
      'Technical SEO',
      'Local SEO',
      'Healthcare SEO',
      'Dental SEO',
      'Answer Engine Optimization',
      'Generative Engine Optimization',
      'AI Search Optimization',
    ],
  };
}

export function buildWebsiteSchema(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND.brandName,
    alternateName: BRAND.fullName,
    url: origin,
    description:
      'Personal brand website and SEO portfolio of Surya Kanta Dasgupta — Technical SEO, Local SEO, Healthcare & Dental SEO, AEO, and GEO.',
  };
}

export function buildProfessionalServiceSchema(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: BRAND.brandName,
    url: origin,
    telephone: BRAND.phoneDisplay,
    areaServed: ['India', 'United Kingdom', 'United States', 'Australia', 'Canada'],
    founder: {
      '@type': 'Person',
      name: BRAND.fullName,
    },
    sameAs: [BRAND.linkedinUrl, BRAND.googleBusinessProfileUrl],
  };
}

export function buildBreadcrumbSchema(
  origin: string,
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function usePageSeo(config: PageSeoConfig) {
  useEffect(() => {
    const origin = getOrigin();
    const canonicalUrl = `${origin}${config.canonicalPath}`;

    document.title = config.title;
    upsertMeta('name', 'description', config.description);
    upsertMeta('name', 'robots', config.noindex ? 'noindex, nofollow' : 'index, follow');

    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:type', config.ogType || 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', BRAND.brandName);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);

    upsertCanonical(canonicalUrl);

    const existingScript = document.getElementById('seo-json-ld');
    if (existingScript) {
      existingScript.remove();
    }

    if (config.jsonLd) {
      const script = document.createElement('script');
      script.id = 'seo-json-ld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(config.jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.getElementById('seo-json-ld');
      if (s) s.remove();
    };
  }, [config.title, config.description, config.canonicalPath, config.ogType, config.noindex, config.jsonLd]);
}
