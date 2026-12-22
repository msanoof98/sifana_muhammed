interface RoseAtmosphereProps {
  prefersReducedMotion: boolean;
}

const PETALS = [
  { left: '8%', size: 18, duration: '24s', delay: '-4s', opacity: 0.34, color: 'rgba(138,34,52,0.72)' },
  { left: '22%', size: 14, duration: '28s', delay: '-12s', opacity: 0.28, color: 'rgba(164,58,76,0.68)' },
  { left: '38%', size: 16, duration: '26s', delay: '-8s', opacity: 0.3, color: 'rgba(112,24,42,0.72)' },
  { left: '61%', size: 19, duration: '30s', delay: '-17s', opacity: 0.32, color: 'rgba(148,42,60,0.68)' },
  { left: '78%', size: 15, duration: '25s', delay: '-6s', opacity: 0.29, color: 'rgba(122,28,48,0.7)' },
  { left: '91%', size: 17, duration: '27s', delay: '-14s', opacity: 0.31, color: 'rgba(164,58,76,0.64)' },
] as const;

const MOTES = [
  { left: '16%', size: 5, duration: '22s', delay: '-5s', opacity: 0.36 },
  { left: '52%', size: 4, duration: '26s', delay: '-11s', opacity: 0.34 },
  { left: '84%', size: 5, duration: '24s', delay: '-3s', opacity: 0.38 },
] as const;

/**
 * Lightweight, GPU-only drifting rose petals and warm golden motes.
 * Uses 9 transform: translate3d() elements with zero blur() filters for locked 60 FPS scrolling.
 */
export function RoseAtmosphere({ prefersReducedMotion }: RoseAtmosphereProps) {
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {PETALS.map((p, idx) => (
        <span
          key={`petal-${idx}`}
          className="petal-drift-el absolute -top-8 rounded-full"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 0.56)}px`,
            opacity: p.opacity,
            background: `radial-gradient(ellipse at 35% 35%, ${p.color} 0%, rgba(10,6,8,0) 78%)`,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
      {MOTES.map((m, idx) => (
        <span
          key={`mote-${idx}`}
          className="mote-drift-el absolute -bottom-6 rounded-full"
          style={{
            left: m.left,
            width: `${m.size}px`,
            height: `${m.size}px`,
            opacity: m.opacity,
            background:
              'radial-gradient(circle, rgba(235,210,157,0.95) 0%, rgba(212,175,106,0.28) 45%, rgba(10,6,8,0) 80%)',
            animationDuration: m.duration,
            animationDelay: m.delay,
          }}
        />
      ))}
    </div>
  );
}
