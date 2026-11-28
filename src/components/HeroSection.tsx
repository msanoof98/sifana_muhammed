import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Volume2, VolumeX } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

gsap.registerPlugin(useGSAP);

interface HeroSectionProps {
  revealReady: boolean;
  prefersReducedMotion: boolean;
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

export function HeroSection({
  revealReady,
  prefersReducedMotion,
  audioPlaying,
  onToggleAudio,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!revealReady || prefersReducedMotion) return;
      const items = gsap.utils.toArray<HTMLElement>('.hero-stagger');
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    },
    { scope: heroRef, dependencies: [revealReady, prefersReducedMotion] },
  );

  return (
    <section
      ref={heroRef}
      aria-label="Wedding Reception Hero"
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-12 sm:px-8 sm:py-16"
    >
      {/* Persistent Audio Mute Toggle */}
      <button
        type="button"
        onClick={onToggleAudio}
        aria-label={audioPlaying ? 'Mute ambient soundscape' : 'Play ambient soundscape'}
        aria-pressed={audioPlaying}
        className="gold-outline-cta font-ui fixed bottom-5 right-5 z-40 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[0.875rem] font-medium shadow-[0_8px_24px_rgba(35,26,21,0.08)] backdrop-blur-md sm:bottom-auto sm:right-7 sm:top-7"
      >
        {audioPlaying ? (
          <Volume2 className="h-4 w-4 text-[#8A6A2E]" />
        ) : (
          <VolumeX className="h-4 w-4 text-[#5E5046]" />
        )}
        <span className="hidden sm:inline">{audioPlaying ? 'Sound on' : 'Sound off'}</span>
      </button>

      <div
        className={`sunlit-glass-panel relative mx-auto w-full max-w-[640px] rounded-3xl px-6 py-12 text-center transition-opacity duration-700 sm:px-14 sm:py-16 ${
          revealReady ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Bespoke Generated 24k Gold Foil Bismillah Calligraphy */}
        <div className="hero-stagger mb-5 flex flex-col items-center gap-2">
          <img
            src="/assets/bismillah_gold_foil.png"
            alt={EVENT_DATA.bismillahArabic}
            className="h-auto w-56 object-contain sm:w-72"
          />
          <p className="type-ui font-ui mx-auto max-w-[34ch] text-[#5E5046] sm:max-w-none">
            {EVENT_DATA.bismillahTranslation}
          </p>
        </div>

        {/* Hairline Champagne Gold Divider */}
        <div aria-hidden="true" className="hero-stagger mx-auto mb-6 flex w-36 items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C49D52]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C49D52]" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C49D52]" />
        </div>

        {/* Event Title */}
        <p className="hero-stagger font-ceremonial mb-3 text-[0.95rem] font-semibold tracking-[0.22em] text-[#8A6A2E] uppercase sm:text-[1.0625rem]">
          {EVENT_DATA.title}
        </p>

        {/* Invitation Copy */}
        <p className="hero-stagger type-body font-ui mx-auto mb-6 max-w-[36ch] text-[#5E5046] sm:max-w-[42ch]">
          {EVENT_DATA.invitationCopy}
        </p>

        {/* Towering Editorial Display Names */}
        <h1 className="hero-stagger font-display flex flex-col items-center gap-1 text-[clamp(2.25rem,6.4vw,3.85rem)] leading-[0.98] font-semibold tracking-[-0.025em] text-[#231A15]">
          <span className="whitespace-nowrap">{EVENT_DATA.groom}</span>
          <span className="my-1 text-[clamp(1.5rem,3.6vw,2.15rem)] italic font-normal text-[#8A6A2E]">
            &amp;
          </span>
          <span className="whitespace-nowrap">{EVENT_DATA.bride}</span>
        </h1>

        {/* Quranic Verse */}
        <p className="hero-stagger font-display mt-7 max-w-[34ch] mx-auto text-[clamp(1.05rem,2.4vw,1.25rem)] italic text-[#231A15] sm:max-w-none">
          {EVENT_DATA.quranVerse}{' '}
          <span className="not-italic text-[#5E5046]">({EVENT_DATA.quranReference})</span>
        </p>

        {/* Date & Location Summary */}
        <p className="hero-stagger font-ceremonial mt-5 text-[0.875rem] font-medium tracking-[0.14em] text-[#5E5046] uppercase">
          {EVENT_DATA.dateDisplay} · Palakkad
        </p>
      </div>
    </section>
  );
}
