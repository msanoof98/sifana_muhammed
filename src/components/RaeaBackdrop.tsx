import { useEffect, useRef, useState } from 'react';

interface RaeaBackdropProps {
  entered: boolean;
  prefersReducedMotion: boolean;
  onRevealComplete: () => void;
}

/**
 * Full-bleed raea 3D video backdrop:
 * - Paused at frame 0 on the Threshold Gate
 * - Plays noor_hero_reveal.mp4 (4s 60fps) on tap
 * - Crossfades seamlessly into looping noor_ambient_loop.mp4 behind editorial sections
 */
export function RaeaBackdrop({
  entered,
  prefersReducedMotion,
  onRevealComplete,
}: RaeaBackdropProps) {
  const revealRef = useRef<HTMLVideoElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);
  const [revealDone, setRevealDone] = useState(false);

  useEffect(() => {
    if (!entered) return;

    if (prefersReducedMotion) {
      setRevealDone(true);
      onRevealComplete();
      return;
    }

    const revealVideo = revealRef.current;
    const loopVideo = loopRef.current;
    if (loopVideo) {
      void loopVideo.play().catch(() => {});
    }
    if (revealVideo) {
      revealVideo.currentTime = 0;
      void revealVideo.play().catch(() => {
        setRevealDone(true);
        onRevealComplete();
      });
    }
  }, [entered, prefersReducedMotion, onRevealComplete]);

  const handleRevealEnded = () => {
    setRevealDone(true);
    onRevealComplete();
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-full overflow-hidden bg-[#F5EFE6]"
    >
      {/* Ambient Sunlit Loop (6s seamless) */}
      <video
        ref={loopRef}
        src="/media/noor_ambient_loop.mp4"
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      />

      {/* Hero Opening Reveal (4s 60fps) */}
      <video
        ref={revealRef}
        src="/media/noor_hero_reveal.mp4"
        muted
        playsInline
        preload="auto"
        onEnded={handleRevealEnded}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
          revealDone ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Subtle warm travertine veil to ensure razor-sharp WCAG AA typography legibility */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          revealDone ? 'bg-[#F5EFE6]/45' : 'bg-[#F5EFE6]/12'
        }`}
      />
    </div>
  );
}
