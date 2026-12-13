export interface CeremonyEvent {
  id: string;
  title: string;
  indicTitle: string;
  subtitle: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueAddress: string;
  mapsQuery: string;
  calendarStartIso: string; // YYYYMMDDTHHMMSS
  calendarEndIso: string;
  description: string;
  attire: string;
  themeBg: string;
  themeAccent: string;
  particleKind: 'petals' | 'marigold' | 'lights' | 'jasmine';
  artworkKey: 'vritham' | 'nichayathartham' | 'jaanavasam' | 'muhurtham' | 'reception';
}

export interface InfoTile {
  label: string;
  value: string;
  detail: string;
  icon: 'hash' | 'sun' | 'shirt' | 'car' | 'utensils' | 'sparkles';
}

export interface TravelItem {
  category: string;
  title: string;
  distance: string;
  details: string;
  mapsQuery?: string;
}

export const WEDDING_DATA = {
  couple: {
    bride: 'Anjana',
    groom: 'Aswin',
    brideFull: 'Anjana',
    groomFull: 'Aswin',
    hashtag: '#AnjanaWedsAswin',
    year: '2027',
    storyNote:
      'Rooted in Kannadiga warmth, filter-kaapi mornings, and timeless traditions — our two families come together in Chennai to celebrate a lifetime of love, laughter, and togetherness.',
  },
  hero: {
    dateLine: 'Wednesday, 10 March 2027',
    cityLine: 'Ananda Thirumana Maligai · Chrompet, Chennai',
    blessingSanskrit: 'ॐ श्री गणेशाय नमः',
    blessingKannada: 'ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ',
  },
  families: {
    grandparentsLine:
      'With the blessings of our elders and grandparents, our families joyfully',
    inviteVerb: 'INVITE',
    inviteLine: 'you to join us in the wedding celebrations of',
    brideParents: 'Bride’s Family',
    brideOrigin: 'Bengaluru & Chennai',
    groomParents: 'Groom’s Family',
    groomOrigin: 'Bengaluru & Chennai',
  },
  muhurthamIso: '2027-03-10T07:30:00+05:30',
  keyDates: [
    {
      label: 'THE WEDDING · MUHURTHAM',
      date: 'Wed, 10 Mar 2027',
      time: '7:30 AM – 9:00 AM',
      venue: 'Ananda Thirumana Maligai, Chrompet',
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270310T073000',
      calendarEndIso: '20270310T090000',
    },
    {
      label: 'THE RECEPTION',
      date: 'Wed, 10 Mar 2027',
      time: '7:00 PM Onwards',
      venue: 'Ananda Thirumana Maligai, Chrompet',
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270310T190000',
      calendarEndIso: '20270310T223000',
    },
  ],
  ceremonies: [
    {
      id: 'vritham',
      title: 'VRITHAM',
      indicTitle: 'ವ್ರತಂ',
      subtitle: 'Sacred Purification & Kaappu Kattu',
      dateLabel: 'Mon · 8 Mar 2027',
      timeLabel: '7:30 AM – 9:30 AM',
      venueName: 'Ananda Thirumana Maligai, Chrompet',
      venueAddress: 'Chrompet, Chennai',
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270308T073000',
      calendarEndIso: '20270308T093000',
      description:
        'A serene morning ritual invoking ancestral blessings, tying the sacred turmeric thread (kaappu) and lighting the ceremonial homam before festivities begin.',
      attire: 'Traditional Silk Saree & Panchakacham / Veshti',
      themeBg: '#9a5f08',
      themeAccent: '#f2c864',
      particleKind: 'marigold',
      artworkKey: 'vritham',
    },
    {
      id: 'nichayathartham',
      title: 'NICHIYADARTHAM',
      indicTitle: 'ನಿಶ್ಚಿತಾರ್ಥ',
      subtitle: 'Formal Betrothal & Lagna Patrika',
      dateLabel: 'Tue · 9 Mar 2027',
      timeLabel: '10:00 AM Onwards',
      venueName: 'Ananda Thirumana Maligai, Chrompet',
      venueAddress: 'Chrompet, Chennai',
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270309T100000',
      calendarEndIso: '20270309T130000',
      description:
        'Both Kannadiga families exchange tambulam, Mysore silks, and blessings as the Lagna Patrika is read aloud beside the glowing brass kuthuvilakku.',
      attire: 'Mysore Silk Saree & Traditional Veshti',
      themeBg: '#0b4a3a',
      themeAccent: '#1a7558',
      particleKind: 'jasmine',
      artworkKey: 'nichayathartham',
    },
    {
      id: 'jaanavasam',
      title: 'JAANAVASAM',
      indicTitle: 'ಜಾನವಾಸ',
      subtitle: 'Groom’s Evening Procession & Nadaswaram',
      dateLabel: 'Tue · 9 Mar 2027',
      timeLabel: '6:00 PM Onwards',
      venueName: 'Ananda Thirumana Maligai, Chrompet',
      venueAddress: 'Chrompet, Chennai',
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270309T180000',
      calendarEndIso: '20270309T203000',
      description:
        'A joyful twilight procession with jasmine garlands, nadaswaram melodies, and warm brass lanterns welcoming the groom to the wedding mandapa.',
      attire: 'Festive Silk Kurta, Lehenga or Mysore Silk',
      themeBg: '#5c2c16',
      themeAccent: '#d98a3c',
      particleKind: 'lights',
      artworkKey: 'jaanavasam',
    },
    {
      id: 'muhurtham',
      title: 'MUHURTHAM',
      indicTitle: 'ಶುಭ ಮುಹೂರ್ತ',
      subtitle: 'Kashi Yatre, Oonjal, Dhare Herdu & Mangalya Dharanam',
      dateLabel: 'Wed · 10 Mar 2027',
      timeLabel: '7:30 AM – 9:00 AM',
      venueName: 'Ananda Thirumana Maligai, Chrompet',
      venueAddress: 'Chrompet, Chennai',
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270310T073000',
      calendarEndIso: '20270310T090000',
      description:
        'Sacred Kannadiga wedding rituals — Kashi Yatre, Jeerige Bella, Dhare Herdu, and tying the Mangalya beneath a jasmine-draped mandapam — followed by a grand banana-leaf feast.',
      attire: 'Classic Mysore / Kanjeevaram Silk & Angavastram',
      themeBg: '#6e1012',
      themeAccent: '#a3221f',
      particleKind: 'petals',
      artworkKey: 'muhurtham',
    },
    {
      id: 'reception',
      title: 'RECEPTION',
      indicTitle: 'ಆರತಕ್ಷತೆ',
      subtitle: 'Evening Blessings & Celebratory Dinner',
      dateLabel: 'Wed · 10 Mar 2027',
      timeLabel: '7:00 PM Onwards',
      venueName: 'Ananda Thirumana Maligai, Chrompet',
      venueAddress: 'Chrompet, Chennai',
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270310T190000',
      calendarEndIso: '20270310T223000',
      description:
        'An evening under warm festoon lights with music, heartfelt wishes, and a celebratory South Indian & Karnataka-inspired banquet.',
      attire: 'Evening Silk, Bandhgala, Saree or Gown',
      themeBg: '#1a2552',
      themeAccent: '#2e3f86',
      particleKind: 'lights',
      artworkKey: 'reception',
    },
  ] as CeremonyEvent[],
  thingsToKnow: [
    {
      label: 'HASHTAG',
      value: '#AnjanaWedsAswin',
      detail: 'Tag your candid moments & filter-kaapi cheers!',
      icon: 'hash',
    },
    {
      label: 'WEATHER',
      value: '26°C – 33°C · Warm Coastal Breeze',
      detail: 'Early March in Chennai is warm during the day with pleasant evenings; breathable silks recommended.',
      icon: 'sun',
    },
    {
      label: 'DRESS CODE',
      value: 'Traditional South Indian',
      detail: 'Mysore silk, Kanjeevaram, veshti & fresh jasmine flowers warmly encouraged.',
      icon: 'shirt',
    },
    {
      label: 'PARKING & VALET',
      value: 'On-Site Parking',
      detail: 'Dedicated parking & guest drop-off right at Ananda Thirumana Maligai, Chrompet.',
      icon: 'car',
    },
  ] as InfoTile[],
  travelGuide: [
    {
      category: 'AIRPORT',
      title: 'Chennai International Airport (MAA)',
      distance: '10–15 mins to Chrompet',
      details: 'Ananda Thirumana Maligai is just a quick drive south along GST Road from the airport via Tirusulam & Pallavaram.',
      mapsQuery: 'Chennai International Airport',
    },
    {
      category: 'RAILWAY',
      title: 'Tambaram & MGR Chennai Central',
      distance: '10 mins (Tambaram) · 45 mins (Central)',
      details: 'Overnight & daytime trains from Bengaluru (Shatabdi, Vande Bharat, Lalbagh, Kaveri Express) connect easily; suburban trains also stop at Chrompet Station.',
      mapsQuery: 'Chromepet Railway Station Chennai',
    },
  ] as TravelItem[],
  footer: {
    closingMessage: 'Our families look forward to welcoming you with love and blessings.',
  },
};
