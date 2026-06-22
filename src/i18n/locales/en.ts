import type { Translations } from "../types";

const en: Translations = {
  app: {
    title: "Legal Consultation Platform"
  },
  common: {
    back: "Back",
    backToLanding: "Back to landing",
    backToLawyers: "Back to lawyers",
    mock: "Mock",
    off: "Off",
    light: "Light"
  },
  nav: {
    brand: "Legal Consult",
    subtitle: "Frontend prototype",
    chat: "Chat",
    history: "History",
    lawyers: "Lawyers",
    settings: "Settings",
    profile: "Profile",
    logout: "Logout",
    exitIncognito: "Exit incognito",
    lawyersTooltip: "Login/Signup required to access lawyers"
  },
  landing: {
    badge: "frontend prototype",
    title: "Legal Consultation Platform",
    subtitle:
      "Chat with a legal assistant, browse lawyers, and book consultations. Built mobile-first with a clean, modern UI and mock data only.",
    incognito: {
      title: "Incognito",
      description: "Access the chat only.",
      lawyersNote: "Login/Signup required to access lawyers.",
      button: "Continue incognito"
    },
    login: {
      title: "Log in",
      description: "Unlock chat + lawyers, profile, and bookings.",
      button: "Go to login"
    },
    signup: {
      title: "Sign up",
      description: "Create an account to access the full app.",
      button: "Create account"
    },
    footerTip: "Tip: Login/Signup is simulated — any inputs will “log you in” using mock user state."
  },
  auth: {
    login: {
      title: "Welcome back",
      subtitle: "Log in to access chat and lawyers.",
      email: "Email",
      password: "Password",
      emailPlaceholder: "you@example.com",
      passwordPlaceholder: "••••••••",
      submit: "Log in",
      newHere: "New here?",
      createAccount: "Create an account"
    },
    signup: {
      title: "Create your account",
      subtitle: "Sign up to access chat and lawyers.",
      fullName: "Full name",
      email: "Email",
      password: "Password",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@example.com",
      passwordPlaceholder: "Create a password",
      submit: "Sign up",
      hasAccount: "Already have an account?",
      login: "Log in"
    }
  },
  chat: {
    title: "Chat",
    subtitle: "Ask a question. This is a UI prototype with mock responses.",
    incognitoNote: "Incognito mode: Login/Signup required to access lawyers.",
    jumpToLatest: "Jump to latest",
    attached: "Attached: {name}",
    remove: "Remove",
    queryLabel: "Enter legal query",
    queryPlaceholder: "Enter legal query",
    upload: "Upload",
    send: "Send"
  },
  history: {
    title: "Conversation history",
    subtitle: "Mock list of recent conversations.",
    lastUpdated: "Last updated: {date}"
  },
  profile: {
    title: "Profile",
    subtitle: "Mock user profile.",
    plan: "Plan",
    planValue: "Standard (mock)",
    memberSince: "Member since"
  },
  lawyers: {
    title: "Lawyers",
    subtitle: "Search and filter by consultation type.",
    searchLabel: "Search lawyer by name",
    searchPlaceholder: "Search lawyer by name",
    filterLabel: "Filter option",
    allTypes: "All types",
    noMatches: "No matches",
    noMatchesHint: "Try a different name or filter.",
    perConsult: "/consult"
  },
  lawyerProfile: {
    notFound: "Lawyer not found",
    notFoundHint: "Return to the lawyers list.",
    backToLawyers: "Back to lawyers",
    contactInfo: "Contact info",
    address: "Address",
    phone: "Phone number",
    workingHours: "Working hours",
    availableSlots: "Available time slots",
    bookConsultation: "Book consultation",
    booked: "Booked (mock): {slot}",
    bookingNote: "Booking is simulated in state only.",
    experience: "Case studies / experience"
  },
  settings: {
    title: "App settings",
    subtitle: "Manage your preferences.",
    notifications: {
      title: "Notifications",
      description: "Mock preference."
    },
    theme: {
      title: "Theme",
      description: "Light (prototype)."
    },
    language: {
      title: "Language",
      description: "Choose your preferred language."
    }
  },
  mock: {
    consultationTypes: {
      Family: "Family",
      Property: "Property",
      Corporate: "Corporate",
      Criminal: "Criminal",
      Immigration: "Immigration"
    },
    chat: {
      seedMessages: [
        {
          role: "system",
          text: "Hi — I’m your legal assistant. Ask a legal question and I’ll help you draft next steps (mock UI only)."
        },
        {
          role: "user",
          text: "My landlord won’t return my security deposit. What should I do?"
        },
        {
          role: "system",
          text: "First, check your lease and local timelines. Gather photos, move-out checklist, and written communication. Then send a written demand letter requesting the deposit and itemized deductions by a deadline."
        }
      ],
      mockReply:
        "Thanks — here’s a suggested approach (mock): outline the facts, identify jurisdiction-specific deadlines, gather evidence, and consider a short consultation for a tailored strategy."
    },
    history: {
      conversations: [
        { id: "c1", title: "Security deposit dispute", updatedAt: "Today" },
        { id: "c2", title: "Contract review for freelancer", updatedAt: "Yesterday" },
        { id: "c3", title: "Family custody schedule question", updatedAt: "Last week" }
      ]
    },
    lawyers: {
      l_001: {
        description: "Family law specialist focused on custody, divorce mediation, and support agreements.",
        address: "120 Maple Ave, Suite 200, Springfield",
        workingHours: "Mon–Fri, 9:00–17:00",
        availableSlots: ["Today 4:30 PM", "Tomorrow 10:00 AM", "Fri 2:00 PM"],
        experience: [
          "10+ years family law practice",
          "Mediated 300+ custody agreements",
          "Community legal clinic volunteer"
        ]
      },
      l_002: {
        description: "Property & tenancy disputes, contracts, and small claims guidance.",
        address: "44 River St, Floor 3, Springfield",
        workingHours: "Mon–Thu, 10:00–18:00",
        availableSlots: ["Tomorrow 1:00 PM", "Thu 11:30 AM", "Mon 9:30 AM"],
        experience: [
          "Former housing authority counsel",
          "Drafted 200+ lease agreements",
          "Tenant advocacy speaker"
        ]
      },
      l_003: {
        description: "Corporate counsel for startups: incorporation, compliance, and contract review.",
        address: "88 Market Blvd, Suite 500, Springfield",
        workingHours: "Mon–Fri, 8:30–16:30",
        availableSlots: ["Wed 3:00 PM", "Thu 9:00 AM", "Fri 11:00 AM"],
        experience: [
          "Advised 50+ early-stage startups",
          "M&A diligence support",
          "SaaS contracts specialist"
        ]
      },
      l_004: {
        description: "Criminal defense consultations with a focus on pre-trial strategy and rights education.",
        address: "9 Oak St, Springfield",
        workingHours: "Tue–Sat, 11:00–19:00",
        availableSlots: ["Sat 12:00 PM", "Tue 5:00 PM", "Thu 6:30 PM"],
        experience: [
          "Public defender background",
          "Trial advocacy instructor",
          "Bail hearings specialist"
        ]
      },
      l_005: {
        description: "Immigration consultations: work permits, family petitions, and documentation prep.",
        address: "210 Cedar Rd, Springfield",
        workingHours: "Mon–Fri, 9:30–17:30",
        availableSlots: ["Today 5:15 PM", "Wed 2:00 PM", "Fri 9:45 AM"],
        experience: [
          "Document review and filing support",
          "Multilingual consultations",
          "Community outreach programs"
        ]
      }
    }
  }
};

export default en;
