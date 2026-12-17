import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { BRAND } from '../data/brand';

interface PortraitFrameProps {
  portraitUrl?: string;
  compact?: boolean;
}

export function PortraitFrame({ portraitUrl, compact = false }: PortraitFrameProps) {
  const [imgError, setImgError] = useState(false);
  const hasPortrait = Boolean(portraitUrl && portraitUrl.trim().length > 0 && !imgError);

  return (
    <div
      className={`relative rounded-2xl border border-slate-700/80 bg-slate-900/90 p-3 sm:p-4 ${
        compact ? 'max-w-[400px] mx-auto w-full' : 'w-full'
      }`}
    >
      <div className="relative overflow-hidden rounded-xl bg-slate-800 aspect-[4/5] w-full">
        {hasPortrait ? (
          <img
            src={portraitUrl}
            alt="Surya Kanta Dasgupta — SEO Expert Surya"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Personal Brand Identity</span>
              <span className="font-mono tabular-nums">2016–2026</span>
            </div>

            <div className="my-auto py-8 text-center">
              <div className="w-24 h-24 mx-auto rounded-2xl border border-blue-500/40 bg-blue-950/60 flex items-center justify-center mb-5">
                <span className="font-display text-2xl font-bold tracking-tight text-white">
                  SKD
                </span>
              </div>
              <p className="font-display text-xl font-bold text-white tracking-tight">
                {BRAND.fullName}
              </p>
              <p className="text-sm text-blue-300 mt-1">{BRAND.brandName}</p>
              <p className="text-xs text-slate-400 mt-3 max-w-xs mx-auto leading-relaxed">
                Upload your professional headshot in the Admin panel to display your real portrait
                here without alteration.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>{BRAND.employer}</span>
              <a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-300 hover:text-white transition-colors"
              >
                LinkedIn
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Restraint-compliant factual caption strip */}
      <div className="mt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
        <span className="font-medium text-white">{BRAND.fullName}</span>
        <span className="text-slate-400">
          {BRAND.employer} · <span className="font-mono tabular-nums">{BRAND.experiencePeriod}</span>
        </span>
      </div>
    </div>
  );
}
