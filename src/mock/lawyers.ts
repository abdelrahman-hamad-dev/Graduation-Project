import type { Language } from "../i18n";
import { getTranslations } from "../i18n";

export type ConsultationType = "Family" | "Property" | "Corporate" | "Criminal" | "Immigration";

export type Lawyer = {
  id: string;
  name: string;
  description: string;
  rating: number;
  pricePerConsultation: number;
  consultationTypes: ConsultationType[];
  address: string;
  phone: string;
  workingHours: string;
  availableSlots: string[];
  experience: string[];
  profileImage: string | null;
};

const lawyerBase: Omit<Lawyer, "description" | "address" | "workingHours" | "availableSlots" | "experience">[] = [
  {
    id: "l_001",
    name: "Sophia Patel",
    rating: 4.8,
    pricePerConsultation: 120,
    consultationTypes: ["Family"],
    phone: "(555) 010-2020",
    profileImage: null
  },
  {
    id: "l_002",
    name: "Ethan Brooks",
    rating: 4.6,
    pricePerConsultation: 90,
    consultationTypes: ["Property"],
    phone: "(555) 010-4040",
    profileImage: null
  },
  {
    id: "l_003",
    name: "Nina Alvarez",
    rating: 4.9,
    pricePerConsultation: 180,
    consultationTypes: ["Corporate"],
    phone: "(555) 010-9090",
    profileImage: null
  },
  {
    id: "l_004",
    name: "Marcus Chen",
    rating: 4.7,
    pricePerConsultation: 150,
    consultationTypes: ["Criminal"],
    phone: "(555) 010-3333",
    profileImage: null
  },
  {
    id: "l_005",
    name: "Priya Nair",
    rating: 4.5,
    pricePerConsultation: 110,
    consultationTypes: ["Immigration"],
    phone: "(555) 010-7878",
    profileImage: null
  }
];

export function getLawyers(language: Language): Lawyer[] {
  const lawyerTranslations = getTranslations(language).mock.lawyers;

  return lawyerBase.map((lawyer) => {
    const localized = lawyerTranslations[lawyer.id];
    return {
      ...lawyer,
      description: localized.description,
      address: localized.address,
      workingHours: localized.workingHours,
      availableSlots: localized.availableSlots,
      experience: localized.experience
    };
  });
}

export const consultationTypeKeys: ConsultationType[] = [
  "Family",
  "Property",
  "Corporate",
  "Criminal",
  "Immigration"
];
