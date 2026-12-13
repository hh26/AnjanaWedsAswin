export interface CeremonyEvent {
  id: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueAddress: string;
  mapsQuery: string;
  calendarStartIso: string;
  calendarEndIso: string;
  description: string;
  themeBg: string;
  borderAccent: string;
  borderSecondary: string;
  particleKind: 'petals' | 'marigold' | 'lights' | 'jasmine';
  artworkKey: 'nichayathartham' | 'jaanavasam' | 'muhurtham' | 'reception';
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

const FULL_VENUE_ADDRESS =
  'No 220, Chennai - Theni Hwy, Kamakshi Colony, Chromepet, Tambaram, Tamil Nadu 600044 (Opp. Chrompet Railway Station)';

export const WEDDING_DATA = {
  couple: {
    bride: 'Lakshmi',
    groom: 'Aswin',
    brideFull: 'Lakshmi',
    groomFull: 'Aswin',
    hashtag: '#LakshmiWedsAswin',
    year: '2027',
    storyNote:
      'Two hearts, one shared filter-kaapi morning ritual, and a lifetime of temple-town adventures. We cannot wait to welcome you as our families unite in Chennai.',
  },
  hero: {
    dateLine: 'Wednesday, 10 March 2027',
    cityLine: 'Ananda Thirumana Maligai · Chrompet, Chennai',
    blessingSanskrit: 'ॐ श्री गणेशाय नमः',
  },
  families: {
    grandparentsLine:
      'With hearts full of joy, we look forward to your presence and blessings to celebrate the aikyam of',
    inviteVerb: 'INVITE',
    inviteLine: 'you to join us in the wedding celebrations of',
    groomParents: 'Sri C.R. Ragothaman & Smt. N. Jayachitra',
    groomSiblings: 'With Sow. R. Akshaya',
    brideParents: 'Sri S. Narasimman & Smt. N. Gowri',
    brideSiblings: 'With Smt. N. Akshaya',
  },
  venue: {
    name: 'Ananda Thirumana Maligai',
    shortLocation: 'Chrompet, Chennai',
    address: FULL_VENUE_ADDRESS,
    landmark: 'Opp. Chrompet Railway Station',
    mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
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
      id: 'nichayathartham',
      title: 'NICHIYADARTHAM',
      subtitle: 'Formal Betrothal & Lagna Patrika',
      dateLabel: 'Tue · 9 Mar 2027',
      timeLabel: '10:00 AM Onwards',
      venueName: 'Ananda Thirumana Maligai',
      venueAddress: FULL_VENUE_ADDRESS,
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270309T100000',
      calendarEndIso: '20270309T130000',
      description:
        'Both families exchange tambulam, silks, and blessings as the Lagna Patrika is read aloud beside the glowing brass kuthuvilakku.',
      themeBg: '#f8efe0',
      borderAccent: '#8b1e20',
      borderSecondary: '#c9a24a',
      particleKind: 'jasmine',
      artworkKey: 'nichayathartham',
    },
    {
      id: 'jaanavasam',
      title: 'JAANAVASAM',
      subtitle: 'Groom’s Palanquin Procession & Nadaswaram',
      dateLabel: 'Tue · 9 Mar 2027',
      timeLabel: '6:00 PM Onwards',
      venueName: 'Ananda Thirumana Maligai',
      venueAddress: FULL_VENUE_ADDRESS,
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270309T180000',
      calendarEndIso: '20270309T203000',
      description:
        'A joyful twilight procession with the royal pallak (palanquin), jasmine garlands, nadaswaram & thavil melodies, and warm brass lanterns.',
      themeBg: '#f8efe0',
      borderAccent: '#8b1e20',
      borderSecondary: '#c9a24a',
      particleKind: 'lights',
      artworkKey: 'jaanavasam',
    },
    {
      id: 'muhurtham',
      title: 'MUHURTHAM',
      subtitle: 'Kashi Yatre, Oonjal & Mangalya Dharanam',
      dateLabel: 'Wed · 10 Mar 2027',
      timeLabel: '7:30 AM – 9:00 AM',
      venueName: 'Ananda Thirumana Maligai',
      venueAddress: FULL_VENUE_ADDRESS,
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270310T073000',
      calendarEndIso: '20270310T090000',
      description:
        'Sacred wedding rituals — Kashi Yatre, Oonjal, and tying the Mangalya beneath a jasmine-draped mandapam — followed by a grand banana-leaf feast.',
      themeBg: '#f8efe0',
      borderAccent: '#8b1e20',
      borderSecondary: '#c9a24a',
      particleKind: 'petals',
      artworkKey: 'muhurtham',
    },
    {
      id: 'reception',
      title: 'RECEPTION',
      subtitle: 'Evening Blessings & Celebratory Dinner',
      dateLabel: 'Wed · 10 Mar 2027',
      timeLabel: '7:00 PM Onwards',
      venueName: 'Ananda Thirumana Maligai',
      venueAddress: FULL_VENUE_ADDRESS,
      mapsQuery: 'Ananda Thirumana Maligai Chromepet Chennai',
      calendarStartIso: '20270310T190000',
      calendarEndIso: '20270310T223000',
      description:
        'An evening under warm festoon lights with music, heartfelt wishes, and a celebratory South Indian banquet.',
      themeBg: '#f8efe0',
      borderAccent: '#8b1e20',
      borderSecondary: '#c9a24a',
      particleKind: 'lights',
      artworkKey: 'reception',
    },
  ] as CeremonyEvent[],
  thingsToKnow: [
    {
      label: 'HASHTAG',
      value: '#LakshmiWedsAswin',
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
      label: 'PARKING & LANDMARK',
      value: 'Opp. Chrompet Railway Station',
      detail: 'Dedicated on-site parking & guest drop-off right at Ananda Thirumana Maligai on GST Road.',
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
      title: 'Chrompet, Tambaram & MGR Chennai Central',
      distance: 'Right opposite Chrompet Station',
      details: 'Suburban trains from Beach/Tambaram stop directly opposite the hall; Bengaluru trains (Shatabdi, Vande Bharat, Lalbagh, Kaveri Express) connect via Chennai Central.',
      mapsQuery: 'Chromepet Railway Station Chennai',
    },
  ] as TravelItem[],
  footer: {
    closingMessage: 'With hearts full of joy, our families look forward to your presence and blessings.',
  },
};
