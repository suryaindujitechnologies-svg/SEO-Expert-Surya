import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useAppData } from '../context/AppDataContext';
import { ProjectIndustry } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbSchema, getOrigin, usePageSeo } from '../utils/seo';

export function CaseStudiesIndexPage() {
  const { projects } = useAppData();
  const [industry, setIndustry] = useState<'All' | ProjectIndustry>('All');

  const jsonLd = useMemo(() => {
    const origin = getOrigin();
    return buildBreadcrumbSchema(origin, [
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/case-studies' },
    ]);
  }, []);

  usePageSeo({
    title: `SEO Case Studies | ${BRAND.brandName}`,
    description: `Browse structured SEO case studies across ${projects.length} healthcare, dental, home service, and international business websites.`,
    canonicalPath: '/case-studies',
    jsonLd,
  });

  const filtered = useMemo(() => {
    if (industry === 'All') return projects;
    return projects.filter((p) => p.industry === industry);
  }, [projects, industry]);

  const categories: ('All' | ProjectIndustry)[] = [
    'All',
    'Healthcare & Medical',
    'Dental',
    'Home Services',
    'Local Services',
    'Professional Services',
    'Other Industries',
  ];

  return (
    <div>
      <section className="bg-slate-950 text-white border-b border-slate-800 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Case Studies' }]} dark />
          <div className="max-w-3xl mt-4">
            <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">
              Case Study Repository
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance mb-4">
              SEO Case Studies &amp; Strategy Blueprints
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Each case study outlines the business context, SEO objectives, strategic methodology,
              and verified performance tracking structure without fabricated metrics.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setIndustry(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  industry === cat
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div>
                  <p className="text-xs text-slate-500 mb-2">
                    {project.industry} <span aria-hidden="true">·</span> {project.caseStudyStatus}
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
                    {project.title}
                  </h2>
                  <p className="font-mono text-xs text-slate-500 mb-3">{project.domain}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    to={`/case-studies/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                  >
                    Read Case Study
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900"
                  >
                    Site
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
