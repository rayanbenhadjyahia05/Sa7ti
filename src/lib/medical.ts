export interface Specialty {
  value: string;
  labelFr: string;
  labelAr: string;
  labelEn: string;
}

export const specialties: Specialty[] = [
  { value: "Médecine générale", labelFr: "Médecine générale", labelAr: "طب عام", labelEn: "General medicine" },
  { value: "Cardiologie", labelFr: "Cardiologie", labelAr: "أمراض القلب", labelEn: "Cardiology" },
  { value: "Dermatologie", labelFr: "Dermatologie", labelAr: "أمراض الجلد", labelEn: "Dermatology" },
  { value: "Pédiatrie", labelFr: "Pédiatrie", labelAr: "طب الأطفال", labelEn: "Pediatrics" },
  { value: "Gynécologie", labelFr: "Gynécologie", labelAr: "طب النساء", labelEn: "Gynecology" },
  { value: "Ophtalmologie", labelFr: "Ophtalmologie", labelAr: "طب العيون", labelEn: "Ophthalmology" },
  { value: "Dentiste", labelFr: "Dentiste", labelAr: "طبيب أسنان", labelEn: "Dentist" },
  { value: "Laboratoire", labelFr: "Laboratoire", labelAr: "مخبر تحاليل", labelEn: "Laboratory" },
  { value: "Pharmacie", labelFr: "Pharmacie", labelAr: "صيدلية", labelEn: "Pharmacy" },
];

export const cities = [
  "Tunis",
  "Sfax",
  "Sousse",
  "Ariana",
  "Nabeul",
  "Monastir",
] as const;

export type City = (typeof cities)[number];

export function getSpecialtyLabel(
  value: string,
  locale: string
): string {
  const s = specialties.find((sp) => sp.value === value);
  if (!s) return value;
  if (locale === "ar") return s.labelAr;
  if (locale === "en") return s.labelEn;
  return s.labelFr;
}
