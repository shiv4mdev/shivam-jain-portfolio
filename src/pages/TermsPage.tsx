import { ArrowLeft, FileText, Mail } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SparkleCluster, WaveBottomRight, WaveTopRight } from '../components/Decorations';
import { SITE } from '../data/site';

export function TermsPage() {
  useEffect(() => {
    document.title = `Terms & Conditions — ${SITE.name}`;
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
      <div className="deck-sheet px-6 py-8 sm:px-10 sm:py-12">
        <WaveTopRight className="pointer-events-none absolute -right-1 -top-1 h-32 w-52 opacity-75 sm:h-40 sm:w-64" />
        <WaveBottomRight className="pointer-events-none absolute bottom-0 right-0 h-28 w-44 opacity-60" />
        <SparkleCluster className="absolute right-8 top-28 hidden sm:block" />

        <div className="relative z-10">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold text-navy shadow-sm transition-all hover:bg-white hover:text-cobalt"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-white shadow-tile">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Terms &amp; Conditions
              </h1>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-muted">
                Last updated: {SITE.lastUpdated}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6 rounded-2xl border border-white/85 bg-white/75 p-6 text-sm leading-relaxed text-navy-soft backdrop-blur-sm sm:p-8 sm:text-[15px]">
            <section>
              <h2 className="font-display text-lg font-bold text-navy">1. Use of This Website</h2>
              <p className="mt-2">
                Welcome to the personal portfolio of {SITE.name}. By browsing this website, you
                agree to use it respectfully and for lawful purposes only.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy">
                2. Creative Work &amp; Ownership
              </h2>
              <p className="mt-2">
                All original designs, edits, text, and visual assets published in this portfolio
                belong to {SITE.name} unless otherwise stated. Please do not copy, redistribute, or
                claim portfolio items as your own without permission.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy">
                3. Project Inquiries &amp; Services
              </h2>
              <p className="mt-2">
                Listing a service on this site (Video Editing, Image Editing, Business &amp; Shop
                Posters, or YouTube Thumbnails) is an invitation to discuss a project, not a binding
                offer. Scope, timelines, revisions, and any pricing are agreed upon directly via
                email or Instagram before work begins.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy">4. External Links</h2>
              <p className="mt-2">
                This site includes links to third-party platforms such as Instagram. {SITE.name} is
                not responsible for the content, availability, or policies of external websites.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy">5. Updates &amp; Contact</h2>
              <p className="mt-2">
                These terms may be updated occasionally as new portfolio content is added. Questions
                can be sent directly to{' '}
                <a
                  href={SITE.mailtoUrl}
                  className="inline-flex items-center gap-1 font-semibold text-cobalt hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{SITE.email}</span>
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
