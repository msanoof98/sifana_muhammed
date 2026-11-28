export interface CountdownState {
  phase: 'upcoming' | 'live' | 'past';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function computeCountdown(targetIso: string, endIso: string): CountdownState {
  const now = Date.now();
  const target = new Date(targetIso).getTime();
  const end = new Date(endIso).getTime();

  if (now >= end) {
    return { phase: 'past', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  if (now >= target) {
    return { phase: 'live', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diffSec = Math.floor((target - now) / 1000);
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;

  return { phase: 'upcoming', days, hours, minutes, seconds };
}
