import { motion } from 'framer-motion';

interface ClassProps {
  className?: string;
}

/** 4-point sparkle star matching the crisp hand-drawn navy accents in the reference */
export function Sparkle({
  className = 'w-5 h-5 text-navy',
  filled = true,
}: ClassProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={filled ? undefined : 1.6}
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5C12.9 7.8 16.2 11.1 22.5 12C16.2 12.9 12.9 16.2 12 22.5C11.1 16.2 7.8 12.9 1.5 12C7.8 11.1 11.1 7.8 12 1.5Z" />
    </svg>
  );
}

/** Cluster of two/three sparkles seen in Hero, Tools, and Contact corners */
export function SparkleCluster({ className = '' }: ClassProps) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <motion.div
        animate={{ scale: [1, 1.12, 1], rotate: [0, 6, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-12 h-12"
      >
        <Sparkle className="w-6 h-6 text-navy absolute left-0 top-3" />
        <Sparkle className="w-3.5 h-3.5 text-cobalt absolute right-1 top-0" />
        <Sparkle className="w-3 h-3 text-navy absolute right-2 bottom-1" />
      </motion.div>
    </div>
  );
}

/** Hand-drawn double-loop heart outline matching Hero, About Me, and Contact */
export function SketchHeart({ className = 'w-10 h-10 text-white' }: ClassProps) {
  return (
    <svg
      viewBox="0 0 48 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 38.5C24 38.5 7 27.6 7 15.8C7 10.6 11 7 15.6 7C19.2 7 22 9.2 24 12.5C26 9.2 28.8 7 32.4 7C37 7 41 10.6 41 15.8C41 27.6 24 38.5 24 38.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 34.5C24 34.5 11.5 25.5 11.5 16.5C11.5 12.9 14 10.5 16.8 10.5C19.5 10.5 21.8 12.3 23.6 15.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
    </svg>
  );
}

/** Hand-drawn triple burst ticks seen at top-right of My Projects and Services */
export function BurstTicks({ className = 'w-9 h-9 text-navy' }: ClassProps) {
  return (
    <svg viewBox="0 0 40 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 14C8.4 10.5 9.8 7 11.5 4.8"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M19 20C21.8 15.2 25.5 11 30.2 8.2"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M24.5 28.2C27.5 26.8 31.2 26 34.2 26.2"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hand-drawn double curved swoosh underline used beneath "Together!" and motto */
export function BrushSwoosh({ className = 'w-44 h-7 text-cobalt' }: ClassProps) {
  return (
    <svg viewBox="0 0 220 34" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 25C58 10 132 5 210 13"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M24 29C76 17 136 13 192 17.5"
        stroke="#0A2656"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

/** Layered organic wave — Top Right (Hero signature wave with white contour line) */
export function WaveTopRight({ className = '' }: ClassProps) {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M138 0C128 52 176 92 246 98C314 104 342 152 388 188C401 198 411 206 420 212V0H138Z"
        fill="#9FC4F2"
        fillOpacity="0.72"
      />
      <path
        d="M210 0C196 48 232 82 292 84C352 86 382 126 420 156V0H210Z"
        fill="#1659A8"
      />
      <path
        d="M118 0C108 58 164 104 238 110C308 116 338 166 392 204C403 212 412 218 420 222"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <path
        d="M174 0C165 36 196 64 242 74"
        stroke="#0A2656"
        strokeWidth="1.2"
        strokeOpacity="0.32"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Layered organic wave — Bottom Left (Hero, Services signature wave) */
export function WaveBottomLeft({ className = '' }: ClassProps) {
  return (
    <svg
      viewBox="0 0 380 200"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 32C46 42 76 86 118 118C162 152 242 154 294 200H0V32Z"
        fill="#9FC4F2"
        fillOpacity="0.72"
      />
      <path
        d="M0 98C36 102 68 128 112 146C156 164 204 176 238 200H0V98Z"
        fill="#1659A8"
      />
      <path
        d="M0 54C42 64 70 102 108 130C152 162 222 164 274 200"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

/** Layered organic wave — Bottom Right (Tools, Contact signature wave) */
export function WaveBottomRight({
  className = '',
  deep = false,
}: ClassProps & { deep?: boolean }) {
  return (
    <svg
      viewBox="0 0 380 210"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M380 34C328 54 282 104 234 134C186 164 132 178 72 210H380V34Z"
        fill={deep ? '#7BAEEF' : '#9FC4F2'}
        fillOpacity="0.7"
      />
      <path
        d="M380 78C330 92 292 126 248 156C212 180 176 196 138 210H380V78Z"
        fill={deep ? '#0A2656' : '#1659A8'}
      />
      <path
        d="M380 50C328 70 288 114 240 144C198 170 156 186 106 210"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeOpacity="0.82"
      />
    </svg>
  );
}

/** Soft pale wave — Top Left subtle corner accent */
export function WaveTopLeftSoft({ className = '' }: ClassProps) {
  return (
    <svg
      viewBox="0 0 260 160"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 0H188C164 38 114 54 78 86C44 116 28 142 0 160V0Z"
        fill="#CFE3FB"
        fillOpacity="0.58"
      />
      <path
        d="M0 120C32 98 62 72 96 48C130 24 162 12 198 0"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeOpacity="0.78"
      />
    </svg>
  );
}
