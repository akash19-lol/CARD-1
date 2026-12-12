export interface EventScheduleItem {
  label: string;
  time: string;
}

export interface WeddingEvent {
  title: string;
  urdu: string;
  day: string;
  date: string;
  time: string;
  startISO: string;
  durationHours: number;
  place: string;
  address: string;
  mapsLink: string;
  mapEmbed: string;
  schedule?: EventScheduleItem[];
  enabled: boolean;
}

export interface BlessingItem {
  title: string;
  text: string;
}

export interface HostCard {
  familyLabel: string;
  name: string;
  parents: string;
  phone: string;
  phoneDisplay: string;
}

export const weddingConfig = {
  // Couple details
  groomName: "Mohammed Siddiq",
  groomShortName: "Siddiq",
  groomInitial: "S",
  groomParents: "S/o Fasiya Firdose",

  brideName: "Ariba Fatma",
  brideShortName: "Ariba",
  brideInitial: "A",
  brideParents: "D/o Kaneez Fatima",

  // Occasion & Headline
  occasion: "Walima",
  occasionLong: "Dawat-e-Walima",
  inviters: "Syed Family\n&\nLari Family",
  relationText: "of their beloved son",
  hashtag: "#SIDDIQWEDSARIBA",

  // Primary countdown & scratch-to-reveal target
  countdownTargetISO: "2027-01-02T20:00:00+05:30",
  scratchRevealEvent: "Dawat-e-Walima",
  scratchRevealTitle: "Dawat-e-Walima",
  countdownDateLabel: "Saturday, 02nd January 2027",
  countdownTimeLabel: "08:00 PM",

  // Sacred Islamic Verses
  openingVerse: {
    arabic: "وَخَلَقْنَاكُمْ أَزْوَاجًا",
    translation: "“And We created you in pairs”",
    reference: "Qur'an 78:8",
  },
  vowSection: {
    leadIn: "saying.....",
    urdu: "قبول ہے",
    label: "Qubool Hai",
  },
  bismillah: {
    arabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    translation: "In the name of Allah, the Most Beneficent, the Most Merciful",
  },
  countdownBlessing: "إِنْ شَاءَ ٱللَّٰهُ",
  closingVerse: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا",
    translation:
      "“And of His signs is that He created for you, from yourselves, mates that you may find tranquility in them”",
    reference: "Qur'an Ar-Rum 30:21",
  },
  footerBlessing: {
    arabic: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    translation: "May Allah bless you both and unite you in goodness",
    closingWord: "Ameen",
  },

  // Letter & Blessings
  letter:
    "By the grace of Allah, we joyfully invite you to be part of our celebrations. Your presence, prayers, and duas would mean the world to us as we begin this new journey together.",
  blessingsIntro:
    "Your presence and duas are the greatest gift we could ask for.",
  blessings: [
    {
      title: "Your Presence",
      text: "Your love, laughter, and prayers are gift enough for us.",
    },
    {
      title: "Your Duas",
      text: "Please keep us in your prayers as we begin this new chapter, by the will of Allah.",
    },
  ] as BlessingItem[],

  // Events
  events: [
    {
      title: "Haldi & Mehendi",
      urdu: "ہلدی و مہندی",
      day: "Friday",
      date: "19th February 2027",
      time: "05:00 PM Onwards",
      startISO: "2027-02-19T17:00:00+05:30",
      durationHours: 4,
      place: "At Our Residence",
      address: "Civil Lines, Lucknow",
      mapsLink: "",
      mapEmbed: "Civil Lines, Lucknow",
      enabled: false,
    },
    {
      title: "Nikah Ceremony",
      urdu: "نکاح",
      day: "Saturday",
      date: "20th February 2027",
      time: "07:00 PM Onwards",
      startISO: "2027-02-20T19:00:00+05:30",
      durationHours: 5,
      place: "Royal Heritage Lawn",
      address: "Gomti Nagar, Lucknow",
      mapsLink: "https://www.google.com/maps/search/?api=1&query=Gomti+Nagar+Lucknow",
      mapEmbed: "Gomti Nagar, Lucknow",
      schedule: [
        { label: "Baraat Arrival", time: "07:00 PM" },
        { label: "Nikah Khwani", time: "08:30 PM" },
        { label: "Dinner & Rukhsati", time: "09:30 PM" },
      ],
      enabled: false,
    },
    {
      title: "Dawat-e-Walima",
      urdu: "دعوتِ ولیمہ",
      day: "Saturday",
      date: "02nd January 2027",
      time: "08:00 PM",
      startISO: "2027-01-02T20:00:00+05:30",
      durationHours: 4,
      place: "The Crystal Palace Convention Centre",
      address: "Thanisandra Main Road, Bengaluru",
      mapsLink:
        "https://www.google.com/maps/search/?api=1&query=The+Crystal+Palace+Convention+Centre+Thanisandra+Main+Road+Bengaluru",
      mapEmbed:
        "The Crystal Palace Convention Centre, Thanisandra Main Road, Bengaluru",
      enabled: true,
    },
  ] as WeddingEvent[],

  // Hosts & RSVP Contact
  hosts: [
    {
      familyLabel: "Groom's Family",
      name: "Mohammed Siddiq",
      parents: "S/o Fasiya Firdose",
      phone: "+919876543210",
      phoneDisplay: "+91 98765 43210",
    },
    {
      familyLabel: "Bride's Family",
      name: "Ariba Fatma",
      parents: "D/o Kaneez Fatima",
      phone: "+919876543211",
      phoneDisplay: "+91 98765 43211",
    },
  ] as HostCard[],

  whatsappNumber: "+919876543210",
  primaryContactNumber: "+919876543210",
  regardsLine1: "Syed Family & Lari Family",
  regardsLine2: "All Relatives & Friends",
  siteUrl: "",
  hasMusic: true,
  // Put any Nasheed / Duff / Instrumental MP3 in `public/song.mp3` and set "/song.mp3" here,
  // or leave "" for the built-in Sufi Maqam Hijaz Oud & Nay instrumental
  musicFile: "",
};
