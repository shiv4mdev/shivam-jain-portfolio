import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SparkleCluster, WaveBottomRight, WaveTopRight } from '../components/Decorations';
import { SITE } from '../data/site';

export function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = `Privacy Policy — ${SITE.name}`;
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
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Privacy Policy
              </h1>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-muted">
                Last updated: {SITE.lastUpdated}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6 rounded-2xl border border-white/85 bg-white/75 p-6 text-sm leading-relaxed text-navy-soft backdrop-blur-sm sm:p-8 sm:text-[15px]">
            <section>
              <h2 className="font-display text-lg font-bold text-navy">1. Overview</h2>
              <p className="mt-2">
                This website is the personal creative portfolio of {SITE.name}. Your privacy matters,
                and this site is kept simple and transparent. It does not require accounts, logins,
                or payments to browse.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy">2. Information You Share</h2>
              <p className="mt-2">
                This website does not store form submissions on a backend server or database. When
                you use the message composer or click the email link, your own email app opens with
                a draft addressed to{' '}
                <a href={SITE.mailtoUrl} className="font-semibold text-cobalt hover:underline">
                  {SITE.email}
                </a>
                . Any information you choose to send is received directly by email so I can reply to
                your inquiry.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy">
                3. Cookies &amp; Analytics
              </h2>
              <p className="mt-2">
                This portfolio does not set advertising cookies or run third-party marketing
                trackers. Hosting providers may collect standard technical server logs (such as IP
                address, browser type, and request time) to keep the site reliable and secure.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy">
                4. External Links &amp; Fonts
              </h2>
              <p className="mt-2">
                This site links to Instagram (
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-cobalt hover:underline"
                >
                  {SITE.instagramHandle}
                </a>
                ) and loads typography from Google Fonts. Those external services operate under
                their own privacy policies once you interact with them.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy">5. Contact</h2>
              <p className="mt-2">
                If you have any questions about this Privacy Policy, you can contact {SITE.name} at{' '}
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
