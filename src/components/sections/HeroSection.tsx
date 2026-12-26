import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Instagram, Mail, Play } from 'lucide-react';
import { useRef } from 'react';
import { SITE } from '../../data/site';
import {
  SketchHeart,
  Sparkle,
  SparkleCluster,
  WaveBottomLeft,
  WaveTopRight,
} from '../Decorations';
import { EASE_DECK, FloatDrift, TextReveal } from '../MotionPrimitives';

interface HeroSectionProps {
  onExploreWork: () => void;
  onContactClick: () => void;
}

export function HeroSection({ onExploreWork, onContactClick }: HeroSectionProps) {
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const waveParallaxY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const titleParallaxY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Hero introduction"
      className="mx-auto max-w-6xl px-4 pt-3 sm:px-6 sm:pt-5 lg:px-8"
    >
      <motion.div
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.72, ease: EASE_DECK }}
        className="deck-sheet relative flex min-h-[500px] flex-col justify-between px-6 py-8 sm:min-h-[540px] sm:px-10 sm:py-10 lg:px-14 lg:py-12"
      >
        {/* Top-right layered cobalt wave matching reference */}
        <motion.div
          style={reduced ? undefined : { y: waveParallaxY }}
          className="pointer-events-none absolute -right-1 -top-1 h-44 w-64 sm:h-56 sm:w-80 lg:h-64 lg:w-[27rem]"
        >
          <WaveTopRight className="h-full w-full" />
        </motion.div>

        {/* Bottom-left layered cobalt wave matching reference */}
        <div className="pointer-events-none absolute -bottom-1 -left-1 h-32 w-52 sm:h-40 sm:w-72 lg:h-44 lg:w-80">
          <WaveBottomLeft className="h-full w-full" />
        </div>

        {/* Bottom-right soft sky wave accent matching reference */}
        <svg
          viewBox="0 0 260 150"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 right-0 h-28 w-44 sm:h-36 sm:w-60"
          aria-hidden="true"
        >
          <path
            d="M260 10C214 34 186 80 124 98C78 112 36 128 0 150H260V10Z"
            fill="#A6CAF5"
            fillOpacity="0.48"
          />
          <path
            d="M260 28C220 50 192 90 132 108C92 120 54 134 22 150"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeOpacity="0.7"
          />
        </svg>

        {/* Top row metadata — mirrors reference top-left role + rule and top-right year arrow */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 sm:gap-5">
            <span className="font-display text-xs font-semibold leading-tight text-navy sm:text-sm">
              Student &amp;
              <br />
              {SITE.roleLabel}
            </span>
            <span className="h-[1.5px] w-10 rounded-full bg-navy/70 sm:w-16" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={onExploreWork}
            className="group inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 font-display text-xs font-semibold text-white backdrop-blur-[2px] transition-all duration-200 hover:bg-white/25 sm:text-sm"
          >
            <span>{SITE.year} Portfolio</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Centerpiece — giant lowercase "portfolio" + signature white script "Shivam Jain" */}
        <motion.div
          style={reduced ? undefined : { y: titleParallaxY }}
          className="relative z-10 my-10 flex flex-col items-center text-center sm:my-8"
        >
          {/* Floating sparkle cluster above right side */}
          <FloatDrift
            amplitude={6}
            duration={5.2}
            className="pointer-events-none absolute -top-10 right-[12%] hidden sm:block lg:right-[22%]"
          >
            <SparkleCluster />
          </FloatDrift>

          {/* Left standalone sparkle */}
          <FloatDrift
            amplitude={5}
            duration={4.6}
            delay={0.6}
            className="pointer-events-none absolute left-[1%] top-[44%] hidden sm:block lg:left-[4%]"
          >
            <Sparkle className="h-6 w-6 text-navy sm:h-7 sm:w-7" />
          </FloatDrift>

          <div className="relative flex w-full flex-col items-center justify-center">
            <h1 className="sr-only">
              {SITE.name} — {SITE.tagline} {SITE.subtitle}
            </h1>

            {/* Giant geometric wordmark matching reference */}
            <div
              aria-hidden="true"
              className="select-none font-display text-[clamp(3.6rem,14.8vw,10.6rem)] font-extrabold leading-[0.86] tracking-[-0.055em] text-navy drop-shadow-[0_12px_28px_rgba(10,38,86,0.14)]"
            >
              <TextReveal immediate delay={0.05}>
                {SITE.heroWordmark}
              </TextReveal>
            </div>

            {/* White signature script overlay + sketched heart */}
            <motion.div
              aria-hidden="true"
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: EASE_DECK }}
              className="pointer-events-none relative -mt-[0.58em] flex items-center justify-center sm:-mt-[0.56em]"
            >
              <span className="signature-stroke select-none whitespace-nowrap font-script text-[clamp(2.9rem,8.4vw,6.2rem)] leading-none text-white">
                {SITE.name}
              </span>
              <FloatDrift
                amplitude={4}
                duration={4.2}
                delay={0.4}
                className="ml-1 -mt-1 hidden sm:block"
              >
                <SketchHeart className="h-9 w-9 -rotate-6 text-white drop-shadow-[0_3px_10px_rgba(10,38,86,0.38)] lg:h-11 lg:w-11" />
              </FloatDrift>
            </motion.div>
          </div>

          {/* Requested Tagline + Subtitle */}
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EASE_DECK }}
            className="mt-4 max-w-xl font-display text-base font-bold tracking-tight text-navy sm:mt-5 sm:text-xl"
          >
            &ldquo;{SITE.tagline}&rdquo;
          </motion.p>
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52, ease: EASE_DECK }}
            className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-muted sm:text-[13px]"
          >
            {SITE.subtitle}
          </motion.p>

          {/* Animated Action Pills */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6, ease: EASE_DECK }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-pill transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white/80 px-6 py-3 text-sm font-semibold text-navy backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt/40 hover:bg-white"
            >
              <Mail className="h-4 w-4 text-cobalt" />
              <span>Contact Me</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom Contact Bar — directly mirrors the reference hero's horizontal icon strip */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.72, ease: EASE_DECK }}
          className="relative z-10 mx-auto mt-2 flex w-full max-w-3xl flex-col items-center justify-center gap-3 rounded-2xl bg-white/65 px-4 py-3 backdrop-blur-md sm:flex-row sm:gap-0 sm:rounded-full sm:bg-white/55 sm:px-6 sm:py-2.5"
        >
          <a
            href={SITE.mailtoUrl}
            className="group flex items-center gap-2.5 px-4 py-1 text-xs font-semibold text-navy transition-colors hover:text-cobalt sm:text-[13px]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-transform duration-200 group-hover:scale-110 group-hover:bg-cobalt">
              <Mail className="h-3.5 w-3.5" />
            </span>
            <span className="break-all sm:break-normal">{SITE.email}</span>
          </a>

          <span className="hidden h-5 w-[1.5px] bg-navy/25 sm:block" aria-hidden="true" />

          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 px-4 py-1 text-xs font-semibold text-navy transition-colors hover:text-cobalt sm:text-[13px]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-transform duration-200 group-hover:scale-110 group-hover:bg-cobalt">
              <Instagram className="h-3.5 w-3.5" />
            </span>
            <span>{SITE.instagramHandle}</span>
          </a>

          <span className="hidden h-5 w-[1.5px] bg-navy/25 sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={onExploreWork}
            className="group flex items-center gap-2.5 px-4 py-1 text-xs font-semibold text-navy transition-colors hover:text-cobalt sm:text-[13px]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-transform duration-200 group-hover:scale-110 group-hover:bg-cobalt">
              <Play className="ml-0.5 h-3 w-3 fill-current" />
            </span>
            <span>Visual Portfolio</span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
