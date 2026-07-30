export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    doctors: string;
    patient: string;
    admin: string;
    login: string;
    logout: string;
  };
  hero: {
    title: string;
    titleAccent: string;
    subtitle: string;
    cta: string;
  };
  search: {
    placeholder: string;
    city: string;
    allCities: string;
    specialty: string;
    allSpecialties: string;
    noResults: string;
  };
  specialties: {
    title: string;
    generalMedicine: string;
    cardiology: string;
    dermatology: string;
    pediatrics: string;
    gynecology: string;
    ophthalmology: string;
    dentist: string;
    laboratory: string;
    pharmacy: string;
  };
  howItWorks: {
    title: string;
    step1Title: string;
    step1Text: string;
    step2Title: string;
    step2Text: string;
    step3Title: string;
    step3Text: string;
  };
  whySa7ti: {
    title: string;
    feature1Title: string;
    feature1Text: string;
    feature2Title: string;
    feature2Text: string;
    feature3Title: string;
    feature3Text: string;
  };
  doctors: {
    title: string;
    filterByName: string;
    available: string;
    bookAppointment: string;
  };
  patient: {
    dashboard: string;
    appointments: string;
    messages: string;
    prescriptions: string;
    analyses: string;
    profile: string;
    welcome: string;
  };
  empty: {
    title: string;
    text: string;
    noAppointments: string;
    noMessages: string;
    noPrescriptions: string;
    noAnalyses: string;
    noDoctors: string;
  };
  admin: {
    title: string;
    manageDoctors: string;
    addDoctor: string;
    editDoctor: string;
    deleteDoctor: string;
    confirmDelete: string;
    name: string;
    specialty: string;
    city: string;
    phone: string;
    address: string;
    save: string;
    cancel: string;
    password: string;
    loginTitle: string;
    loginButton: string;
    loginError: string;
  };
  footer: {
    rights: string;
    tagline: string;
    about: string;
    aboutText: string;
    navigation: string;
    specialtiesTitle: string;
    contact: string;
    contactText: string;
  };
  notFound: {
    title: string;
    text: string;
    backHome: string;
  };
  theme: {
    light: string;
    dark: string;
  };
}
