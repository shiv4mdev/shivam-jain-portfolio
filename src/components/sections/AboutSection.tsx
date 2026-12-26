import { Film, Image as ImageIcon, LayoutTemplate, Youtube } from 'lucide-react';
import { SITE } from '../../data/site';
import { BurstTicks, SketchHeart, Sparkle } from '../Decorations';
import { FloatDrift, Reveal, TextReveal } from '../MotionPrimitives';

export function AboutSection() {
  return (
    <Reveal className="h-full">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="deck-sheet flex h-full flex-col justify-between px-6 py-8 sm:px-9 sm:py-9"
      >
        {/* Subtle bottom-left sky wave mirroring reference About card */}
        <svg
          viewBox="0 0 260 120"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-20 w-44"
          aria-hidden="true"
        >
          <path
            d="M0 16C48 34 86 68 148 82C194 92 224 104 260 120H0V16Z"
            fill="#A8CCF6"
            fillOpacity="0.52"
          />
          <path
            d="M0 32C46 48 86 78 144 92"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeOpacity="0.82"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 items-center gap-7 sm:grid-cols-[1.22fr_0.9fr]">
          {/* Text Column */}
          <div>
            <div className="flex items-center gap-3">
              <h2
                id="about-heading"
                className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-[2.1rem]"
              >
                <TextReveal>About Me</TextReveal>
              </h2>
              <FloatDrift amplitude={3} duration={4.5}>
                <SketchHeart className="h-7 w-7 -rotate-12 text-navy" />
              </FloatDrift>
            </div>

            <div className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-navy-soft">
              <p>
                Hi, I&apos;m <strong className="font-semibold text-navy">{SITE.name}</strong>, a
                student who enjoys turning everyday ideas into clean, engaging visual content.
              </p>
              <p>
                I focus on <strong className="font-semibold text-navy">video editing</strong>,{' '}
                <strong className="font-semibold text-navy">image editing</strong>,{' '}
                <strong className="font-semibold text-navy">
                  shop and business promotional posters
                </strong>
                , <strong className="font-semibold text-navy">YouTube thumbnails</strong>, and
                creative visual designs that look sharp and communicate clearly.
              </p>
            </div>

            <p className="mt-5 font-script text-[1.95rem] leading-tight text-cobalt sm:text-[2.15rem]">
              Let&apos;s create something amazing!
            </p>
          </div>

          {/* Right Arch Visual — reproduces reference's arch frame with crisp graphic composition (NO portrait/photo) */}
          <div className="relative mx-auto flex w-full max-w-[230px] items-center justify-center sm:max-w-[240px]">
            <BurstTicks className="pointer-events-none absolute -right-2 -top-4 h-7 w-7 text-cobalt/75" />

            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-full rounded-b-[28px] border-[5px] border-white bg-gradient-to-b from-[#d8e9fd] via-[#bdd8fa] to-[#1659a8] p-5 shadow-sheet">
              {/* Soft inner arcs */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-white/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-8 top-6 h-24 w-24 rounded-full bg-white/25"
              />

              <div className="relative flex h-full flex-col items-center justify-center text-center">
                <Sparkle className="absolute left-2 top-3 h-4 w-4 text-navy/70" />
                <Sparkle className="absolute right-3 top-10 h-3 w-3 text-white" />

                <span className="font-display text-[3.8rem] font-extrabold leading-none tracking-[-0.06em] text-navy drop-shadow-[0_6px_14px_rgba(255,255,255,0.45)]">
                  {SITE.initials}
                </span>
                <span className="mt-1 rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-navy shadow-sm">
                  Visual Creator
                </span>

                {/* Mini craft icon grid */}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-navy shadow-sm"
                    title="Video Editing"
                  >
                    <Film className="h-4 w-4" />
                  </span>
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-cobalt shadow-sm"
                    title="Image Editing"
                  >
                    <ImageIcon className="h-4 w-4" />
                  </span>
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-cobalt shadow-sm"
                    title="Shop Posters"
                  >
                    <LayoutTemplate className="h-4 w-4" />
                  </span>
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-navy shadow-sm"
                    title="YouTube Thumbnails"
                  >
                    <Youtube className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
