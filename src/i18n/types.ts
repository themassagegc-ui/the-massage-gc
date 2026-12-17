export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  common: {
    skip: string;
  };
  nav: {
    about: string;
    treatments: string;
    experience: string;
    gallery: string;
    reviews: string;
    location: string;
    book: string;
    menuOpen: string;
    menuClose: string;
    language: string;
  };
  hero: {
    titleA: string;
    titleB: string;
    subtitle: string;
    intro: string;
    ctaPrimary: string;
    ctaSecondary: string;
    proofRating: string;
    proofSessions: string;
    proofLanguages: string;
    scroll: string;
    imageAlt: string;
  };
  about: {
    title: string;
    body: string;
    techniquesTitle: string;
    techniques: [string, string, string, string];
    signatureName: string;
    signatureRole: string;
    imageAlt: string;
  };
  treatments: {
    title: string;
    intro: string;
    premium: string;
    min: string;
    book: string;
    holidayNote: string;
    payment: string;
  };
  experience: {
    title: string;
    steps: Array<{ title: string; text: string }>;
  };
  gallery: {
    title: string;
    alts: [string, string, string, string, string];
    view: string;
    close: string;
    prev: string;
    next: string;
  };
  reviews: {
    title: string;
    rating: string;
    count: string;
    translated: string;
    google: string;
    viewAll: string;
    leave: string;
  };
  location: {
    title: string;
    areas: string;
    directions: string;
    hoursTitle: string;
    hours: Array<{ days: string; time: string }>;
    mapTitle: string;
    mapLoad: string;
    mapExternal: string;
    country: string;
  };
  booking: {
    title: string;
    text: string;
    primary: string;
    secondary: string;
  };
  footer: {
    tagline: string;
    exploreTitle: string;
    visitTitle: string;
    contactTitle: string;
    rights: string;
  };
  whatsapp: {
    aria: string;
  };
}

export interface TreatmentCopy {
  name: string;
  summary: string;
  highlights: [string, string, string];
}
