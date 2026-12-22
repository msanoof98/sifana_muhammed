import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EVENT_DATA } from '../data/eventData';
import { ChapterVideo } from './ChapterVideo';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface FamilySectionProps {
  prefersReducedMotion: boolean;
}

export function FamilySection({ prefersReducedMotion }: FamilySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion || !cardRef.current) return;
      const items = gsap.utils.toArray<HTMLElement>('.family-stagger');
      gsap.from(cardRef.current, {
        y: 30,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          once: true,
        },
      });
      if (items.length > 0) {
        gsap.from(items, {
          y: 16,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Family Invitation and Quranic Verse"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-28 sm:px-8 sm:py-36"
    >
      <ChapterVideo
        src="/media/floral/rose-family.mp4"
        poster="/media/floral/rose-family.webp"
        preload="metadata"
        fadeTop
        fadeBottom
        scrimOpacityClass="bg-[#0A0608]/40"
      />

      <div
        ref={cardRef}
        className="velvet-feathered-card relative z-10 mx-auto w-full max-w-[660px] rounded-2xl px-7 py-12 text-center sm:px-14 sm:py-16"
      >
        {/* Bismillah */}
        <div className="family-stagger mb-7 flex flex-col items-center gap-2">
          <p
            lang="ar"
            dir="rtl"
            className="font-arabic text-[clamp(1.65rem,4.6vw,2.25rem)] leading-[1.6] text-[#D4AF6A]"
          >
            {EVENT_DATA.bismillahArabic}
          </p>
          <p className="font-ui text-[0.78rem] tracking-[0.04em] text-[#F7F2EB]/68 sm:text-[0.84rem]">
            {EVENT_DATA.bismillahTranslation}
          </p>
        </div>

        {/* Hairline */}
        <div aria-hidden="true" className="family-stagger mx-auto mb-8 flex w-28 items-center gap-2.5">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF6A]/60" />
          <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/80" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF6A]/60" />
        </div>

        {/* Primary Hosts — Bride's Parents First */}
        <div className="family-stagger space-y-2">
          <p className="font-display text-[clamp(1.35rem,3.6vw,1.75rem)] font-medium leading-snug text-[#F7F2EB]">
            {EVENT_DATA.hostsPrimary}
          </p>
          <p className="font-ui text-[0.84rem] leading-relaxed text-[#F7F2EB]/72">
            {EVENT_DATA.hostsPrimaryAddress}
          </p>
        </div>

        {/* Invitation Phrasing ("our daughter") */}
        <p className="family-stagger font-ui mx-auto mt-6 max-w-[40ch] text-[0.9rem] leading-[1.7] text-[#F7F2EB]/82 sm:text-[0.95rem]">
          {EVENT_DATA.invitePrelude}
        </p>

        {/* Bride Name First */}
        <div className="family-stagger mt-7">
          <h2 className="font-display whitespace-nowrap text-[clamp(1.75rem,6vw,3.15rem)] font-medium leading-tight text-[#F7F2EB]">
            {EVENT_DATA.bride}
          </h2>
          <p className="font-ui mt-1.5 text-[0.84rem] leading-relaxed text-[#F7F2EB]/72">
            {EVENT_DATA.brideGrandparentsLine1}
            <br />
            {EVENT_DATA.brideGrandparentsLine2}
          </p>
        </div>

        {/* Ampersand Divider */}
        <div className="family-stagger my-5 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4A5A5]/45" />
          <span className="font-display text-[1.75rem] italic leading-none text-[#D4AF6A]">
            &amp;
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4A5A5]/45" />
        </div>

        {/* Groom & Family Details */}
        <div className="family-stagger">
          <h2 className="font-display whitespace-nowrap text-[clamp(1.65rem,5.4vw,3.15rem)] font-medium leading-tight text-[#F7F2EB]">
            {EVENT_DATA.groom}
          </h2>
          <p className="font-ui mt-2 text-[0.86rem] leading-relaxed text-[#F7F2EB]/80">
            {EVENT_DATA.groomRelation}
          </p>
          <p className="font-ui mt-1 text-[0.84rem] leading-relaxed text-[#F7F2EB]/70">
            {EVENT_DATA.groomAddress}
          </p>
        </div>

        {/* Quranic Verse */}
        <div className="family-stagger mt-10 border-t border-[#D4A5A5]/20 pt-8">
          <p className="font-display text-[clamp(1.2rem,3vw,1.5rem)] italic text-[#F7F2EB]/92">
            {EVENT_DATA.quranVerse}
          </p>
          <p className="font-ceremonial mt-2 text-[0.72rem] tracking-[0.22em] text-[#D4AF6A]/85 uppercase">
            {EVENT_DATA.quranReference}
          </p>
        </div>
      </div>
    </section>
  );
}
