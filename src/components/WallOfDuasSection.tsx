import { useEffect, useId, useState, type FormEvent } from 'react';
import { Check, Share2 } from 'lucide-react';
import { EVENT_DATA, SEEDED_DUAS, type DuaWish } from '../data/eventData';

const STORAGE_KEY = 'noor_alabaster_cinematic_duas_v1';

function loadInitialDuas(): DuaWish[] {
  if (typeof window === 'undefined') return SEEDED_DUAS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEEDED_DUAS;
    const parsed = JSON.parse(raw) as DuaWish[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEEDED_DUAS;
  } catch {
    return SEEDED_DUAS;
  }
}

export function WallOfDuasSection() {
  const nameId = useId();
  const guestsId = useId();
  const messageId = useId();

  const [duas, setDuas] = useState<DuaWish[]>(loadInitialDuas);
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'attending' | 'blessings'>('attending');
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<'idle' | 'copied'>('idle');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(duas));
    } catch {
      // Ignore quota errors
    }
  }, [duas]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim() || 'Barakallahu lakuma wa baraka alaikuma.';
    if (!cleanName) return;

    const entry: DuaWish = {
      id: `dua-${Date.now()}`,
      name: cleanName,
      guests: attending === 'attending' ? guests : 0,
      attending,
      message: cleanMessage,
      createdAt: 'Just now',
    };

    setDuas((prev) => [entry, ...prev]);
    setName('');
    setMessage('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  const handleShare = async () => {
    const sharePayload = {
      title: `${EVENT_DATA.groom} & ${EVENT_DATA.bride} — ${EVENT_DATA.title}`,
      text: `${EVENT_DATA.invitationCopy} ${EVENT_DATA.groom} & ${EVENT_DATA.bride} on ${EVENT_DATA.dateDisplay} at ${EVENT_DATA.venueName}.`,
      url: window.location.href,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(sharePayload);
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback('copied');
      window.setTimeout(() => setShareFeedback('idle'), 2600);
    } catch {
      setShareFeedback('copied');
      window.setTimeout(() => setShareFeedback('idle'), 2600);
    }
  };

  return (
    <section
      aria-label="RSVP, Wall of Duas and Share Invitation"
      className="relative z-10 mx-auto w-full max-w-[660px] px-4 pb-24 pt-4 sm:px-6 sm:pb-28"
    >
      <div className="sunlit-glass-panel rounded-3xl px-6 py-12 text-[#231A15] sm:px-12 sm:py-16">
        <div className="text-center">
          <h2 className="font-display type-heading font-semibold text-[#231A15]">
            RSVP &amp; Send a Dua
          </h2>
          <p className="type-body font-ui mx-auto mt-3 max-w-[46ch] text-[#5E5046]">
            Let our families know if you will be joining us and leave a prayer for Muhammed Sanoof N &amp; Sifana M.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-9 max-w-[520px] space-y-6 border-y border-[#E4D8C6] py-8"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor={nameId} className="type-ui font-ui block font-semibold text-[#231A15]">
                Your name
              </label>
              <input
                id={nameId}
                type="text"
                required
                maxLength={70}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Amina & Family"
                className="font-ui mt-2 min-h-[44px] w-full rounded-lg border border-[#E4D8C6] bg-[#FAF7F2]/90 px-3.5 py-2.5 text-[1rem] text-[#231A15] placeholder:text-[#5E5046]/70 focus:border-[#8A6A2E] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor={guestsId} className="type-ui font-ui block font-semibold text-[#231A15]">
                Guests attending
              </label>
              <select
                id={guestsId}
                value={guests}
                disabled={attending === 'blessings'}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="font-ui mt-2 min-h-[44px] w-full rounded-lg border border-[#E4D8C6] bg-[#FAF7F2]/90 px-3.5 py-2.5 text-[1rem] text-[#231A15] focus:border-[#8A6A2E] focus:outline-none disabled:opacity-45"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="type-ui font-ui block font-semibold text-[#231A15]">Attendance</span>
            <div
              role="radiogroup"
              aria-label="Attendance preference"
              className="mt-2 grid grid-cols-2 rounded-lg border border-[#E4D8C6] bg-[#FAF7F2]/85 p-1"
            >
              <button
                type="button"
                role="radio"
                aria-checked={attending === 'attending'}
                onClick={() => setAttending('attending')}
                className={`font-ui min-h-[44px] cursor-pointer rounded-md px-3 py-2 text-[0.875rem] font-medium transition-colors duration-200 ${
                  attending === 'attending'
                    ? 'bg-[#C49D52] text-[#231A15]'
                    : 'text-[#5E5046] hover:text-[#231A15]'
                }`}
              >
                Joyfully attending
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={attending === 'blessings'}
                onClick={() => setAttending('blessings')}
                className={`font-ui min-h-[44px] cursor-pointer rounded-md px-3 py-2 text-[0.875rem] font-medium transition-colors duration-200 ${
                  attending === 'blessings'
                    ? 'bg-[#C49D52] text-[#231A15]'
                    : 'text-[#5E5046] hover:text-[#231A15]'
                }`}
              >
                Sending duas from afar
              </button>
            </div>
          </div>

          <div>
            <label htmlFor={messageId} className="type-ui font-ui block font-semibold text-[#231A15]">
              Personal prayer or blessing
            </label>
            <textarea
              id={messageId}
              rows={3}
              maxLength={280}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a prayer or warm wish for the couple..."
              className="font-ui mt-2 w-full resize-none rounded-lg border border-[#E4D8C6] bg-[#FAF7F2]/90 px-3.5 py-3 text-[1rem] text-[#231A15] placeholder:text-[#5E5046]/70 focus:border-[#8A6A2E] focus:outline-none"
            />
          </div>

          <div className="flex flex-col items-center gap-3 pt-1">
            <button
              type="submit"
              className="gold-shimmer-cta font-ui inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full px-8 py-3 text-[0.9375rem] font-semibold sm:w-auto"
            >
              Send Dua &amp; Confirm RSVP
            </button>
            {submittedNotice && (
              <p role="status" className="type-ui font-ui font-medium text-[#8A6A2E]">
                JazakAllah Khair — your dua has been added to the Wall of Duas.
              </p>
            )}
          </div>
        </form>

        {/* Wall of Duas */}
        <div className="mx-auto mt-12 max-w-[520px]">
          <h3 className="font-display type-heading text-center font-semibold text-[#231A15]">
            Wall of Duas
          </h3>

          <div className="mt-7 space-y-4">
            {duas.map((wish) => (
              <article
                key={wish.id}
                className="rounded-xl border border-[#E4D8C6] bg-[#FAF7F2]/88 px-5 py-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-[1.35rem] font-semibold text-[#231A15]">
                    {wish.name}
                  </p>
                  <p className="type-ui font-ui text-[#5E5046]">
                    {wish.attending === 'attending'
                      ? `Attending (${wish.guests})`
                      : 'Sending duas'}
                    {' · '}
                    {wish.createdAt}
                  </p>
                </div>
                <p className="type-body font-ui mt-2 text-[#231A15]">
                  “{wish.message}”
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Share & Closing Note Footer */}
        <footer className="mt-14 flex flex-col items-center border-t border-[#E4D8C6] pt-12 text-center">
          <button
            type="button"
            onClick={handleShare}
            aria-live="polite"
            className="gold-outline-cta font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full px-6 py-2.5 text-[0.875rem] font-medium"
          >
            {shareFeedback === 'copied' ? (
              <Check className="h-4 w-4 text-[#8A6A2E]" />
            ) : (
              <Share2 className="h-4 w-4 text-[#8A6A2E]" />
            )}
            <span>{shareFeedback === 'copied' ? 'Invitation link copied' : 'Share Invitation'}</span>
          </button>

          <p className="font-display mt-7 max-w-[36ch] text-[clamp(1.3rem,3vw,1.65rem)] italic text-[#231A15]">
            {EVENT_DATA.closingLine}
          </p>

          <p className="type-ui font-ui mt-4 text-[#5E5046]">
            {EVENT_DATA.groom} &amp; {EVENT_DATA.bride} · {EVENT_DATA.dateDisplay}
          </p>
        </footer>
      </div>
    </section>
  );
}
