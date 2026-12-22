import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CountdownVenueSection } from './components/CountdownVenueSection';
import { FamilySection } from './components/FamilySection';
import { HeroSection } from './components/HeroSection';
import { RoseAtmosphere } from './components/RoseAtmosphere';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ambientAudio } from './utils/ambientAudio';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [audioPlaying, setAudioPlaying] = useState(false);

  useLenisScroll(true, prefersReducedMotion);

  useEffect(() => {
    return () => {
      ambientAudio.dispose();
    };
  }, []);

  const handleToggleAudio = useCallback(() => {
    if (audioPlaying) {
      ambientAudio.stop();
      setAudioPlaying(false);
    } else {
      const started = ambientAudio.start();
      setAudioPlaying(started);
    }
  }, [audioPlaying]);

  return (
    <main className="relative min-h-screen w-full bg-[#0A0608] text-[#F7F2EB]">
      {/* Subtle drifting rose petals & warm golden motes */}
      <RoseAtmosphere prefersReducedMotion={prefersReducedMotion} />

      {/* Chapter 1 — Opening Hero (Sifana M & Muhammed Sanoof N) */}
      <HeroSection prefersReducedMotion={prefersReducedMotion} />

      {/* Chapter 2 — Family Invitation (Bride's family first) & Quranic Verse */}
      <FamilySection prefersReducedMotion={prefersReducedMotion} />

      {/* Chapter 3 — Countdown, Venue, Calendar & Minimal Closing */}
      <CountdownVenueSection prefersReducedMotion={prefersReducedMotion} />

      {/* Single minimal borderless mute/unmute icon in bottom-right corner */}
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={audioPlaying ? 'Mute ambient audio' : 'Unmute ambient audio'}
        aria-pressed={audioPlaying}
        className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#D4AF6A]/85 transition-opacity duration-200 hover:opacity-100 focus-visible:outline-[#D4AF6A]"
        style={{
          background: 'transparent',
          border: 'none',
          opacity: audioPlaying ? 0.95 : 0.72,
          filter: 'drop-shadow(0 2px 10px rgba(0, 0, 0, 0.75))',
        }}
      >
        {audioPlaying ? (
          <Volume2 className="h-5 w-5" strokeWidth={1.6} />
        ) : (
          <VolumeX className="h-5 w-5" strokeWidth={1.6} />
        )}
      </button>
    </main>
  );
}

export default App;
