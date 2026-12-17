import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { BRAND } from '../data/brand';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageSeo } from '../utils/seo';

export function PrivacyPolicyPage() {
  usePageSeo({
    title: `Privacy Policy | ${BRAND.brandName}`,
    description: `Privacy policy explaining how ${BRAND.brandName} handles contact enquiry details and website analytics.`,
    canonicalPath: '/privacy-policy',
  });

  return (
    <div className="py-12 lg:py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 mb-8">Last updated: December 2026</p>

        <div className="space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              1. Information Collected
            </h2>
            <p>
              When you submit a consultation enquiry on {BRAND.brandName} ({BRAND.fullName}), we
              collect only the details you voluntarily provide: your name, business name, email
              address, phone number, website URL, country, requested service, optional budget range,
              and project description.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              2. How Your Information Is Used
            </h2>
            <p>
              Submitted contact details are used solely to review your SEO enquiry, prepare relevant
              consultation notes, and respond to your business request. We do not sell, rent, or
              distribute enquiry data to third-party lead brokers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              3. Data Storage &amp; Access Control
            </h2>
            <p>
              Enquiries are stored securely in an access-restricted database accessible only to the
              authenticated site administrator. You may request review, correction, or deletion of
              your enquiry data at any time via phone ({BRAND.phoneDisplay}) or our contact page.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              4. External Links
            </h2>
            <p>
              Portfolio cards and case studies include external links to client and reference
              websites. We are not responsible for the privacy practices or content of third-party
              websites.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  usePageSeo({
    title: `Terms & Conditions | ${BRAND.brandName}`,
    description: `Terms and conditions governing use of the ${BRAND.brandName} personal portfolio and consultation website.`,
    canonicalPath: '/terms',
  });

  return (
    <div className="py-12 lg:py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]} />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-slate-500 mb-8">Last updated: December 2026</p>

        <div className="space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              1. Informational Purpose
            </h2>
            <p>
              This website presents the professional SEO portfolio, service specifications, and
              personal branding of {BRAND.fullName} ({BRAND.brandName}). Content on this site does
              not constitute a binding service contract until mutually agreed in writing.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              2. Search Engine &amp; AI Visibility Disclaimers
            </h2>
            <p>
              Search engine rankings, organic impressions, and AI search citations depend on
              third-party search algorithms, competitive landscapes, and client implementation. We do
              not promise guaranteed #1 search rankings or guaranteed AI citations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              3. Portfolio References
            </h2>
            <p>
              External domains showcased in the portfolio reflect SEO projects worked on between{' '}
              {BRAND.experiencePeriod}. Trademarks and domain names remain the property of their
              respective owners.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  usePageSeo({
    title: `Page Not Found | ${BRAND.brandName}`,
    description: 'The requested page could not be found.',
    canonicalPath: '/404',
    noindex: true,
  });

  return (
    <div className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        <p className="font-mono text-sm font-semibold text-blue-700 mb-2">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-slate-600 mb-8 leading-relaxed">
          The URL you visited does not exist or may have moved. Explore the SEO portfolio, service
          specifications, or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            View Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
