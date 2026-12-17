import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { useAppData } from '../context/AppDataContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PortraitFrame } from '../components/PortraitFrame';
import { buildBreadcrumbSchema, buildPersonSchema, getOrigin, usePageSeo } from '../utils/seo';

const PROFESSIONAL_SKILLS = [
  'Technical SEO Auditing',
  'On-Page & Semantic Optimization',
  'Off-Page Authority Strategy',
  'Local SEO & Map Pack Visibility',
  'Google Business Profile Optimization',
  'Healthcare & Medical SEO',
  'Dental Practice SEO',
  'Keyword & Search Intent Research',
  'Competitor Gap Analysis',
  'Answer Engine Optimization (AEO)',
  'Generative Engine Optimization (GEO)',
  'Schema.org & JSON-LD Architecture',
];

export function AboutPage() {
  const { siteSettings, projects } = useAppData();

  const jsonLd = useMemo(() => {
    const origin = getOrigin();
    return [
      buildPersonSchema(origin),
      buildBreadcrumbSchema(origin, [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ];
  }, []);

  usePageSeo({
    title: 'About Surya Kanta Dasgupta | SEO Expert Surya (2016–2026)',
    description:
      'Learn about Surya Kanta Dasgupta (SEO Expert Surya) — 10 years of practical SEO experience at Induji Technologies across healthcare, dental, local services, and UK markets.',
    canonicalPath: '/about',
    ogType: 'profile',
    jsonLd,
  });

  return (
    <div>
      {/* Dark Executive Header */}
      <section className="bg-slate-950 text-white border-b border-slate-800 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} dark />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-4">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">
                About {BRAND.brandName}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance mb-5">
                {BRAND.fullName}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6">
                {BRAND.positioning}
              </p>
              <p className="text-slate-300 leading-relaxed mb-8">{siteSettings.aboutIntro}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={BRAND.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Connect on LinkedIn
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={BRAND.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-200 border border-slate-700 rounded-lg hover:border-slate-500 transition-colors"
                >
                  Google Business Profile
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PortraitFrame portraitUrl={siteSettings.portraitUrl} compact />
            </div>
          </div>
        </div>
      </section>

      {/* Journey & Induji Technologies */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-blue-700 mb-2">2016–2026</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                My SEO Journey &amp; Experience at {BRAND.employer}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Over a continuous ten-year period from 2016 to 2026 at {BRAND.employer}, I have
                worked directly on organic search projects spanning competitive UK, Indian, and
                international markets.
              </p>
              <p className="text-slate-600 leading-relaxed mt-3">
                My experience spans {projects.length} documented business websites across private
                healthcare clinics, dental practices, emergency trades, waste clearance, cleaning
                services, and corporate advisory sites. Rather than relying on one-size-fits-all
                checklists, each engagement starts with how real buyers search and how technical
                architecture supports discoverability.
              </p>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2">
                My SEO Philosophy
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Sustainable organic growth comes from aligning three pillars: clean technical
                foundations, genuine search-intent clarity, and verifiable entity authority. I avoid
                manipulative shortcuts or empty ranking guarantees in favor of durable work that
                serves both visitors and search engines.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="border border-slate-200 rounded-xl p-6 bg-slate-50">
              <h3 className="font-display text-xl font-bold text-slate-900 mb-3">
                My Approach to Organic Growth
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <span>
                    Diagnose technical bottlenecks first so valuable pages are crawled and indexed
                    cleanly.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <span>
                    Map keywords to commercial, local, and informational intent—avoiding page
                    cannibalization.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <span>
                    Strengthen local relevance via service-area structure and Google Business
                    Profile accuracy.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                  <span>
                    Prepare pages for Answer Engine Optimization (AEO) and Generative Engine
                    Optimization (GEO) through structured data and semantic clarity.
                  </span>
                </li>
              </ul>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 bg-white">
              <h3 className="font-display text-xl font-bold text-slate-900 mb-3">
                Traditional SEO, AEO &amp; GEO
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Search behavior now spans Google organic results, Google Maps, featured answers, and
                AI-generated summaries. Combining classic technical and on-page SEO with entity-based
                GEO and question-focused AEO ensures businesses remain discoverable across how
                people search today.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries & Professional Skills */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-4">
              Industries I Have Worked With
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Practical experience across high-trust clinical websites and competitive local service
              sectors in the UK, India, and international markets.
            </p>
            <div className="space-y-2.5 text-sm text-slate-800">
              {[
                'Private Healthcare, GP Clinics & Specialist Medicine',
                'General, Cosmetic, Implant & Emergency Dentistry',
                'Home Services (Plumbing, Heating, Cleaning)',
                'Local Waste & Rubbish Clearance Services',
                'Professional Services & International Advisory Sites',
              ].map((ind) => (
                <div
                  key={ind}
                  className="p-3.5 bg-white border border-slate-200 rounded-lg font-medium"
                >
                  {ind}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-4">
              Professional Skills
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Core strategic and hands-on SEO disciplines developed across a decade of client
              campaigns.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROFESSIONAL_SKILLS.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2.5 p-3.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-slate-900 mb-4">
            Ready to Discuss Your Website&apos;s Organic Growth?
          </h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Explore the {projects.length}-project portfolio or reach out directly to discuss SEO,
            local search, or AI search visibility for your business.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
            >
              Let&apos;s Discuss Your SEO
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-600 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Me
            </a>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Explore Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
