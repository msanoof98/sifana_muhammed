import { useCallback, useEffect, useState } from 'react';
import { CountdownVenueSection } from './components/CountdownVenueSection';
import { HeroSection } from './components/HeroSection';
import { RaeaBackdrop } from './components/RaeaBackdrop';
import { ThresholdGate } from './components/ThresholdGate';
import { WallOfDuasSection } from './components/WallOfDuasSection';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { ambientAudio } from './utils/ambientAudio';

export function App() {
  const prefersReducedMotion = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const [gateMounted, setGateMounted] = useState(true);
  const [revealReady, setRevealReady] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  // Lock vertical scroll while threshold gate is active
  useEffect(() => {
    const locked = !revealReady;
    document.documentElement.style.overflowY = locked ? 'hidden' : 'auto';
    document.body.style.overflowY = locked ? 'hidden' : 'auto';
    return () => {
      document.documentElement.style.overflowY = 'auto';
      document.body.style.overflowY = 'auto';
    };
  }, [revealReady]);

  useEffect(() => {
    return () => {
      ambientAudio.dispose();
    };
  }, []);

  useLenisScroll(revealReady, prefersReducedMotion);

  const handleEnter = useCallback(() => {
    setEntered(true);
    const started = ambientAudio.start();
    if (started) {
      setAudioPlaying(true);
    }
  }, []);

  const handleGateExited = useCallback(() => {
    setGateMounted(false);
  }, []);

  const handleRevealComplete = useCallback(() => {
    setRevealReady(true);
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
    <main className="relative min-h-screen w-full text-[#231A15]">
      <RaeaBackdrop
        entered={entered}
        prefersReducedMotion={prefersReducedMotion}
        onRevealComplete={handleRevealComplete}
      />

      {gateMounted && (
        <ThresholdGate
          prefersReducedMotion={prefersReducedMotion}
          onEnter={handleEnter}
          onExited={handleGateExited}
        />
      )}

      <HeroSection
        revealReady={revealReady}
        prefersReducedMotion={prefersReducedMotion}
        audioPlaying={audioPlaying}
        onToggleAudio={handleToggleAudio}
      />

      {revealReady && (
        <>
          <CountdownVenueSection prefersReducedMotion={prefersReducedMotion} />
          <WallOfDuasSection />
        </>
      )}
    </main>
  );
}

export default App;
