import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS, SITE } from '../data/site';
import { Sparkle } from './Decorations';
import { EASE_DECK } from './MotionPrimitives';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const location = useLocation();
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveId('');
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.15, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#eef6ff]/90 backdrop-blur-md border-b border-white/80 shadow-[0_10px_28px_-18px_rgba(10,38,86,0.22)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <Link
          to="/"
          onClick={() => {
            if (isHome) {
              window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
            }
          }}
          className="group flex items-center gap-2.5 rounded-full pr-2 text-navy transition-transform duration-200 hover:scale-[1.02]"
          aria-label={`${SITE.name} — Home`}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-cobalt font-display text-sm font-extrabold tracking-tight text-white shadow-tile">
            {SITE.initials}
            <Sparkle className="absolute -right-1 -top-1 h-3 w-3 text-skydeck-tint transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-navy sm:text-[15px]">
              {SITE.name}
            </span>
            <span className="text-[11px] font-medium text-navy-muted">
              Creative Portfolio
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              data-active={isHome && activeId === item.id}
              className="nav-link-underline text-[13.5px] font-semibold text-navy-soft transition-colors hover:text-navy"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="group inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-[13px] font-semibold text-white shadow-pill transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt"
          >
            <span>Let&apos;s Talk</span>
            <Sparkle className="h-3.5 w-3.5 text-skydeck-tint transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/90 bg-white/75 text-navy shadow-sm backdrop-blur transition-colors hover:bg-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE_DECK }}
            className="overflow-hidden border-b border-white/90 bg-[#f2f8ff]/95 backdrop-blur-lg md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 pb-5 pt-2 sm:px-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                    isHome && activeId === item.id
                      ? 'bg-skydeck-tile text-navy'
                      : 'text-navy-soft hover:bg-white/80 hover:text-navy'
                  }`}
                >
                  <span>{item.label}</span>
                  {isHome && activeId === item.id && (
                    <Sparkle className="h-3.5 w-3.5 text-cobalt" />
                  )}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white shadow-pill transition-colors hover:bg-cobalt"
              >
                <span>Let&apos;s Talk</span>
                <Sparkle className="h-3.5 w-3.5 text-skydeck-tint" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
