import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { useAppData } from '../context/AppDataContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbSchema, getOrigin, usePageSeo } from '../utils/seo';

const DEFAULT_METRICS_TEMPLATE = [
  'Keyword Ranking Changes',
  'Organic Traffic Changes',
  'Search Impressions',
  'Organic Clicks',
  'Conversions / Enquiries',
];

export function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = useAppData();

  const project = useMemo(
    () => projects.find((p) => p.slug === slug),
    [projects, slug]
  );

  const relatedProjects = useMemo(() => {
    if (!project) return [];
    const sameIndustry = projects.filter(
      (p) => p.id !== project.id && p.industry === project.industry
    );
    const others = projects.filter(
      (p) => p.id !== project.id && p.industry !== project.industry
    );
    return [...sameIndustry, ...others].slice(0, 3);
  }, [projects, project]);

  const jsonLd = useMemo(() => {
    const origin = getOrigin();
    if (!project) return undefined;
    return [
      buildBreadcrumbSchema(origin, [
        { name: 'Home', path: '/' },
        { name: 'Case Studies', path: '/case-studies' },
        { name: project.title, path: `/case-studies/${project.slug}` },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: `${project.title} (${project.domain}) — SEO Case Study`,
        description: project.description,
        author: {
          '@type': 'Person',
          name: BRAND.fullName,
        },
        mainEntityOfPage: `${origin}/case-studies/${project.slug}`,
      },
    ];
  }, [project]);

  usePageSeo({
    title: project
      ? `${project.title} (${project.domain}) SEO Case Study | ${BRAND.brandName}`
      : `Case Study Not Found | ${BRAND.brandName}`,
    description: project
      ? project.description
      : 'The requested SEO case study could not be found in the portfolio database.',
    canonicalPath: project ? `/case-studies/${project.slug}` : '/case-studies',
    ogType: 'article',
    noindex: !project,
    jsonLd,
  });

  if (!project) {
    return (
      <div className="py-20 bg-slate-50">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-mono text-xs font-semibold text-blue-700 mb-2">
            Case Study Not Found
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 mb-4">
            We couldn&apos;t locate that SEO case study
          </h1>
          <p className="text-slate-600 mb-8">
            The project slug <span className="font-mono text-slate-800">{slug}</span> does not
            match an active portfolio record.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
            >
              <ArrowLeft className="w-4 h-4" />
              Browse All {projects.length} Projects
            </Link>
            <Link
              to="/case-studies"
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100"
            >
              Case Studies Index
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* 1. Project Hero */}
      <section className="bg-slate-950 text-white border-b border-slate-800 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Case Studies', to: '/case-studies' },
              { label: project.domain },
            ]}
            dark
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-4">
            <div className="lg:col-span-8">
              <p className="text-xs text-blue-400 font-medium mb-3">
                {project.industry} · {project.projectType} · {project.country}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3">
                {project.title}
              </h1>
              <p className="font-mono text-sm text-slate-300 mb-5">{project.domain}</p>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors"
                >
                  Visit Website
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  to={`/contact?service=${encodeURIComponent(project.projectType)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-100 border border-slate-700 rounded-lg hover:border-slate-500 transition-colors"
                >
                  Discuss a Similar SEO Project
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 border border-slate-800 bg-slate-900 rounded-xl p-5 space-y-3 text-sm">
              <div>
                <span className="block text-xs text-slate-400">Website Domain</span>
                <span className="font-mono text-white break-all">{project.domain}</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400">Industry</span>
                <span className="text-slate-100">{project.industry}</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400">Target Market</span>
                <span className="text-slate-100">{project.country}</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400">SEO Focus</span>
                <span className="text-slate-200">{project.seoFocus.join(' · ')}</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400">Case Study Status</span>
                <span className="text-amber-300">{project.caseStudyStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Case Study Body */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Optional Verified Screenshot Uploaded via Admin */}
          {project.screenshotUrl && (
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
              <img
                src={project.screenshotUrl}
                alt={`${project.title} project reference`}
                referrerPolicy="no-referrer"
                className="w-full max-h-[460px] object-cover object-top"
              />
            </div>
          )}

          {/* 2. About the Website */}
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-3">
              1. About the Website
            </h2>
            <p className="text-slate-600 leading-relaxed">{project.aboutWebsite}</p>
          </div>

          {/* 3 & 4. Objectives and Challenges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-slate-200 rounded-xl p-6 bg-slate-50">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
                2. SEO Objectives
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {project.objectives.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 bg-white">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
                3. SEO Challenges
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {project.challenges.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-slate-400 font-bold mt-0.5">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 5 & 6. Strategy and Implementation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-slate-200 rounded-xl p-6 bg-white">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
                4. SEO Strategy
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {project.strategy.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 bg-slate-50">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
                5. SEO Implementation
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {project.implementation.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 7. Performance Results (Strict Non-Fabrication) */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                6. Performance Results
              </h2>
              <span className="text-xs text-slate-500">
                {project.results.length > 0
                  ? 'Verified metrics entered by administrator'
                  : 'Data Not Provided — Verified analytics pending entry'}
              </span>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-4">Metric</th>
                      <th className="py-3.5 px-4">Before</th>
                      <th className="py-3.5 px-4">After</th>
                      <th className="py-3.5 px-4">Timeframe</th>
                      <th className="py-3.5 px-4">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {project.results.length > 0
                      ? project.results.map((row, idx) => (
                          <tr key={idx}>
                            <td className="py-3.5 px-4 font-medium text-slate-900">
                              {row.metric}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-600 tabular-nums">
                              {row.before || 'Data Not Provided'}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                              {row.after || 'Data Not Provided'}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600">
                              {row.timeframe || 'Data Not Provided'}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-500">
                              {row.notes || '—'}
                            </td>
                          </tr>
                        ))
                      : DEFAULT_METRICS_TEMPLATE.map((metricName) => (
                          <tr key={metricName}>
                            <td className="py-3.5 px-4 font-medium text-slate-900">
                              {metricName}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-400">
                              Data Not Provided
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-400">
                              Data Not Provided
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-400">
                              Data Not Provided
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-400">
                              Editable in Admin
                            </td>
                          </tr>
                        ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* 8. Key Learnings & 9. Website Link */}
          <div className="border border-slate-200 rounded-xl p-6 bg-slate-50">
            <h2 className="font-display text-xl font-bold text-slate-900 mb-3">
              7. Key Learnings
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 mb-6">
              {project.keyLearnings.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-blue-700 font-bold">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Visit {project.domain}
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Full Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Related Projects */}
      <section className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
            Related Portfolio Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <article
                key={rel.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-slate-500 mb-2">
                    {rel.industry} · {rel.country}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                    {rel.domain}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">{rel.description}</p>
                </div>
                <Link
                  to={`/case-studies/${rel.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  View Case Study
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Contact CTA */}
      <section className="py-16 bg-slate-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Discuss a Similar SEO Project
          </h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Planning organic search growth in {project.industry} or targeting {project.country}?
            Let&apos;s discuss a strategy tailored to your website.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to={`/contact?service=${encodeURIComponent(project.projectType)}`}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500"
            >
              Discuss Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl(
                `Hello Surya, I saw your ${project.domain} case study and would like to discuss SEO for my business.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-600"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Surya
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
