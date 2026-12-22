import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Calendar, Check, Download, MapPin } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar';
import { computeCountdown } from '../utils/countdown';
import { ChapterVideo } from './ChapterVideo';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CountdownVenueSectionProps {
  prefersReducedMotion: boolean;
}

export function CountdownVenueSection({ prefersReducedMotion }: CountdownVenueSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [icsDownloaded, setIcsDownloaded] = useState(false);

  const [countdown, setCountdown] = useState(() =>
    computeCountdown(EVENT_DATA.countdownTargetIso, EVENT_DATA.countdownEndIso),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(EVENT_DATA.countdownTargetIso, EVENT_DATA.countdownEndIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion || !contentRef.current) return;
      const blocks = gsap.utils.toArray<HTMLElement>('.venue-stagger');
      gsap.from(blocks, {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const units = [
    { label: 'DAYS', value: String(countdown.days).padStart(2, '0') },
    { label: 'HRS', value: String(countdown.hours).padStart(2, '0') },
    { label: 'MINS', value: String(countdown.minutes).padStart(2, '0') },
    { label: 'SECS', value: String(countdown.seconds).padStart(2, '0') },
  ];

  const handleDownloadIcs = () => {
    downloadIcsFile();
    setIcsDownloaded(true);
    window.setTimeout(() => setIcsDownloaded(false), 2600);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Countdown, Reception Venue and Closing"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-28 text-center sm:px-8 sm:pb-28 sm:pt-36"
    >
      <ChapterVideo
        src="/media/floral/rose-venue.mp4"
        poster="/media/floral/rose-venue.webp"
        preload="metadata"
        fadeTop
        fadeBottom={false}
        scrimOpacityClass="bg-[#0A0608]/42"
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[660px] flex-col gap-10"
      >
        {/* Countdown Card */}
        <div className="venue-stagger velvet-feathered-card rounded-2xl px-6 py-11 sm:px-10 sm:py-13">
          <p className="font-ceremonial text-[0.74rem] tracking-[0.28em] text-[#D4AF6A] uppercase">
            {EVENT_DATA.hijriDisplay}
          </p>
          <h2 className="font-display type-heading mt-3 font-medium text-[#F7F2EB]">
            Counting Down to the Celebration
          </h2>

          {countdown.phase === 'upcoming' ? (
            <div
              role="timer"
              aria-live="off"
              className="mx-auto mt-8 grid max-w-[520px] grid-cols-4 divide-x divide-[#D4A5A5]/20 rounded-xl border border-[#D4A5A5]/22 bg-[#0A0608]/55"
            >
              {units.map((u) => (
                <div key={u.label} className="flex flex-col items-center px-2 py-5 sm:px-5 sm:py-6">
                  <span className="font-display text-[clamp(1.9rem,5.4vw,3rem)] leading-none font-medium tabular-nums lining-nums text-[#F7F2EB]">
                    {u.value}
                  </span>
                  <span className="font-ui mt-2 text-[0.68rem] font-medium tracking-[0.18em] text-[#D4AF6A]/85 sm:text-[0.74rem]">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-8 rounded-xl border border-[#D4A5A5]/22 bg-[#0A0608]/55 px-6 py-7">
              <p className="font-display text-[1.55rem] font-medium text-[#F7F2EB]">
                {countdown.phase === 'live'
                  ? 'The Wedding Reception is underway today'
                  : 'Alhamdulillah, thank you for blessing our celebration'}
              </p>
            </div>
          )}
        </div>

        {/* Venue & Calendar Card */}
        <div className="venue-stagger velvet-feathered-card rounded-2xl px-6 py-11 sm:px-12 sm:py-14">
          <p className="font-ceremonial text-[0.74rem] tracking-[0.28em] text-[#D4AF6A] uppercase">
            Date, Time &amp; Venue
          </p>

          <div className="mx-auto mt-7 max-w-[520px] divide-y divide-[#D4A5A5]/18 border-y border-[#D4A5A5]/18">
            <div className="grid grid-cols-1 gap-6 py-7 sm:grid-cols-2 sm:gap-8">
              <div>
                <p className="font-ceremonial text-[0.72rem] tracking-[0.2em] text-[#D4AF6A]/85 uppercase">
                  Date
                </p>
                <p className="font-display mt-2 text-[1.38rem] font-medium leading-snug lining-nums text-[#F7F2EB]">
                  {EVENT_DATA.dateDisplay}
                </p>
              </div>
              <div>
                <p className="font-ceremonial text-[0.72rem] tracking-[0.2em] text-[#D4AF6A]/85 uppercase">
                  Time
                </p>
                <p className="font-display mt-2 text-[1.38rem] font-medium leading-snug tabular-nums lining-nums text-[#F7F2EB]">
                  {EVENT_DATA.timeDisplay}
                </p>
              </div>
            </div>

            <div className="py-8">
              <p className="font-ceremonial text-[0.72rem] tracking-[0.2em] text-[#D4AF6A]/85 uppercase">
                Venue
              </p>
              <p className="font-display mt-2 text-[1.6rem] font-medium leading-snug text-[#F7F2EB] sm:text-[1.82rem]">
                {EVENT_DATA.venueName}
              </p>
              <p className="font-ui mt-2 text-[0.9rem] leading-relaxed text-[#F7F2EB]/76">
                {EVENT_DATA.venueAddress}
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-col items-center gap-4">
            <a
              href={EVENT_DATA.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-shimmer-cta font-ui inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-8 py-3 text-[0.92rem] font-semibold"
            >
              <MapPin className="h-4 w-4" />
              <span>Open in Google Maps</span>
            </a>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-outline-cta font-ui inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.84rem] font-medium"
              >
                <Calendar className="h-4 w-4 text-[#D4AF6A]" />
                <span>Add to Google Calendar</span>
              </a>

              <button
                type="button"
                onClick={handleDownloadIcs}
                aria-live="polite"
                className="gold-outline-cta font-ui inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.84rem] font-medium"
              >
                {icsDownloaded ? (
                  <Check className="h-4 w-4 text-[#D4AF6A]" />
                ) : (
                  <Download className="h-4 w-4 text-[#D4AF6A]" />
                )}
                <span>{icsDownloaded ? 'Saved (.ics)' : 'Download .ics'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Minimal Closing Footer — exact requested copy + antique-gold hairline only */}
        <footer className="venue-stagger mt-10 flex flex-col items-center px-4 pt-6 text-center">
          <div aria-hidden="true" className="mb-8 flex w-40 items-center gap-3">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF6A]/65" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF6A]/80" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF6A]/65" />
          </div>
          <p className="hero-text-shadow font-display mx-auto max-w-[38ch] text-[clamp(1.3rem,3.3vw,1.7rem)] italic leading-[1.55] text-[#F7F2EB]/92">
            {EVENT_DATA.closingLine}
          </p>
        </footer>
      </div>
    </section>
  );
}
