import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { EVENT_DATA } from '../data/eventData';
import { ChapterVideo } from './ChapterVideo';

gsap.registerPlugin(useGSAP);

interface HeroSectionProps {
  prefersReducedMotion: boolean;
}

export function HeroSection({ prefersReducedMotion }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;
      const items = gsap.utils.toArray<HTMLElement>('.hero-stagger');
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    },
    { scope: heroRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={heroRef}
      aria-label="Wedding Reception Hero"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-20 text-center"
    >
      <ChapterVideo
        src="/media/floral/rose-hero.mp4"
        poster="/media/floral/rose-hero.webp"
        preload="auto"
        fadeTop={false}
        fadeBottom
        scrimOpacityClass="bg-[#0A0608]/30"
      />

      {/* Feathered radial dark scrim behind hero typography */}
      <div
        aria-hidden="true"
        className="velvet-radial-scrim pointer-events-none absolute inset-x-0 top-1/2 z-10 mx-auto h-[72vh] w-full max-w-[780px] -translate-y-1/2"
      />

      <div className="relative z-10 mx-auto flex max-w-[700px] flex-col items-center">
        {/* Monogram Seal: S · M */}
        <div
          aria-label="S and M monogram seal"
          className="hero-stagger mb-8 flex h-[78px] w-[78px] items-center justify-center rounded-full border border-[#D4AF6A]/45 bg-[#0A0608]/45 shadow-[0_12px_40px_rgba(0,0,0,0.52),inset_0_0_0_1px_rgba(212,165,165,0.16)] backdrop-blur-md sm:h-[88px] sm:w-[88px]"
        >
          <span className="font-ceremonial text-[1.15rem] font-medium tracking-[0.18em] text-[#D4AF6A] sm:text-[1.25rem]">
            {EVENT_DATA.monogramLeft}
            <span className="mx-1 text-[#D4A5A5]/80">·</span>
            {EVENT_DATA.monogramRight}
          </span>
        </div>

        {/* Title */}
        <p className="hero-stagger hero-text-shadow font-ceremonial mb-5 text-[0.8rem] font-medium tracking-[0.32em] text-[#D4AF6A] uppercase sm:text-[0.875rem]">
          {EVENT_DATA.title}
        </p>

        {/* Names — Bride First */}
        <h1 className="hero-stagger hero-text-shadow font-display flex flex-col items-center text-[clamp(2.65rem,9vw,5.1rem)] leading-[0.98] font-medium tracking-[-0.015em] text-[#F7F2EB]">
          <span className="whitespace-nowrap">{EVENT_DATA.bride}</span>
          <span className="my-2 text-[clamp(1.5rem,4vw,2.25rem)] italic font-normal text-[#D4AF6A]">
            &amp;
          </span>
          <span className="whitespace-nowrap">{EVENT_DATA.groom}</span>
        </h1>

        {/* Hairline */}
        <div aria-hidden="true" className="hero-stagger mt-8 flex w-36 items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF6A]/65" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF6A]/85" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF6A]/65" />
        </div>

        {/* Date Line */}
        <p className="hero-stagger hero-text-shadow font-ceremonial mt-6 text-[0.78rem] font-normal tracking-[0.22em] text-[#F7F2EB]/82 uppercase sm:text-[0.84rem]">
          {EVENT_DATA.dateDisplay} · Palakkad
        </p>
      </div>

      {/* Single minimal SCROLL cue */}
      <div
        aria-hidden="true"
        className="scroll-cue-anim absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2.5"
      >
        <span className="font-ceremonial text-[0.68rem] tracking-[0.34em] text-[#D4AF6A]/85 uppercase">
          Scroll
        </span>
        <span className="h-8 w-px bg-gradient-to-b from-[#D4AF6A]/80 to-transparent" />
      </div>
    </section>
  );
}
