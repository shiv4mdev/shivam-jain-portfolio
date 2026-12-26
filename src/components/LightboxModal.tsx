import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { PortfolioProject } from '../data/projects';
import { EASE_DECK } from './MotionPrimitives';

interface LightboxModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function LightboxModal({ project, onClose, onPrev, onNext }: LightboxModalProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: EASE_DECK }}
            className="deck-sheet relative w-full max-w-4xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy shadow hover:bg-navy hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative overflow-hidden rounded-xl bg-navy-deep/5">
              {project.mediaType === 'video' ? (
                <video
                  src={project.src}
                  poster={project.poster}
                  controls
                  playsInline
                  className="max-h-[65vh] w-full bg-navy-deep object-contain"
                />
              ) : (
                <img
                  src={project.src}
                  alt={project.title}
                  className="max-h-[65vh] w-full object-contain"
                />
              )}

              {onPrev && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-navy hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}
              {onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-navy hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 id="lightbox-title" className="font-display text-xl font-bold text-navy">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-navy-muted">{project.description}</p>
              </div>
              {project.tools && project.tools.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-skydeck-tile px-3 py-1 text-xs font-semibold text-navy"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
