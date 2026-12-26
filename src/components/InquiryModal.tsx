import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Instagram, Mail, Send, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { SERVICES, SITE } from '../data/site';
import { EASE_DECK } from './MotionPrimitives';

interface InquiryModalProps {
  open: boolean;
  initialSubject?: string;
  onClose: () => void;
}

/**
 * Clean client-side email composer modal.
 * Opens the visitor's default email app via `mailto:` — no fake server submission!
 */
export function InquiryModal({ open, initialSubject = '', onClose }: InquiryModalProps) {
  const reduced = useReducedMotion();
  const [name, setName] = useState('');
  const [topic, setTopic] = useState(initialSubject || SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setTopic(initialSubject || SERVICES[0].title);
    }
  }, [open, initialSubject]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `${topic} — Portfolio Inquiry`;
    const bodyLines = [
      `Hi Shivam,`,
      ``,
      message.trim() || `I would like to discuss a ${topic.toLowerCase()} project.`,
      ``,
      name.trim() ? `Regards,\n${name.trim()}` : `Regards,`,
    ];
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailto;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable; fallback link remains directly clickable
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/45 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.28, ease: EASE_DECK }}
            className="deck-sheet relative w-full max-w-lg p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close message composer"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-navy transition-colors hover:bg-navy hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h2
              id="inquiry-modal-title"
              className="font-display text-2xl font-extrabold tracking-tight text-navy"
            >
              Start a Conversation
            </h2>
            <p className="mt-1.5 text-sm text-navy-muted">
              This prepares an email directly to{' '}
              <span className="font-semibold text-navy">{SITE.email}</span> in your email app.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="inq-name" className="block text-xs font-bold uppercase tracking-wider text-navy-soft">
                  Your Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-skydeck-border bg-white/85 px-4 py-2.5 text-sm text-navy placeholder:text-navy-muted/60 focus:border-cobalt focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="inq-topic" className="block text-xs font-bold uppercase tracking-wider text-navy-soft">
                  What do you need help with?
                </label>
                <select
                  id="inq-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-skydeck-border bg-white/85 px-4 py-2.5 text-sm font-medium text-navy focus:border-cobalt focus:bg-white focus:outline-none"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="General Creative Inquiry">General Creative Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="inq-msg" className="block text-xs font-bold uppercase tracking-wider text-navy-soft">
                  Short Project Details
                </label>
                <textarea
                  id="inq-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick idea, timeline, or type of visual you have in mind..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-skydeck-border bg-white/85 px-4 py-2.5 text-sm text-navy placeholder:text-navy-muted/60 focus:border-cobalt focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-pill transition-all hover:-translate-y-0.5 hover:bg-cobalt"
                >
                  <Send className="h-4 w-4" />
                  <span>Open Email App</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-white/80 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white"
                >
                  {copied ? <Check className="h-4 w-4 text-cobalt" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 pt-4 text-xs font-semibold text-navy-muted">
              <a
                href={SITE.mailtoUrl}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Direct mailto link</span>
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>DM {SITE.instagramHandle}</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
