import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Calendar, Check, Download, MapPin } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar';
import { computeCountdown } from '../utils/countdown';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CountdownVenueSectionProps {
  prefersReducedMotion: boolean;
}

export function CountdownVenueSection({ prefersReducedMotion }: CountdownVenueSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const countdownCardRef = useRef<HTMLDivElement>(null);
  const venueCardRef = useRef<HTMLDivElement>(null);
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
      if (prefersReducedMotion) return;
      [countdownCardRef.current, venueCardRef.current].forEach((el) => {
        if (!el) return;
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        });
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
      aria-label="Countdown and Reception Venue"
      className="relative z-10 mx-auto flex w-full max-w-[660px] flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Live Tabular Countdown */}
      <div
        ref={countdownCardRef}
        className="sunlit-glass-panel rounded-3xl px-6 py-12 text-center sm:px-10 sm:py-14"
      >
        <h2 className="font-display type-heading font-semibold text-[#231A15]">
          Counting Down to the Gathering
        </h2>
        <p className="type-body font-ui mx-auto mt-3 max-w-[46ch] text-[#5E5046]">
          Join both families as we gather in gratitude and celebration in Palakkad.
        </p>

        {countdown.phase === 'upcoming' ? (
          <div
            role="timer"
            aria-live="off"
            className="mx-auto mt-8 grid max-w-[540px] grid-cols-4 divide-x divide-[#C49D52]/35 rounded-xl border border-[#C49D52]/40 bg-[#FAF7F2]/85"
          >
            {units.map((u) => (
              <div key={u.label} className="flex flex-col items-center px-2 py-5 sm:px-5 sm:py-7">
                <span className="font-display text-[clamp(1.95rem,5.6vw,3.1rem)] leading-none font-semibold tabular-nums lining-nums text-[#231A15]">
                  {u.value}
                </span>
                <span className="font-ui mt-2 text-[0.75rem] font-semibold tracking-[0.14em] text-[#5E5046] sm:text-[0.8125rem]">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-8 rounded-xl border border-[#C49D52]/40 bg-[#FAF7F2]/85 px-6 py-7">
            <p className="font-display text-[1.65rem] font-semibold text-[#231A15]">
              {countdown.phase === 'live'
                ? 'The Wedding Reception is underway today'
                : 'Alhamdulillah, thank you for blessing our celebration'}
            </p>
            <p className="type-body font-ui mt-2 text-[#5E5046]">
              {EVENT_DATA.dateDisplay} · {EVENT_DATA.timeDisplay}
            </p>
          </div>
        )}
      </div>

      {/* Reception & Venue Card */}
      <div
        ref={venueCardRef}
        className="sunlit-glass-panel rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16"
      >
        <h2 className="font-display type-heading font-semibold text-[#231A15]">
          The Reception &amp; Venue
        </h2>
        <p className="type-body font-ui mx-auto mt-3 max-w-[46ch] text-[#5E5046]">
          We warmly look forward to welcoming you and your family for lunch and dua.
        </p>

        <div className="mx-auto mt-9 max-w-[520px] divide-y divide-[#E4D8C6] border-y border-[#E4D8C6]">
          <div className="grid grid-cols-1 gap-6 py-7 sm:grid-cols-2 sm:gap-8">
            <div>
              <p className="font-ceremonial text-[0.875rem] font-semibold tracking-[0.14em] text-[#8A6A2E] uppercase">
                Date
              </p>
              <p className="font-display mt-2 text-[1.45rem] font-semibold leading-snug lining-nums text-[#231A15]">
                {EVENT_DATA.dateDisplay}
              </p>
            </div>
            <div>
              <p className="font-ceremonial text-[0.875rem] font-semibold tracking-[0.14em] text-[#8A6A2E] uppercase">
                Time
              </p>
              <p className="font-display mt-2 text-[1.45rem] font-semibold leading-snug text-[#231A15] tabular-nums lining-nums">
                {EVENT_DATA.timeDisplay}
              </p>
            </div>
          </div>

          <div className="py-8">
            <p className="font-ceremonial text-[0.875rem] font-semibold tracking-[0.14em] text-[#8A6A2E] uppercase">
              Venue
            </p>
            <p className="font-display mt-2 text-[1.65rem] font-semibold leading-snug text-[#231A15] sm:text-[1.85rem]">
              {EVENT_DATA.venueName}
            </p>
            <p className="type-body font-ui mt-2 text-[#5E5046]">
              {EVENT_DATA.venueAddress}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-9 flex flex-col items-center gap-4">
          <a
            href={EVENT_DATA.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-shimmer-cta font-ui inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-8 py-3 text-[0.9375rem] font-semibold"
          >
            <MapPin className="h-4 w-4" />
            <span>Get Directions</span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={getGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-outline-cta font-ui inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.875rem] font-medium"
            >
              <Calendar className="h-4 w-4 text-[#8A6A2E]" />
              <span>Add to Google Calendar</span>
            </a>

            <button
              type="button"
              onClick={handleDownloadIcs}
              aria-live="polite"
              className="gold-outline-cta font-ui inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.875rem] font-medium"
            >
              {icsDownloaded ? (
                <Check className="h-4 w-4 text-[#8A6A2E]" />
              ) : (
                <Download className="h-4 w-4 text-[#8A6A2E]" />
              )}
              <span>{icsDownloaded ? 'Saved (.ics)' : 'Download .ics'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
