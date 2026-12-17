import type { SiteSettings } from '../types/index.ts';

export const BRAND = {
  fullName: 'Surya Kanta Dasgupta',
  brandName: 'SEO Expert Surya',
  positioning:
    'SEO Specialist | Organic Growth Strategist | Technical SEO | Local SEO | AEO | GEO | AI Search Optimization',
  experiencePeriod: '2016–2026',
  experienceYears: 10,
  employer: 'Induji Technologies',
  phoneDisplay: '+91 9804249049',
  phoneHref: 'tel:+919804249049',
  whatsappNumber: '919804249049',
  whatsappDefaultMessage:
    'Hello Surya, I visited your website and would like to discuss SEO services for my business.',
  linkedinUrl: 'https://www.linkedin.com/in/surya-kanta-dasgupta/',
  googleBusinessProfileUrl: 'https://share.google/xcC4AKawyEradqLs5',
  targetMarkets: ['India', 'United Kingdom', 'USA', 'Australia', 'Canada', 'International Markets'],
  adminEmail: 'suryadasgupta2@gmail.com',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || BRAND.whatsappDefaultMessage);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${message}`;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_12.31.16_PM_6c4303aa.jpeg',
  heroHeadline: 'Helping Businesses Grow Through SEO, AEO & AI Search Visibility',
  heroSupportingText:
    "I'm Surya Kanta Dasgupta, an SEO professional with a decade of experience working on organic search growth across competitive industries and international markets.\n\nI help businesses improve search visibility, attract relevant organic traffic, strengthen local search presence, and build sustainable digital growth through strategic SEO and emerging AI search optimization.",
  aboutIntro:
    'From 2016 to 2026 at Induji Technologies, I have worked hands-on across multi-industry SEO engagements spanning healthcare, medical clinics, dentistry, home services, local service businesses, and professional websites in India, the United Kingdom, and international markets.',
  businessEmail: '',
  defaultMetaTitle: 'SEO Expert Surya | Surya Kanta Dasgupta — SEO, AEO & AI Search Strategist',
  defaultMetaDescription:
    'Surya Kanta Dasgupta (SEO Expert Surya) — 10 years of SEO experience (2016–2026) across healthcare, dental, local services, and international markets.',
};
