import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  Image as ImageIcon,
  LayoutTemplate,
  Youtube,
} from 'lucide-react';
import { useState } from 'react';
import { SERVICES, type ServiceItem } from '../../data/site';
import { BurstTicks, WaveBottomLeft } from '../Decorations';
import { EASE_DECK, Reveal, TextReveal } from '../MotionPrimitives';

interface ServicesSectionProps {
  onInquireService: (serviceTitle: string) => void;
}

function ServiceIcon({ id }: { id: ServiceItem['id'] }) {
  const iconClass = 'h-7 w-7 text-navy transition-colors duration-300 group-hover:text-white';
  switch (id) {
    case 'video-editing':
      return <Clapperboard className={iconClass} strokeWidth={1.9} />;
    case 'image-editing':
      return <ImageIcon className={iconClass} strokeWidth={1.9} />;
    case 'business-posters':
      return <LayoutTemplate className={iconClass} strokeWidth={1.9} />;
    case 'youtube-thumbnails':
      return <Youtube className={iconClass} strokeWidth={1.9} />;
  }
}

export function ServicesSection({ onInquireService }: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState<ServiceItem['id']>(SERVICES[0].id);
  const reduced = useReducedMotion();
  const activeService = SERVICES.find((s) => s.id === activeServiceId) ?? SERVICES[0];

  return (
    <Reveal>
      <section
        id="services"
        aria-labelledby="services-heading"
        className="deck-sheet px-6 py-8 sm:px-10 sm:py-10"
      >
        {/* Top-right burst ticks mirroring reference Services slide */}
        <BurstTicks className="pointer-events-none absolute right-6 top-6 h-8 w-8 text-navy sm:right-8 sm:top-7 sm:h-9 sm:w-9" />

        {/* Bottom-left layered wave mirroring reference Services slide */}
        <div className="pointer-events-none absolute bottom-0 left-0 h-28 w-52 sm:h-36 sm:w-72">
          <WaveBottomLeft className="h-full w-full" />
        </div>

        <div className="relative z-10">
          {/* Heading + horizontal rule mirroring reference */}
          <div className="flex flex-wrap items-center gap-4">
            <h2
              id="services-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-[2.2rem]"
            >
              <TextReveal>Services</TextReveal>
            </h2>
            <span className="h-[1.5px] w-16 rounded-full bg-navy/60 sm:w-24" aria-hidden="true" />
          </div>

          <p className="mt-2 max-w-2xl text-sm text-navy-muted sm:text-[15px]">
            Select any service tile to see what&apos;s included and start a quick inquiry.
          </p>

          {/* 4 soft light-blue rounded-square tiles directly echoing reference Services card */}
          <div
            className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4"
            role="tablist"
            aria-label="Creative services"
          >
            {SERVICES.map((service, index) => {
              const isActive = service.id === activeServiceId;
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveServiceId(service.id)}
                  initial={reduced ? undefined : { opacity: 0, y: 18 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.07, ease: EASE_DECK }}
                  whileHover={reduced ? undefined : { y: -5 }}
                  whileTap={reduced ? undefined : { scale: 0.98 }}
                  className={`group flex min-h-[152px] flex-col items-center justify-center rounded-tile border px-4 py-6 text-center transition-all duration-300 sm:min-h-[172px] ${
                    isActive
                      ? 'border-cobalt/40 bg-gradient-to-b from-white to-[#d6e8fd] shadow-sheet-hover ring-2 ring-cobalt/30'
                      : 'border-white/75 bg-skydeck-tile/90 shadow-sm hover:border-white hover:bg-[#dcebfa] hover:shadow-tile'
                  }`}
                >
                  <span
                    className={`mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ${
                      isActive
                        ? 'bg-navy text-white shadow-tile [&_svg]:text-white'
                        : 'bg-white/75 text-navy group-hover:bg-navy'
                    }`}
                  >
                    <ServiceIcon id={service.id} />
                  </span>
                  <span className="whitespace-pre-line font-display text-sm font-bold leading-snug text-navy sm:text-[15.5px]">
                    {service.shortTitle}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive service detail drawer card */}
          <div className="mt-6 rounded-2xl border border-white/90 bg-white/80 p-5 shadow-sm backdrop-blur-sm sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_DECK }}
                className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="max-w-2xl">
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-navy">
                    {activeService.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-soft">
                    {activeService.summary}
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeService.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-[13px] font-medium text-navy-soft"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex shrink-0 flex-col items-start lg:items-end">
                  <button
                    type="button"
                    onClick={() => onInquireService(activeService.title)}
                    className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-pill transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt"
                  >
                    <span>Ask About This</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
