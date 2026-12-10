export interface EventScheduleItem {
  label: string;
  time: string;
}

export interface WeddingEvent {
  title: string;
  hindi: string;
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
  groomName: "Ansh",
  groomShortName: "Ansh",
  groomInitial: "A",
  groomParents: "S/o Smt. & Shri Sharma",

  brideName: "Lby",
  brideShortName: "Lby",
  brideInitial: "L",
  brideParents: "D/o Smt. & Shri Kapoor",

  // Occasion & Headline
  occasion: "Wedding",
  occasionLong: "Shubh Vivah",
  inviters: "Sharma & Kapoor\nFamilies",
  relationText: "of their beloved son",
  hashtag: "#AnshWedsLby",

  // Primary countdown & scratch-to-reveal target
  countdownTargetISO: "2027-02-20T19:00:00+05:30",
  scratchRevealEvent: "Shubh Vivah",
  scratchRevealTitle: "Shubh Vivah",
  countdownDateLabel: "Saturday, 20th February 2027",
  countdownTimeLabel: "07:00 PM Onwards",

  // Sacred Sanskrit / Hindi Verses
  openingVerse: {
    sanskrit: "गृह्णामि ते सौभगत्वाय हस्तम्",
    translation: "“I take your hand for lifelong happiness and companionship”",
    reference: "Rigveda 10.85.36",
  },
  vowSection: {
    leadIn: "taking.....",
    hindi: "सात फेरे",
    label: "Saat Phere",
  },
  ganeshInvocation: {
    sanskrit: "ॐ श्री गणेशाय नमः",
    translation: "With the divine blessings of Lord Ganesha",
  },
  countdownBlessing: "शुभ मंगलम",
  closingVerse: {
    sanskrit: "सखा सप्तपदा भव सखायौ सप्तपदा बभूव ।",
    translation:
      "“With seven steps together we become lifelong friends; may our bond remain eternal and filled with joy”",
    reference: "Saptapadi · Vivah Sanskar",
  },
  footerBlessing: {
    sanskrit: "मंगलम् भगवान् विष्णुः मंगलम् गरुडध्वजः",
    translation: "May the Almighty bless you both with eternal joy and harmony",
    closingWord: "Shubham",
  },

  // Letter & Blessings
  letter:
    "By the grace of God and the blessings of our elders, we joyfully invite you to be part of our wedding celebrations. Your presence, love, and warm wishes would mean the world to us as we begin this sacred journey together.",
  blessingsIntro:
    "Your presence and blessings are the greatest gift we could ask for.",
  blessings: [
    {
      title: "Your Presence",
      text: "Your love, laughter, and warm wishes are gift enough for us.",
    },
    {
      title: "Your Blessings",
      text: "Please bless us with your heartfelt prayers as we begin this sacred chapter together.",
    },
  ] as BlessingItem[],

  // Events
  events: [
    {
      title: "Haldi Ceremony",
      hindi: "हल्दी",
      day: "Thursday",
      date: "18th February 2027",
      time: "11:00 AM",
      startISO: "2027-02-18T11:00:00+05:30",
      durationHours: 3,
      place: "At Our Residence",
      address: "Civil Lines, New Delhi",
      mapsLink: "",
      mapEmbed: "Civil Lines, New Delhi",
      enabled: true,
    },
    {
      title: "Mehendi & Sangeet",
      hindi: "मेहंदी व संगीत",
      day: "Friday",
      date: "19th February 2027",
      time: "05:00 PM Onwards",
      startISO: "2027-02-19T17:00:00+05:30",
      durationHours: 5,
      place: "The Heritage Courtyard",
      address: "MG Road, New Delhi",
      mapsLink: "https://www.google.com/maps/search/?api=1&query=New+Delhi",
      mapEmbed: "lucknow, India",
      enabled: true,
    },
    {
      title: "Shubh Vivah",
      hindi: "शुभ विवाह",
      day: "Saturday",
      date: "20th February 2027",
      time: "07:00 PM Onwards",
      startISO: "2027-02-20T19:00:00+05:30",
      durationHours: 5,
      place: "Royal Palace Greens",
      address: "NH-8, Aerocity, New Delhi",
      mapsLink: "https://www.google.com/maps/search/?api=1&query=Aerocity+New+Delhi",
      mapEmbed: "Aerocity, New Delhi",
      schedule: [
        { label: "Baraat Swagat", time: "07:00 PM" },
        { label: "Varmala & Jaimala", time: "08:30 PM" },
        { label: "Dinner & Pheras", time: "10:00 PM" },
      ],
      enabled: true,
    },
    {
      title: "Reception",
      hindi: "आशीर्वाद समारोह",
      day: "Sunday",
      date: "21st February 2027",
      time: "07:30 PM",
      startISO: "2027-02-21T19:30:00+05:30",
      durationHours: 4,
      place: "Royal Palace Greens",
      address: "NH-8, Aerocity, New Delhi",
      mapsLink: "https://www.google.com/maps/search/?api=1&query=Aerocity+New+Delhi",
      mapEmbed: "Aerocity, New Delhi",
      enabled: true,
    },
  ] as WeddingEvent[],

  // Hosts & RSVP Contact
  hosts: [
    {
      familyLabel: "Groom's Family",
      name: "Ansh",
      parents: "S/o Smt. & Shri Sharma",
      phone: "+919876543210",
      phoneDisplay: "+91 98765 43210",
    },
    {
      familyLabel: "Bride's Family",
      name: "Lby",
      parents: "D/o Smt. & Shri Kapoor",
      phone: "+919876543211",
      phoneDisplay: "+91 98765 43211",
    },
  ] as HostCard[],

  whatsappNumber: "+919876543210",
  primaryContactNumber: "+919876543210",
  regardsLine1: "Sharma & Kapoor Families",
  regardsLine2: "All Relatives & Friends",
  siteUrl: "",
  hasMusic: true,
  // Put your MP3 in `public/song.mp3` and set "/song.mp3" here (or leave "" for built-in instrumental)
  musicFile: "",
};
