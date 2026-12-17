import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  LayoutGrid,
  MessageCircle,
  Search,
  Table2,
  X,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { useAppData } from '../context/AppDataContext';
import { ProjectIndustry } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbSchema, getOrigin, usePageSeo } from '../utils/seo';

const INDUSTRY_FILTERS: ProjectIndustry[] = [
  'Healthcare & Medical',
  'Dental',
  'Local Services',
  'Home Services',
  'Professional Services',
  'Other Industries',
];

const PAGE_SIZE = 12;

export function PortfolioPage() {
  const { projects } = useAppData();
  const [selectedIndustries, setSelectedIndustries] = useState<ProjectIndustry[]>([]);
  const [ukOnly, setUkOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'az' | 'za'>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const jsonLd = useMemo(() => {
    const origin = getOrigin();
    return buildBreadcrumbSchema(origin, [
      { name: 'Home', path: '/' },
      { name: 'Portfolio', path: '/portfolio' },
    ]);
  }, []);

  usePageSeo({
    title: `SEO Portfolio (${projects.length} Websites) | ${BRAND.brandName}`,
    description: `Explore ${projects.length} real-world SEO projects across healthcare, dental, medical clinics, local services, and UK & international websites (2016–2026).`,
    canonicalPath: '/portfolio',
    jsonLd,
  });

  const toggleIndustry = (industry: ProjectIndustry) => {
    setVisibleCount(PAGE_SIZE);
    setSelectedIndustries((prev) =>
      prev.includes(industry) ? prev.filter((item) => item !== industry) : [...prev, industry]
    );
  };

  const clearFilters = () => {
    setSelectedIndustries([]);
    setUkOnly(false);
    setSearchQuery('');
    setSortBy('default');
    setVisibleCount(PAGE_SIZE);
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = projects.filter((project) => {
      if (selectedIndustries.length > 0 && !selectedIndustries.includes(project.industry)) {
        return false;
      }
      if (ukOnly && !project.country.toLowerCase().includes('united kingdom')) {
        return false;
      }
      if (q) {
        const hay = `${project.domain} ${project.title} ${project.industry} ${project.country} ${project.projectType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'az') {
      return [...filtered].sort((a, b) => a.domain.localeCompare(b.domain));
    }
    if (sortBy === 'za') {
      return [...filtered].sort((a, b) => b.domain.localeCompare(a.domain));
    }
    return filtered;
  }, [projects, selectedIndustries, ukOnly, searchQuery, sortBy]);

  const displayedProjects =
    viewMode === 'table' ? filteredProjects : filteredProjects.slice(0, visibleCount);
  const hasActiveFilters =
    selectedIndustries.length > 0 || ukOnly || searchQuery.trim() !== '' || sortBy !== 'default';

  return (
    <div>
      {/* Portfolio Hero */}
      <section className="bg-slate-950 text-white border-b border-slate-800 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]} dark />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-4">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">
                Portfolio Archive · <span className="font-mono">{BRAND.experiencePeriod}</span>
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance mb-4">
                SEO Portfolio — A Decade of Organic Search Experience
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Explore SEO projects across healthcare, dental, medical, local services, and
                international business websites.
              </p>
            </div>

            {/* Verified Counters */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-4">
              <div className="border border-slate-800 bg-slate-900 rounded-xl p-4">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  10 Years
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Professional SEO Experience ({BRAND.experiencePeriod})
                </p>
              </div>
              <div className="border border-slate-800 bg-slate-900 rounded-xl p-4">
                <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  {projects.length}
                </p>
                <p className="text-xs text-slate-400 mt-1">Website Projects Listed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Controls */}
      <section className="bg-white border-b border-slate-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
          {/* Interactive Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedIndustries([]);
                setUkOnly(false);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                selectedIndustries.length === 0 && !ukOnly
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              All Projects ({projects.length})
            </button>

            {INDUSTRY_FILTERS.map((industry) => {
              const active = selectedIndustries.includes(industry);
              const count = projects.filter((p) => p.industry === industry).length;
              return (
                <button
                  key={industry}
                  type="button"
                  onClick={() => toggleIndustry(industry)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {industry} ({count})
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setVisibleCount(PAGE_SIZE);
                setUkOnly((prev) => !prev);
              }}
              aria-pressed={ukOnly}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                ukOnly
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              UK Projects
            </button>
          </div>

          {/* Search, Sort, View Mode, Clear */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <div className="relative flex-1 min-w-[220px] max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder="Search by website domain or industry..."
                  aria-label="Search portfolio projects by domain"
                  className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'default' | 'az' | 'za')}
                aria-label="Sort portfolio projects"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="default">Sort: Portfolio Order</option>
                <option value="az">Domain: A to Z</option>
                <option value="za">Domain: Z to A</option>
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear Filters
                </button>
              )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4">
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                Showing {displayedProjects.length} of {filteredProjects.length}
              </span>
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    viewMode === 'table'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" />
                  Table
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-slate-50 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
                No matching projects found
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Try clearing your industry filters or adjusting your domain search.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedProjects.map((project) => (
                  <article
                    key={project.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
                  >
                    <div>
                      <p className="text-xs text-slate-500 mb-2">
                        {project.industry} <span aria-hidden="true">·</span> {project.country}
                      </p>
                      <h2 className="font-display text-lg font-bold text-slate-900 break-words mb-1">
                        {project.domain}
                      </h2>
                      <p className="text-xs font-medium text-blue-700 mb-3">
                        {project.projectType}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {project.description}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed mb-5">
                        Focus: {project.seoFocus.join(' · ')}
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
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap"
                      >
                        View Website
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              {visibleCount < filteredProjects.length && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="px-6 py-3 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    Load More Projects ({filteredProjects.length - visibleCount} remaining)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredProjects.length)}
                    className="px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    Show All {filteredProjects.length}
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Overview Table View */
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-3.5 px-4">#</th>
                      <th className="py-3.5 px-4">Website</th>
                      <th className="py-3.5 px-4">Industry</th>
                      <th className="py-3.5 px-4">Market</th>
                      <th className="py-3.5 px-4">SEO Focus</th>
                      <th className="py-3.5 px-4 text-right">Case Study</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {displayedProjects.map((project, idx) => (
                      <tr key={project.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4 font-mono text-xs text-slate-500 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900">{project.domain}</div>
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-blue-700 mt-0.5"
                          >
                            Visit Website
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                          {project.industry}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                          {project.country}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs">
                          {project.seoFocus.join(', ')}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <Link
                            to={`/case-studies/${project.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                          >
                            View Case Study
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Portfolio Bottom Consultation Bar */}
          <div className="mt-14 bg-slate-950 text-white rounded-2xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-white mb-2">
                Looking for SEO Support in Healthcare, Dental, or Local Services?
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl">
                Discuss your website goals directly with {BRAND.fullName} and receive a practical
                roadmap tailored to your market.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors whitespace-nowrap"
              >
                Request Consultation
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hello Surya, I reviewed your SEO portfolio and would like to discuss my website.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-600 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
