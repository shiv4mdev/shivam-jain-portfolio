import { Check, Copy, Heart, Instagram, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { SITE } from '../../data/site';
import {
  BrushSwoosh,
  SketchHeart,
  Sparkle,
  SparkleCluster,
  WaveBottomRight,
} from '../Decorations';
import { FloatDrift, Reveal, TextReveal } from '../MotionPrimitives';

interface ContactSectionProps {
  onOpenInquiry: () => void;
}

export function ContactSection({ onOpenInquiry }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: user can still click mailto directly
    }
  };

  return (
    <Reveal>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="deck-sheet px-6 py-10 sm:px-12 sm:py-14"
      >
        {/* Top-right sparkle cluster mirroring reference "Let's Work Together!" card */}
        <SparkleCluster className="absolute right-6 top-5 hidden sm:block sm:right-8 sm:top-6" />

        {/* Bottom-right deep layered wave + sketched white heart mirroring reference */}
        <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-56 sm:h-44 sm:w-80">
          <WaveBottomRight deep className="h-full w-full" />
          <FloatDrift
            amplitude={4}
            duration={4.6}
            className="absolute bottom-5 right-6 sm:bottom-7 sm:right-10"
          >
            <SketchHeart className="h-10 w-10 rotate-6 text-white/95 sm:h-12 sm:w-12" />
          </FloatDrift>
        </div>

        <div className="relative z-10 grid grid-cols-1 items-center gap-9 md:grid-cols-[1.08fr_auto_1fr] md:gap-10">
          {/* Left column — Exact visual echo of reference "Let's Work Together!" + swoosh */}
          <div>
            <h2
              id="contact-heading"
              className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-navy sm:text-[3.1rem]"
            >
              <TextReveal>Let&apos;s Work</TextReveal>
              <br />
              <span className="text-cobalt">
                <TextReveal delay={0.12}>Together!</TextReveal>
              </span>
            </h2>

            <div className="mt-2 flex items-center gap-2">
              <BrushSwoosh className="h-6 w-44 text-cobalt sm:w-52" />
              <Sparkle className="h-4 w-4 text-navy" />
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-soft sm:text-[15px]">
              Have an idea for a video edit, poster, image edit, or YouTube thumbnail? Feel free to
              reach out anytime.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-pill transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt"
              >
                <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Send a Message</span>
              </button>
            </div>

            <p className="mt-8 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-navy-soft">
              <span>Thank you for visiting</span>
              <Heart className="h-3 w-3 fill-navy text-navy" aria-hidden="true" />
            </p>
          </div>

          {/* Vertical thin divider mirroring reference */}
          <div className="hidden h-44 w-[1.5px] bg-navy/25 md:block" aria-hidden="true" />

          {/* Right column — Circular navy icon badges matching reference */}
          <div className="flex flex-col gap-4 pb-6 md:pb-10">
            {/* Email Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SITE.mailtoUrl}
                className="group flex flex-1 items-center gap-3.5 rounded-2xl border border-white/85 bg-white/75 px-4 py-3.5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-tile"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-transform duration-200 group-hover:scale-110 group-hover:bg-cobalt">
                  <Mail className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy-muted">
                    Email
                  </span>
                  <span className="block break-all text-sm font-bold text-navy sm:text-[15px]">
                    {SITE.email}
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-[68px] shrink-0 items-center justify-center gap-1.5 rounded-2xl border border-white/85 bg-white/75 px-4 text-xs font-bold text-navy shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-cobalt"
              >
                {copied ? <Check className="h-4 w-4 text-cobalt" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Instagram Row */}
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-2xl border border-white/85 bg-white/75 px-4 py-3.5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-tile"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-transform duration-200 group-hover:scale-110 group-hover:bg-cobalt">
                <Instagram className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-navy-muted">
                  Instagram
                </span>
                <span className="block text-sm font-bold text-navy sm:text-[15px]">
                  {SITE.instagramHandle}
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
