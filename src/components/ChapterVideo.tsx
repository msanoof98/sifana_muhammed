import { useEffect, useRef } from 'react';

interface ChapterVideoProps {
  src: string;
  poster: string;
  preload?: 'auto' | 'metadata';
  fadeTop?: boolean;
  fadeBottom?: boolean;
  scrimOpacityClass?: string;
}

/**
 * Full-bleed looping background video for a single Velvet Rose Garden chapter.
 * - Plays ONLY when inside the viewport (IntersectionObserver threshold 0.15).
 * - Pauses immediately when scrolled out of view to avoid simultaneous decoding.
 * - Zero CSS filters or continuous transforms on <video> for crisp 60 FPS playback.
 */
export function ChapterVideo({
  src,
  poster,
  preload = 'metadata',
  fadeTop = true,
  fadeBottom = true,
  scrimOpacityClass = 'bg-[#0A0608]/42',
}: ChapterVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.muted = true;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (el.paused) {
              void el.play().catch(() => {});
            }
          } else if (!el.paused) {
            el.pause();
          }
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (!el.paused) {
        el.pause();
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0A0608]"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        muted
        loop
        preload={preload}
        className="h-full w-full object-cover"
      />

      {/* Lightweight static velvet tone overlay (replaces GPU-heavy video CSS filters) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: 'rgba(28, 12, 16, 0.18)' }}
      />

      {/* Base plum-charcoal atmospheric tint */}
      <div className={`pointer-events-none absolute inset-0 ${scrimOpacityClass}`} />

      {/* Radial vignette to anchor center typography */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(10,6,8,0.16) 0%, rgba(10,6,8,0.54) 78%, rgba(10,6,8,0.8) 100%)',
        }}
      />

      {/* 190px-240px vertical edge dissolve masks — zero hard chapter seams */}
      {fadeTop && (
        <div className="chapter-mask-top pointer-events-none absolute inset-x-0 top-0 h-[190px] sm:h-[240px]" />
      )}
      {fadeBottom && (
        <div className="chapter-mask-bottom pointer-events-none absolute inset-x-0 bottom-0 h-[190px] sm:h-[240px]" />
      )}
    </div>
  );
}
