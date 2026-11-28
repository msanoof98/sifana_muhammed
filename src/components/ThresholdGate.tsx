import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { EVENT_DATA } from '../data/eventData';

gsap.registerPlugin(useGSAP);

interface ThresholdGateProps {
  prefersReducedMotion: boolean;
  onEnter: () => void;
  onExited: () => void;
}

/**
 * Interactive Threshold Gate over the paused first frame of the raea sunlit archways.
 */
export function ThresholdGate({
  prefersReducedMotion,
  onEnter,
  onExited,
}: ThresholdGateProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [entering, setEntering] = useState(false);

  useGSAP(
    () => {
      if (!entering) return;
      gsap.to(rootRef.current, {
        opacity: 0,
        scale: prefersReducedMotion ? 1 : 1.03,
        duration: prefersReducedMotion ? 0.25 : 0.75,
        ease: 'power2.inOut',
        onComplete: onExited,
      });
    },
    { scope: rootRef, dependencies: [entering, prefersReducedMotion] },
  );

  const handleTap = () => {
    if (entering) return;
    setEntering(true);
    onEnter();
  };

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Enter Wedding Reception Invitation"
      className="fixed inset-0 z-30 flex h-[100dvh] w-full flex-col items-center justify-end px-6 pb-14 text-center sm:pb-20"
    >
      <div className="sunlit-glass-panel flex flex-col items-center gap-4 rounded-3xl px-8 py-7 sm:px-10 sm:py-8">
        {/* Tactile Gold-Foil M & S Seal */}
        <div
          aria-hidden="true"
          className="flex h-20 w-20 items-center justify-center rounded-full border border-[#C49D52] bg-gradient-to-br from-[#FAF7F2] via-[#E6CC8E]/45 to-[#C49D52]/30 shadow-[0_8px_24px_rgba(138,106,46,0.22),inset_0_1px_0_rgba(255,255,255,0.9)]"
        >
          <span className="font-display text-[1.45rem] font-semibold tracking-[0.06em] text-[#231A15]">
            {EVENT_DATA.monogramLeft} <span className="italic text-[#8A6A2E]">&amp;</span>{' '}
            {EVENT_DATA.monogramRight}
          </span>
        </div>

        <p className="font-ceremonial text-[0.875rem] font-medium tracking-[0.14em] text-[#231A15]">
          {EVENT_DATA.groom} &amp; {EVENT_DATA.bride}
        </p>

        <button
          type="button"
          onClick={handleTap}
          disabled={entering}
          className="gold-shimmer-cta font-ui inline-flex min-h-[46px] min-w-[180px] cursor-pointer items-center justify-center rounded-full px-8 py-2.5 text-[0.9375rem] font-semibold tracking-[0.04em]"
        >
          Tap to Enter
        </button>
      </div>
    </div>
  );
}
