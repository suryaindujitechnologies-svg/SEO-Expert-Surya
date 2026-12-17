import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/brand';
import { useAppData } from '../context/AppDataContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbSchema, getOrigin, usePageSeo } from '../utils/seo';

export function ServicesPage() {
  const { services } = useAppData();
  const [openFaqKey, setOpenFaqKey] = useState<string | null>(null);

  const jsonLd = useMemo(() => {
    const origin = getOrigin();
    return [
      buildBreadcrumbSchema(origin, [
        { name: 'Home', path: '/' },
        { name: 'SEO Services', path: '/services' },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Search Engine Optimization, AEO & GEO Consulting',
        provider: {
          '@type': 'Person',
          name: 'Surya Kanta Dasgupta',
        },
        areaServed: ['India', 'United Kingdom', 'United States', 'Australia', 'Canada'],
      },
    ];
  }, []);

  usePageSeo({
    title: 'SEO Services | Technical SEO, Local SEO, Healthcare, Dental, AEO & GEO',
    description:
      'Detailed SEO services by Surya Kanta Dasgupta: Technical SEO, On-Page, Off-Page, Local SEO, Google Business Profile, Healthcare & Dental SEO, AEO, and GEO.',
    canonicalPath: '/services',
    jsonLd,
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-950 text-white border-b border-slate-800 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'SEO Services' }]} dark />
          <div className="max-w-3xl mt-4">
            <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">
              Service Specifications
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance mb-5">
              Strategic SEO, Local Search, AEO &amp; GEO Services
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
              Built for Indian, UK, and international businesses seeking structured technical
              foundations, qualified organic enquiries, and future-ready AI search visibility.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors"
              >
                Request an SEO Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hello Surya, I would like to discuss SEO services for my website.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-600 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Consultation
              </a>
            </div>
          </div>

          {/* Quick Jump Anchor Bar */}
          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-wrap gap-2">
            {services.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-900 border border-slate-800 rounded-md hover:border-blue-500 hover:text-white transition-colors whitespace-nowrap"
              >
                {svc.code}. {svc.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-12 lg:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {services.map((svc) => (
            <article
              key={svc.id}
              id={svc.id}
              className="scroll-mt-24 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-200">
                <div className="max-w-3xl">
                  <p className="font-mono text-xs font-semibold text-blue-700 mb-2">
                    Category {svc.code} · {svc.slug}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                    {svc.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">{svc.introduction}</p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    to={`/contact?service=${encodeURIComponent(svc.title)}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
                  >
                    Discuss {svc.title}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-b border-slate-100">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
                    Business Problems Addressed
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-600">
                    {svc.problemsAddressed.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-blue-700 font-bold mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
                    Optimization Process
                  </h3>
                  <ol className="space-y-2.5 text-sm text-slate-600">
                    {svc.optimizationProcess.map((step, idx) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
                    Key Deliverables
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {svc.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
                    Expected Strategic Benefits
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {svc.strategicBenefits.map((ben) => (
                      <li key={ben} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* FAQ Section for AEO */}
              {svc.faqs.length > 0 && (
                <div className="pt-6">
                  <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
                    Frequently Asked Questions
                  </h3>
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                    {svc.faqs.map((faq, idx) => {
                      const key = `${svc.id}-${idx}`;
                      const isOpen = openFaqKey === key;
                      return (
                        <div key={key}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqKey(isOpen ? null : key)}
                            aria-expanded={isOpen}
                            className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                          >
                            <span className="text-sm font-semibold text-slate-900">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
