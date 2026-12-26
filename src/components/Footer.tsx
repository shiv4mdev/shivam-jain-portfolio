import { Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE } from '../data/site';
import { Sparkle } from './Decorations';

export function Footer() {
  return (
    <footer className="relative z-10 mt-10 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="deck-sheet-soft flex flex-col gap-6 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy font-display text-xs font-extrabold tracking-tight text-white">
              {SITE.initials}
            </span>
            <div>
              <p className="font-display text-sm font-bold text-navy">{SITE.name}</p>
              <p className="text-xs text-navy-muted">
                {SITE.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-navy-soft">
            <a
              href={SITE.mailtoUrl}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{SITE.email}</span>
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{SITE.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-2 px-2 text-xs font-medium text-navy-muted sm:flex-row">
          <p className="inline-flex items-center gap-1.5">
            <span>&copy; {SITE.year} {SITE.name}.</span>
            <Sparkle className="h-3 w-3 text-cobalt" />
            <span>Made with care.</span>
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-navy">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-navy">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
