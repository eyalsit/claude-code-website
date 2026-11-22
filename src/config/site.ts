// PLACEHOLDER VALUES: replace via env vars (see .env.example) before launch.
export const site = {
  name: "Rom Advanced Services",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.rom-as.com",
  tagline: "שירותי מחשוב מלאים לעסקים ואנשים פרטיים",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "050-000-0000",
  phoneHref: process.env.NEXT_PUBLIC_PHONE_HREF ?? "+972500000000",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "972500000000",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "info@rom-as.com",
  serviceArea: process.env.NEXT_PUBLIC_SERVICE_AREA ?? "מרכז הארץ",
  hours: "א׳–ה׳ 08:00–19:00 · ו׳ 08:00–13:00",
  socials: [
    { label: "פייסבוק", url: process.env.NEXT_PUBLIC_SOCIAL_1_URL ?? "https://www.facebook.com/", icon: "facebook" },
    { label: "לינקדאין", url: process.env.NEXT_PUBLIC_SOCIAL_2_URL ?? "https://www.linkedin.com/", icon: "linkedin" },
  ],
} as const;

export const services = [
  { id: "home_visit", value: "הגעה לבית הלקוח", icon: "home" },
  { id: "tech_support", value: "תמיכה טכנית מלאה", icon: "wrench" },
  { id: "networking", value: "טיפול בתקשורת מחשבים", icon: "network" },
] as const;

export const SERVICE_VALUES = [
  "הגעה לבית הלקוח",
  "תמיכה טכנית מלאה",
  "טיפול בתקשורת מחשבים",
  "אחר",
] as const;
