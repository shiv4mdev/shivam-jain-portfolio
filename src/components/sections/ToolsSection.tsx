import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { TOOLS, type ToolItem } from '../../data/site';
import { BrushSwoosh, SparkleCluster, WaveBottomRight } from '../Decorations';
import { EASE_DECK, Reveal, TextReveal } from '../MotionPrimitives';

/** Custom clean vector icon tiles styled harmoniously with the reference's palette (no purple gradients!) */
function ToolBadgeIcon({ id }: { id: ToolItem['id'] }) {
  if (id === 'capcut') {
    return (
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0A2656] to-[#133C7A] text-white shadow-tile transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2">
        {/* Stylized CapCut-inspired scissor/clip mark */}
        <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none" aria-hidden="true">
          <path
            d="M8 12.5L26.5 22L8 27.5"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M32 12.5L13.5 22L32 27.5"
            stroke="#9FC4F2"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (id === 'canva') {
    return (
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#20B8CD] via-[#1B8AC2] to-[#1659A8] text-white shadow-tile transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
        <span className="select-none font-script text-[2.35rem] leading-none text-white">
          C
        </span>
      </div>
    );
  }

  // Adobe Express — crisp navy-to-royal-blue tile (explicitly NO purple gradients)
  return (
    <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0A2656] via-[#1659A8] to-[#2B7BD6] text-white shadow-tile transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2">
      <span className="select-none font-display text-2xl font-extrabold tracking-tight text-white">
        Ex
      </span>
      <span
        aria-hidden="true"
        className="absolute right-2 top-2 h-2 w-2 rounded-full bg-skydeck-tint"
      />
    </div>
  );
}

export function ToolsSection() {
  const [selectedId, setSelectedId] = useState<ToolItem['id']>('capcut');
  const reduced = useReducedMotion();
  const activeTool = TOOLS.find((t) => t.id === selectedId) ?? TOOLS[0];

  return (
    <Reveal delay={0.1} className="h-full">
      <section
        id="tools"
        aria-labelledby="tools-heading"
        className="deck-sheet flex h-full flex-col justify-between px-6 py-8 sm:px-9 sm:py-9"
      >
        {/* Bottom-right layered wave mirroring reference "My Skills" card */}
        <div className="pointer-events-none absolute bottom-0 right-0 h-28 w-44 sm:h-32 sm:w-52">
          <WaveBottomRight className="h-full w-full" />
        </div>

        {/* Top-right sparkle cluster */}
        <SparkleCluster className="absolute right-5 top-4 hidden sm:block" />

        <div className="relative z-10 grid h-full grid-cols-1 items-center gap-7 sm:grid-cols-[1.45fr_auto_0.9fr]">
          {/* Left: Heading + 3 interactive tool badges */}
          <div className="flex flex-col">
            <h2
              id="tools-heading"
              className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-[2.1rem]"
            >
              <TextReveal>Tools I Use</TextReveal>
            </h2>

            <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4" role="tablist" aria-label="Editing tools">
              {TOOLS.map((tool) => {
                const isSelected = tool.id === selectedId;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(tool.id)}
                    onMouseEnter={() => setSelectedId(tool.id)}
                    className={`group flex flex-col items-center rounded-2xl px-2 py-3.5 text-center transition-all duration-200 focus-visible:outline-2 ${
                      isSelected
                        ? 'bg-white/90 shadow-tile ring-2 ring-cobalt/35 -translate-y-1'
                        : 'bg-white/45 hover:bg-white/75 hover:-translate-y-0.5'
                    }`}
                  >
                    <ToolBadgeIcon id={tool.id} />
                    <span className="mt-3 font-display text-xs font-bold leading-tight text-navy sm:text-[13px]">
                      {tool.name}
                    </span>
                    <span className="mt-0.5 hidden text-[10.5px] font-medium text-navy-muted sm:block">
                      {tool.category}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Smooth detail strip for active tool */}
            <div className="mt-4 min-h-[54px] rounded-xl border border-white/85 bg-white/65 px-4 py-2.5 backdrop-blur-sm">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeTool.id}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_DECK }}
                  className="text-xs leading-relaxed text-navy-soft sm:text-[13px]"
                >
                  <strong className="font-semibold text-navy">{activeTool.name}:</strong>{' '}
                  {activeTool.description}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Vertical thin divider mirroring reference */}
          <div className="hidden h-44 w-[1.5px] bg-navy/25 sm:block" aria-hidden="true" />

          {/* Right stacked motto mirroring "Design / Create / Inspire" */}
          <div className="relative z-10 flex flex-col items-start sm:items-center sm:text-center">
            <div className="flex flex-row gap-3 font-display text-2xl font-extrabold leading-[1.08] tracking-tight text-navy sm:flex-col sm:gap-0 sm:text-[1.95rem]">
              <span>Edit</span>
              <span className="text-cobalt">Design</span>
              <span>Create</span>
            </div>
            <BrushSwoosh className="mt-2 h-5 w-28 text-cobalt sm:w-32" />
          </div>
        </div>
      </section>
    </Reveal>
  );
}
