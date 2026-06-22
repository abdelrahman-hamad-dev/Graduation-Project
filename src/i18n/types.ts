export type Language = "ar" | "en";

export type Direction = "rtl" | "ltr";

export const LANGUAGES: { code: Language; nativeLabel: string }[] = [
  { code: "ar", nativeLabel: "العربية" },
  { code: "en", nativeLabel: "English" }
];

export const DEFAULT_LANGUAGE: Language = "ar";
export const STORAGE_KEY = "app-language";

export type ConsultationTypeKey = "Family" | "Property" | "Corporate" | "Criminal" | "Immigration";

export type LawyerTranslation = {
  description: string;
  address: string;
  workingHours: string;
  availableSlots: string[];
  experience: string[];
};

export type Translations = {
  app: {
    title: string;
  };
  common: {
    back: string;
    backToLanding: string;
    backToLawyers: string;
    mock: string;
    off: string;
    light: string;
  };
  nav: {
    brand: string;
    subtitle: string;
    chat: string;
    history: string;
    lawyers: string;
    settings: string;
    profile: string;
    logout: string;
    exitIncognito: string;
    lawyersTooltip: string;
  };
  landing: {
    badge: string;
    title: string;
    subtitle: string;
    incognito: {
      title: string;
      description: string;
      lawyersNote: string;
      button: string;
    };
    login: {
      title: string;
      description: string;
      button: string;
    };
    signup: {
      title: string;
      description: string;
      button: string;
    };
    footerTip: string;
  };
  auth: {
    login: {
      title: string;
      subtitle: string;
      email: string;
      password: string;
      emailPlaceholder: string;
      passwordPlaceholder: string;
      submit: string;
      newHere: string;
      createAccount: string;
    };
    signup: {
      title: string;
      subtitle: string;
      fullName: string;
      email: string;
      password: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      passwordPlaceholder: string;
      submit: string;
      hasAccount: string;
      login: string;
    };
  };
  chat: {
    title: string;
    subtitle: string;
    incognitoNote: string;
    jumpToLatest: string;
    attached: string;
    remove: string;
    queryLabel: string;
    queryPlaceholder: string;
    upload: string;
    send: string;
  };
  history: {
    title: string;
    subtitle: string;
    lastUpdated: string;
  };
  profile: {
    title: string;
    subtitle: string;
    plan: string;
    planValue: string;
    memberSince: string;
  };
  lawyers: {
    title: string;
    subtitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    filterLabel: string;
    allTypes: string;
    noMatches: string;
    noMatchesHint: string;
    perConsult: string;
  };
  lawyerProfile: {
    notFound: string;
    notFoundHint: string;
    backToLawyers: string;
    contactInfo: string;
    address: string;
    phone: string;
    workingHours: string;
    availableSlots: string;
    bookConsultation: string;
    booked: string;
    bookingNote: string;
    experience: string;
  };
  settings: {
    title: string;
    subtitle: string;
    notifications: {
      title: string;
      description: string;
    };
    theme: {
      title: string;
      description: string;
    };
    language: {
      title: string;
      description: string;
    };
  };
  mock: {
    consultationTypes: Record<ConsultationTypeKey, string>;
    chat: {
      seedMessages: { role: "user" | "system"; text: string }[];
      mockReply: string;
    };
    history: {
      conversations: { id: string; title: string; updatedAt: string }[];
    };
    lawyers: Record<string, LawyerTranslation>;
  };
};
