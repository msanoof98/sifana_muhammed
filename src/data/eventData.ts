export interface DuaWish {
  id: string;
  name: string;
  attending: 'attending' | 'blessings';
  guests: number;
  message: string;
  createdAt: string;
}

export const EVENT_DATA = {
  title: 'Wedding Reception',
  groom: 'Muhammed Sanoof N',
  bride: 'Sifana M',
  monogramLeft: 'M',
  monogramRight: 'S',
  bismillahArabic: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  bismillahTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',
  quranVerse: '“And We created you in pairs”',
  quranReference: 'Surah An-Naba 78:8',
  invitationCopy:
    'Together with our families, we joyfully invite you to grace the Wedding Reception of',
  dateDisplay: 'Monday, 25th January 2027',
  timeDisplay: '11:00 AM – 2:00 PM IST',
  countdownTargetIso: '2027-01-25T11:00:00+05:30',
  countdownEndIso: '2027-01-25T14:00:00+05:30',
  venueName: 'Prasannalakshmi Kalyana Mandapam',
  venueAddress: 'Mercy College Junction, Nurani, Palakkad, Kerala',
  mapsUrl: 'https://maps.app.goo.gl/Zz5b4F4YeJAgBUsbA?g_st=ac',
  closingLine: 'Your presence and prayers are the greatest gift to us.',
} as const;

export const SEEDED_DUAS: DuaWish[] = [
  {
    id: 'seed-1',
    name: 'Haji Abdulla & Family',
    attending: 'attending',
    guests: 4,
    message:
      'Barakallahu lakuma wa baraka alaikuma wa jama’a bainakuma fi khair. Looking forward to celebrating with both families in Palakkad.',
    createdAt: 'Palakkad',
  },
  {
    id: 'seed-2',
    name: 'Dr. Fathima & Razak',
    attending: 'attending',
    guests: 2,
    message:
      'May Allah bless your union with endless sakinah, mawaddah, and rahmah throughout your lives together.',
    createdAt: 'Kochi',
  },
  {
    id: 'seed-3',
    name: 'Ustad Ibrahim & Zainab',
    attending: 'blessings',
    guests: 0,
    message:
      'Sending heartfelt prayers from afar. May your home always be filled with barakah, gratitude, and light.',
    createdAt: 'Kozhikode',
  },
];
