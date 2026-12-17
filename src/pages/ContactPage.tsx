import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { useAppData } from '../context/AppDataContext';
import { ContactSubmissionInput } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbSchema, getOrigin, usePageSeo } from '../utils/seo';

const SERVICE_OPTIONS = [
  'Technical SEO',
  'On-Page SEO',
  'Off-Page SEO',
  'Local SEO',
  'Google Business Profile Optimization',
  'Healthcare SEO',
  'Dental SEO',
  'SEO Audit',
  'Keyword Research & SEO Strategy',
  'SEO Content Strategy',
  'AEO — Answer Engine Optimization',
  'GEO — Generative Engine Optimization',
  'AI Search Visibility Optimization',
  'Comprehensive Organic Growth Retainer',
];

const BUDGET_OPTIONS = [
  'Prefer to discuss on call',
  'Under $500 / ₹40,000 per month',
  '$500 – $1,000 / ₹40,000 – ₹80,000 per month',
  '$1,000 – $2,500 / £800 – £2,000 per month',
  '$2,500+ / £2,000+ per month',
  'One-time SEO Audit',
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const { submitContactForm } = useAppData();

  const initialService = searchParams.get('service') || 'Technical SEO';

  const [form, setForm] = useState<ContactSubmissionInput>({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    websiteUrl: '',
    country: '',
    serviceRequired: SERVICE_OPTIONS.includes(initialService)
      ? initialService
      : 'Comprehensive Organic Growth Retainer',
    monthlyBudget: '',
    projectDescription: '',
    consentAccepted: false,
    websiteHoneypot: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<{
    submissionId: string;
    emailNotificationSent: boolean;
    notificationMessage: string;
  } | null>(null);

  const jsonLd = useMemo(() => {
    const origin = getOrigin();
    return buildBreadcrumbSchema(origin, [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]);
  }, []);

  usePageSeo({
    title: `Contact Surya Kanta Dasgupta | ${BRAND.brandName}`,
    description:
      'Discuss SEO, Local SEO, Healthcare & Dental SEO, AEO, or GEO with Surya Kanta Dasgupta. Call +91 9804249049, message on WhatsApp, or submit an enquiry.',
    canonicalPath: '/contact',
    jsonLd,
  });

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 20) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number (with country code).';
    }
    if (form.websiteUrl.trim()) {
      const urlVal = form.websiteUrl.trim();
      if (!/^https?:\/\/.+\..+/i.test(urlVal) && !/^[a-z0-9.-]+\.[a-z]{2,}/i.test(urlVal)) {
        nextErrors.websiteUrl = 'Please enter a valid website URL (e.g., https://example.com).';
      }
    }
    if (form.country.trim().length < 2) {
      nextErrors.country = 'Please specify your target country or market.';
    }
    if (!form.serviceRequired.trim()) {
      nextErrors.serviceRequired = 'Please select an SEO service.';
    }
    if (form.projectDescription.trim().length < 10) {
      nextErrors.projectDescription =
        'Please share a brief overview of your website and goals (at least 10 characters).';
    }
    if (!form.consentAccepted) {
      nextErrors.consentAccepted = 'Please confirm consent so we can respond to your enquiry.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    const normalizedUrl =
      form.websiteUrl.trim() && !/^https?:\/\//i.test(form.websiteUrl.trim())
        ? `https://${form.websiteUrl.trim()}`
        : form.websiteUrl.trim();

    setSubmitting(true);
    try {
      const res = await submitContactForm({
        ...form,
        websiteUrl: normalizedUrl,
      });
      setSubmitResult({
        submissionId: res.submissionId,
        emailNotificationSent: res.emailNotificationSent,
        notificationMessage: res.notificationMessage,
      });
      setForm({
        fullName: '',
        businessName: '',
        email: '',
        phone: '',
        websiteUrl: '',
        country: '',
        serviceRequired: 'Technical SEO',
        monthlyBudget: '',
        projectDescription: '',
        consentAccepted: false,
        websiteHoneypot: '',
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your enquiry right now. Please try WhatsApp or phone directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-950 text-white border-b border-slate-800 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} dark />
          <div className="max-w-3xl mt-4">
            <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">
              Consultation &amp; Enquiries
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance mb-4">
              Let&apos;s Discuss Your SEO Growth
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Looking to improve organic search visibility, local SEO performance, or AI search
              presence? Let&apos;s discuss your business goals.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-12 lg:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Contact Channels */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
                  Direct Channels
                </h2>
                <p className="text-xs text-slate-500">
                  Serving India, UK, USA, Australia, Canada &amp; international clients
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp ({BRAND.phoneDisplay})
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-900 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-blue-700" />
                  Call {BRAND.phoneDisplay}
                </a>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3 text-sm">
                <a
                  href={BRAND.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors"
                >
                  <span className="font-medium text-slate-800">LinkedIn Profile</span>
                  <ExternalLink className="w-4 h-4 text-slate-500" />
                </a>
                <a
                  href={BRAND.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors"
                >
                  <span className="font-medium text-slate-800">Google Business Profile</span>
                  <ExternalLink className="w-4 h-4 text-slate-500" />
                </a>
              </div>
            </div>
          </aside>

          {/* Enquiry Form */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
                Send an SEO Project Enquiry
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Every enquiry is saved securely to the database for review by {BRAND.fullName}.
              </p>

              {submitResult && (
                <div
                  role="status"
                  className="mb-6 p-5 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-950"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-sm">
                      <p className="font-semibold">
                        Enquiry Recorded (Reference ID:{' '}
                        <span className="font-mono">{submitResult.submissionId}</span>)
                      </p>
                      <p className="text-emerald-900">{submitResult.notificationMessage}</p>
                      {!submitResult.emailNotificationSent && (
                        <p className="text-xs text-emerald-800 pt-1">
                          For immediate response, you can also message directly on{' '}
                          <a
                            href={buildWhatsAppUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline font-semibold"
                          >
                            WhatsApp ({BRAND.phoneDisplay})
                          </a>
                          .
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-xl border border-red-200 bg-red-50 text-red-900 flex items-start gap-3 text-sm"
                >
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Spam honeypot (hidden from human users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="websiteHoneypot">Leave blank</label>
                  <input
                    id="websiteHoneypot"
                    name="websiteHoneypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.websiteHoneypot}
                    onChange={(e) => setForm({ ...form, websiteHoneypot: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Business Name
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Phone / WhatsApp Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="+44 / +91 ..."
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="websiteUrl"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Website URL
                    </label>
                    <input
                      id="websiteUrl"
                      type="url"
                      placeholder="https://yourwebsite.com"
                      value={form.websiteUrl}
                      onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
                      aria-invalid={Boolean(errors.websiteUrl)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {errors.websiteUrl && (
                      <p className="text-xs text-red-600 mt-1">{errors.websiteUrl}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="country"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Country / Target Market <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="country"
                      type="text"
                      required
                      placeholder="e.g., United Kingdom, India, USA"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      aria-invalid={Boolean(errors.country)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {errors.country && (
                      <p className="text-xs text-red-600 mt-1">{errors.country}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Service Required <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="serviceRequired"
                      value={form.serviceRequired}
                      onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="monthlyBudget"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Monthly SEO Budget (Optional)
                    </label>
                    <select
                      id="monthlyBudget"
                      value={form.monthlyBudget}
                      onChange={(e) => setForm({ ...form, monthlyBudget: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="">Select budget range (optional)</option>
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="projectDescription"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Project Description <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="projectDescription"
                    rows={4}
                    required
                    placeholder="Share your website goals, target locations, and current search challenges..."
                    value={form.projectDescription}
                    onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                    aria-invalid={Boolean(errors.projectDescription)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {errors.projectDescription && (
                    <p className="text-xs text-red-600 mt-1">{errors.projectDescription}</p>
                  )}
                </div>

                <div>
                  <label className="inline-flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consentAccepted}
                      onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      I consent to having my submitted details stored so {BRAND.fullName} can
                      review and respond to my SEO enquiry in accordance with the{' '}
                      <Link to="/privacy-policy" className="text-blue-700 underline">
                        Privacy Policy
                      </Link>
                      . <span className="text-red-600">*</span>
                    </span>
                  </label>
                  {errors.consentAccepted && (
                    <p className="text-xs text-red-600 mt-1">{errors.consentAccepted}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60 transition-colors"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting Enquiry...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit SEO Enquiry
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
