import { Link } from 'react-router-dom';
import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { useAppData } from '../context/AppDataContext';

export function Footer() {
  const { siteSettings } = useAppData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <Link to="/" className="font-display text-xl font-bold text-white tracking-tight">
                {BRAND.brandName}
              </Link>
              <p className="text-sm text-slate-400 mt-1">{BRAND.fullName}</p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              SEO Specialist &amp; Organic Growth Strategist ({BRAND.experiencePeriod}). Helping
              healthcare clinics, dental practices, local service businesses, and international
              companies strengthen organic and AI search visibility.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-600 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Consultation
              </a>
              <a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 border border-slate-700 rounded-lg hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap"
              >
                LinkedIn
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Surya
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors">
                  SEO Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-slate-400 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-slate-400 hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">SEO Capabilities</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services#technical-seo" className="text-slate-400 hover:text-white transition-colors">
                  Technical SEO &amp; Audits
                </Link>
              </li>
              <li>
                <Link to="/services#local-seo" className="text-slate-400 hover:text-white transition-colors">
                  Local SEO &amp; GBP Optimization
                </Link>
              </li>
              <li>
                <Link to="/services#healthcare-seo" className="text-slate-400 hover:text-white transition-colors">
                  Healthcare &amp; Medical SEO
                </Link>
              </li>
              <li>
                <Link to="/services#dental-seo" className="text-slate-400 hover:text-white transition-colors">
                  Dental Clinic SEO
                </Link>
              </li>
              <li>
                <Link to="/services#aeo" className="text-slate-400 hover:text-white transition-colors">
                  AEO — Answer Engine Optimization
                </Link>
              </li>
              <li>
                <Link to="/services#geo" className="text-slate-400 hover:text-white transition-colors">
                  GEO — Generative Engine Optimization
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Direct Links */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white mb-4">Direct Contact</h2>
            <div className="space-y-2.5 text-sm">
              <div>
                <span className="block text-xs text-slate-500">Phone &amp; WhatsApp</span>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-400" />
                  {BRAND.phoneDisplay}
                </a>
              </div>
              <div>
                <span className="block text-xs text-slate-500">Business Email</span>
                {siteSettings.businessEmail ? (
                  <a
                    href={`mailto:${siteSettings.businessEmail}`}
                    className="text-slate-200 hover:text-white transition-colors break-all"
                  >
                    {siteSettings.businessEmail}
                  </a>
                ) : (
                  <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                    Send enquiry via Contact Form
                  </Link>
                )}
              </div>
              <div>
                <span className="block text-xs text-slate-500">Verified Profiles</span>
                <div className="flex flex-col gap-1.5 mt-1">
                  <a
                    href={BRAND.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                  >
                    LinkedIn Profile
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={BRAND.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                  >
                    Google Business Profile
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} {BRAND.brandName} ({BRAND.fullName}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/admin" className="hover:text-slate-300 transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
