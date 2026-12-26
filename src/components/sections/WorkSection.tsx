import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Clapperboard,
  Image as ImageIcon,
  Instagram,
  LayoutTemplate,
  Play,
  Youtube,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  GALLERY_PLACEHOLDERS,
  PROJECT_CATEGORIES,
  PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../../data/projects';
import { SITE } from '../../data/site';
import { BurstTicks, Sparkle } from '../Decorations';
import { LightboxModal } from '../LightboxModal';
import { EASE_DECK, Reveal, TextReveal } from '../MotionPrimitives';

function CategoryIcon({ category }: { category: ProjectCategory }) {
  const cls = 'h-7 w-7 text-navy';
  switch (category) {
    case 'video-editing':
      return <Clapperboard className={cls} strokeWidth={1.8} />;
    case 'image-editing':
      return <ImageIcon className={cls} strokeWidth={1.8} />;
    case 'business-posters':
      return <LayoutTemplate className={cls} strokeWidth={1.8} />;
    case 'youtube-thumbnails':
      return <Youtube className={cls} strokeWidth={1.8} />;
  }
}

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const hasProjects = PROJECTS.length > 0;

  const filteredProjects: PortfolioProject[] = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const filteredPlaceholders = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_PLACEHOLDERS;
    return GALLERY_PLACEHOLDERS.filter((p) => p.id === activeCategory);
  }, [activeCategory]);

  const openProject = selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  const handleCategoryChange = (id: 'all' | ProjectCategory) => {
    setActiveCategory(id);
    setSelectedIndex(null);
  };

  return (
    <Reveal>
      <section
        id="work"
        aria-labelledby="work-heading"
        className="deck-sheet px-6 py-8 sm:px-10 sm:py-10"
      >
        {/* Top-right burst ticks mirroring reference "My Projects" slide */}
        <BurstTicks className="pointer-events-none absolute right-6 top-6 h-8 w-8 text-navy sm:right-8 sm:top-7 sm:h-9 sm:w-9" />

        {/* Subtle bottom-left sky wave mirroring reference "My Projects" */}
        <svg
          viewBox="0 0 280 120"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-20 w-48 sm:h-24 sm:w-64"
          aria-hidden="true"
        >
          <path
            d="M0 18C44 40 82 78 148 92C200 102 242 110 280 120H0V18Z"
            fill="#A6CAF5"
            fillOpacity="0.5"
          />
        </svg>

        <div className="relative z-10">
          {/* Header + filter tabs */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-4">
                <h2
                  id="work-heading"
                  className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-[2.2rem]"
                >
                  <TextReveal>My Work</TextReveal>
                </h2>
                <span className="h-[1.5px] w-14 rounded-full bg-navy/60 sm:w-20" aria-hidden="true" />
              </div>
              <p className="mt-2 max-w-xl text-sm text-navy-muted sm:text-[15px]">
                {hasProjects
                  ? 'Selected video edits, image edits, promotional posters, and thumbnails.'
                  : 'This gallery is ready for upcoming images and videos. New real work will be uploaded here soon.'}
              </p>
            </div>

            {/* Category filter pills */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter portfolio by category"
            >
              {PROJECT_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-[13px] ${
                      active
                        ? 'bg-navy text-white shadow-pill'
                        : 'bg-white/75 text-navy-soft hover:bg-white hover:text-navy'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Real Projects Grid (automatically activates when src/data/projects.ts has entries) */}
          {hasProjects ? (
            <motion.div
              layout
              className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.button
                    key={project.id}
                    layout
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: EASE_DECK }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/85 bg-white/75 p-2.5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-sheet"
                  >
                    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-skydeck-tile">
                      {project.mediaType === 'video' ? (
                        <>
                          {project.poster ? (
                            <img
                              src={project.poster}
                              alt={project.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <video
                              src={project.src}
                              muted
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          )}
                          <span className="absolute inset-0 flex items-center justify-center bg-navy/20 transition-colors group-hover:bg-navy/35">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy shadow-lg transition-transform duration-300 group-hover:scale-110">
                              <Play className="ml-0.5 h-5 w-5 fill-current" />
                            </span>
                          </span>
                        </>
                      ) : (
                        <img
                          src={project.src}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="flex items-start justify-between gap-2 px-1.5 pb-1 pt-3">
                      <div>
                        <h3 className="font-display text-sm font-bold text-navy sm:text-[15px]">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-2 text-xs text-navy-muted">
                          {project.description}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-cobalt transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* Honest Empty Gallery Layout — clearly structured, zero fake projects or fake clients */
            <div className="mt-7">
              <div
                className={`grid grid-cols-1 gap-4 sm:gap-5 ${
                  filteredPlaceholders.length === 1
                    ? 'sm:max-w-md'
                    : 'sm:grid-cols-2 lg:grid-cols-4'
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {filteredPlaceholders.map((slot, index) => (
                    <motion.div
                      key={slot.id}
                      layout
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, delay: index * 0.05, ease: EASE_DECK }}
                      className="group flex flex-col rounded-2xl border border-white/90 bg-white/70 p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-tile"
                    >
                      {/* Clean dashed showcase frame ready for future image/video */}
                      <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-cobalt/25 bg-gradient-to-br from-[#eef6ff] via-[#dcebfd] to-[#c7dffb] p-4 text-center">
                        <Sparkle className="absolute right-3 top-3 h-3.5 w-3.5 text-cobalt/55 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125" />

                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 p-3 shadow-sm transition-transform duration-300 group-hover:scale-105">
                          <CategoryIcon category={slot.id} />
                        </span>

                        <span className="mt-3 rounded-full bg-navy/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-navy-soft">
                          {slot.aspectLabel}
                        </span>
                      </div>

                      <div className="px-1.5 pb-1.5 pt-3 text-center">
                        <h3 className="font-display text-sm font-bold text-navy">
                          {slot.label}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-navy-muted">
                          {slot.hint}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Clean honest note pointing to Instagram for now */}
              <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/85 bg-white/65 px-5 py-4 backdrop-blur-sm sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                    <Sparkle className="h-4 w-4 text-skydeck-tint" />
                  </span>
                  <p className="text-xs font-medium text-navy-soft sm:text-[13.5px]">
                    Real project uploads are coming soon. You can also connect on Instagram to see
                    updates directly.
                  </p>
                </div>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt sm:text-[13px]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Follow {SITE.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Lightbox for future uploaded projects */}
        <LightboxModal
          project={openProject}
          onClose={() => setSelectedIndex(null)}
          onPrev={
            selectedIndex !== null && filteredProjects.length > 1
              ? () =>
                  setSelectedIndex(
                    (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length
                  )
              : undefined
          }
          onNext={
            selectedIndex !== null && filteredProjects.length > 1
              ? () => setSelectedIndex((selectedIndex + 1) % filteredProjects.length)
              : undefined
          }
        />
      </section>
    </Reveal>
  );
}
