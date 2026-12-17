import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Briefcase,
  CheckCircle2,
  Compass,
  FileSearch,
  FileText,
  Globe,
  Layers,
  Link2,
  MapPin,
  MessageCircle,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { CORE_HOME_SERVICES } from '../data/services';
import { useAppData } from '../context/AppDataContext';
import { PortraitFrame } from '../components/PortraitFrame';
import {
  buildPersonSchema,
  buildProfessionalServiceSchema,
  buildWebsiteSchema,
  getOrigin,
  usePageSeo,
} from '../utils/seo';

const SERVICE_ICONS: Record<string, typeof Settings> = {
  'technical-seo': Settings,
  'on-page-seo': FileText,
  'off-page-seo': Link2,
  'local-seo': MapPin,
  'gbp-optimization': Compass,
  'healthcare-seo': Stethoscope,
  'dental-seo': ShieldCheck,
  'keyword-research': Search,
  'seo-audit': FileSearch,
  'seo-content-strategy': Layers,
  aeo: Activity,
  geo: Globe,
  'ai-search-optimization': Bot,
  'organic-growth': TrendingUp,
};

const INDUSTRIES_SERVED = [
  'Healthcare',
  'Dental',
  'Medical Clinics',
  'Private Doctors',
  'Home Services',
  'Plumbing',
  'Heating',
  'Waste Removal',
  'Cleaning Services',
  'Professional Services',
  'Business Websites',
  'Local Service Businesses',
];

const SEO_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Website & Business Analysis',
    detail: 'Understanding your commercial priorities, target geography, and customer enquiry pathways.',
  },
  {
    step: '02',
    title: 'SEO Audit',
    detail: 'Reviewing crawlability, indexation, site architecture, Core Web Vitals, and existing signals.',
  },
  {
    step: '03',
    title: 'Keyword & Search Intent Research',
    detail: 'Mapping commercial, local, and informational queries across your target markets.',
  },
  {
    step: '04',
    title: 'Competitor Analysis',
    detail: 'Evaluating competing domains, content depth, local footprints, and authority gaps.',
  },
  {
    step: '05',
    title: 'SEO Strategy Development',
    detail: 'Prioritizing technical, content, and local initiatives into an actionable roadmap.',
  },
  {
    step: '06',
    title: 'Technical SEO Implementation',
    detail: 'Resolving canonicals, schema markup, XML sitemaps, internal linking, and speed bottlenecks.',
  },
  {
    step: '07',
    title: 'On-Page Optimization',
    detail: 'Refining page headings, metadata, semantic structure, and service-page clarity.',
  },
  {
    step: '08',
    title: 'Content Optimization',
    detail: 'Building structured, question-ready resources aligned with traditional and AI search.',
  },
  {
    step: '09',
    title: 'Authority & Off-Page Strategy',
    detail: 'Strengthening local citations, brand mentions, and relevant editorial authority.',
  },
  {
    step: '10',
    title: 'Monitoring & Continuous Improvement',
    detail: 'Tracking Search Console data, index health, and iterative refinement over time.',
  },
];

export function HomePage() {
  const { projects, siteSettings } = useAppData();

  const featuredProjects = useMemo(() => {
    const featured = projects.filter((p) => p.featured);
    return (featured.length >= 6 ? featured : projects).slice(0, 6);
  }, [projects]);

  const jsonLd = useMemo(() => {
    const origin = getOrigin();
    return [
      buildPersonSchema(origin),
      buildWebsiteSchema(origin),
      buildProfessionalServiceSchema(origin),
    ];
  }, []);

  usePageSeo({
    title: siteSettings.defaultMetaTitle,
    description: siteSettings.defaultMetaDescription,
    canonicalPath: '/',
    ogType: 'website',
    jsonLd,
  });

  const supportingParagraphs = siteSettings.heroSupportingText.split('\n\n').filter(Boolean);

  return (
    <div>
      {/* Section 1: Hero */}
      <section className="bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Side */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase mb-4">
                SEO Strategist · Organic Growth Specialist
              </p>

              <h1
                className="font-display font-bold tracking-tight text-white text-balance leading-[1.12] mb-6"
                style={{ fontSize: 'clamp(2.125rem, 3.8vw, 3.5rem)' }}
              >
                {siteSettings.heroHeadline}
              </h1>

              <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
                {supportingParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors whitespace-nowrap"
                >
                  Explore My SEO Portfolio
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-100 border border-slate-700 rounded-lg hover:border-slate-500 hover:bg-slate-900 transition-colors whitespace-nowrap"
                >
                  Let&apos;s Discuss Your SEO
                </Link>
              </div>

              {/* Subtle SEO Architecture Visual Strip (Non-fictional) */}
              <div className="border-t border-slate-800 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-3.5">
                  <span className="text-slate-400 block mb-1">Technical Foundation</span>
                  <span className="font-medium text-slate-100">
                    Crawlability · Schema · Architecture
                  </span>
                </div>
                <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-3.5">
                  <span className="text-slate-400 block mb-1">Local &amp; Sector Focus</span>
                  <span className="font-medium text-slate-100">
                    Healthcare · Dental · Home Services
                  </span>
                </div>
                <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-3.5">
                  <span className="text-slate-400 block mb-1">Search Evolution</span>
                  <span className="font-medium text-slate-100">
                    Google Search · AEO · GEO Entities
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: Portrait */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <PortraitFrame portraitUrl={siteSettings.portraitUrl} />
            </div>
          </div>

          {/* Verified Fact Strip Below Hero Split */}
          <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-mono text-2xl font-bold text-white tabular-nums">
                {BRAND.experiencePeriod}
              </p>
              <p className="text-xs text-slate-400 mt-1">10 Years of Hands-On SEO Experience</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-white tabular-nums">
                {projects.length}
              </p>
              <p className="text-xs text-slate-400 mt-1">Documented Portfolio Websites</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-white">{BRAND.employer}</p>
              <p className="text-xs text-slate-400 mt-1">Multi-Industry SEO Delivery Background</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-white">India · UK · Global</p>
              <p className="text-xs text-slate-400 mt-1">India, UK, USA, Australia &amp; Canada</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Professional Introduction */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-blue-700 mb-2">
                Background &amp; Practical Foundation
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-5">
                SEO Expertise Built Through a Decade of Real-World Projects
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Between {BRAND.experiencePeriod}, my work at {BRAND.employer} focused on executing
                practical organic search strategies across competitive UK and international client
                websites—ranging from London private medical clinics and dental practices to urgent
                home service providers and corporate domains.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
              >
                Read My Full Professional Journey
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Multi-industry SEO experience across competitive niches',
                'UK-focused SEO projects across London and regional markets',
                'Healthcare, medical clinic, and dental practice SEO',
                'Local SEO & Google Business Profile optimization',
                'Technical SEO auditing, crawlability, and architecture',
                'Organic keyword visibility and search intent analysis',
                'On-page structure, metadata, and internal linking',
                'Off-page authority building and sustainable organic strategy',
              ].map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50/70"
                >
                  <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800 leading-snug">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core SEO Services */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-blue-700 mb-2">Specialized Capabilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                Core SEO, AEO &amp; GEO Services
              </h2>
              <p className="text-slate-600 mt-3 leading-relaxed">
                Structured organic growth services engineered for clinics, local service providers,
                SMEs, and international businesses.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Explore Detailed Service Specs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {CORE_HOME_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] || Search;
              return (
                <div
                  key={service.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-blue-700 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {service.description}
                    </p>
                  </div>
                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Portfolio Preview */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-blue-700 mb-2">Selected Portfolio</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                Real Websites Across Competitive Markets
              </h2>
              <p className="text-slate-600 mt-3 leading-relaxed">
                A preview of healthcare, dental, home service, and professional websites from the
                complete {projects.length}-project portfolio.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              View All {projects.length} Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="border border-slate-200 rounded-xl p-6 bg-white flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <p className="text-xs text-slate-500 mb-2">
                    {project.industry} <span aria-hidden="true">·</span> {project.country}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-1">
                    {project.domain}
                  </h3>
                  <p className="text-xs font-medium text-blue-700 mb-3">{project.projectType}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    to={`/case-studies/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                  >
                    View Case Study
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    Visit Site
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Experience & Expertise Timeline */}
      <section className="py-16 lg:py-24 bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-amber-400 mb-2">Career Timeline</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Experience &amp; Expertise ({BRAND.experiencePeriod})
            </h2>
            <p className="text-slate-300 mt-3 leading-relaxed">
              A decade of continuous SEO practice adapting from foundational search optimization to
              modern entity-driven and AI-assisted search visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="border border-slate-800 bg-slate-900/70 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-sm font-semibold text-amber-400 tabular-nums">
                  2016–2019
                </span>
                <Briefcase className="w-5 h-5 text-slate-400" />
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Foundational SEO &amp; Technical Execution
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Joined {BRAND.employer}, mastering technical site audits, keyword research,
                on-page optimization, and local directory foundations across business and service
                websites.
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900/70 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-sm font-semibold text-amber-400 tabular-nums">
                  2020–2023
                </span>
                <Award className="w-5 h-5 text-slate-400" />
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                UK Healthcare, Dental &amp; Local Scale
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Managed multi-industry SEO portfolios at {BRAND.employer} covering competitive
                London private medical clinics, dental practices, plumbing, and local service brands.
              </p>
            </div>

            <div className="border border-slate-800 bg-slate-900/70 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-sm font-semibold text-amber-400 tabular-nums">
                  2024–2026
                </span>
                <Sparkles className="w-5 h-5 text-slate-400" />
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Semantic SEO, AEO &amp; GEO Integration
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Expanded organic search methodology to integrate Answer Engine Optimization (AEO),
                Generative Engine Optimization (GEO), structured entity graphs, and AI crawler
                readiness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Industries Served */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-blue-700 mb-2">Sector Familiarity</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Industries Served
            </h2>
            <p className="text-slate-600 mt-2">
              Practical SEO execution across regulated clinical categories, local emergency trades,
              and B2B/international websites.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {INDUSTRIES_SERVED.map((industry) => (
              <div
                key={industry}
                className="border border-slate-200 rounded-lg px-4 py-3.5 bg-slate-50/60 flex items-center justify-between"
              >
                <span className="text-sm font-medium text-slate-800">{industry}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: SEO Process */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-blue-700 mb-2">Structured Methodology</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              10-Step SEO Execution Workflow
            </h2>
            <p className="text-slate-600 mt-3 leading-relaxed">
              Every project follows a transparent, repeatable process from diagnostic audit through
              continuous search optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {SEO_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col"
              >
                <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums mb-2">
                  {item.step}.
                </span>
                <h3 className="font-display text-sm font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: AEO & GEO */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-blue-700 mb-2">
                Traditional Search &amp; AI Discovery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-5">
                SEO Is Evolving. Your Search Visibility Should Too.
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Modern buyers discover businesses across traditional Google search results, local map
                packs, answer engines, and generative AI platforms. Sustainable visibility requires
                sound technical SEO paired with unambiguous entities and structured, intent-aligned
                answers—without relying on hype or unverified ranking guarantees.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {[
                  'Traditional Google Search optimization',
                  'Answer Engine Optimization (AEO)',
                  'Generative Engine Optimization (GEO)',
                  'AI search visibility & crawler access',
                  'Structured content for answer engines',
                  'Entity-based optimization & Schema',
                  'Semantic SEO & topical authority',
                  'Search intent alignment & technical data',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-1" />
                    <span className="text-slate-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Architectural Search Visibility Diagram (No fake metrics) */}
            <div className="lg:col-span-6">
              <div className="border border-slate-200 rounded-2xl bg-slate-950 text-white p-6 sm:p-8">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
                  <div>
                    <p className="text-xs text-blue-400 font-medium">Search Visibility Framework</p>
                    <h3 className="font-display text-lg font-bold text-white mt-0.5">
                      Unified SEO + AEO + GEO Architecture
                    </h3>
                  </div>
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                </div>

                <div className="space-y-4">
                  <div className="border border-slate-800 bg-slate-900 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-white">
                        1. Technical &amp; Crawl Layer
                      </span>
                      <span className="text-xs font-mono text-slate-400">Foundation</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Clean HTML, canonical URLs, XML sitemaps, fast Core Web Vitals, and open
                      rendering for search &amp; AI bots.
                    </p>
                  </div>

                  <div className="border border-slate-800 bg-slate-900 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-white">
                        2. Entity &amp; Schema Graph
                      </span>
                      <span className="text-xs font-mono text-slate-400">GEO Layer</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      JSON-LD connecting Organization, Person, Service, LocalBusiness, and verified
                      external profiles (`sameAs`).
                    </p>
                  </div>

                  <div className="border border-slate-800 bg-slate-900 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-white">
                        3. Direct Answer &amp; Intent Structure
                      </span>
                      <span className="text-xs font-mono text-slate-400">AEO Layer</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Descriptive headings, concise factual explanations, and FAQ structures
                      answering real customer search intent.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Contact CTA */}
      <section className="py-16 lg:py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-blue-400 mb-3">Start a Conversation</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-4">
            Let&apos;s Build Your Organic Search Visibility
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Whether you run a clinic, local service business, or international company, let&apos;s
            review your website and plan a practical organic growth roadmap.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors whitespace-nowrap"
            >
              Discuss Your SEO Project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-600 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Me
            </a>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-200 border border-slate-700 rounded-lg hover:border-slate-500 hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              View My Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
