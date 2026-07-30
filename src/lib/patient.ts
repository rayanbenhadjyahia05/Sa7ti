export interface PatientNavItem {
  key: string;
  href: string;
  icon: string;
}

export const patientNav: PatientNavItem[] = [
  { key: "dashboard", href: "", icon: "dashboard" },
  { key: "appointments", href: "/rendez-vous", icon: "calendar" },
  { key: "messages", href: "/messages", icon: "message" },
  { key: "prescriptions", href: "/ordonnances", icon: "prescription" },
  { key: "analyses", href: "/analyses", icon: "lab" },
  { key: "profile", href: "/profil", icon: "user" },
];
