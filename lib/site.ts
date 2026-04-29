const WA_NUMBER = "212808527947";
const WA_MSG = "Bonjour BOLT FITNESS, je veux m'inscrire 💪";

export type PricingPlan = {
  name: string;
  tag: string;
  price: string;
  period: string;
  features: string[];
  locked?: string[];
  highlight: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "1 MOIS",
    tag: "Idéal pour découvrir",
    price: "250",
    period: "DH",
    features: [
      "Accès complet à la salle",
      "Matériel & équipements haut de gamme",
      "Vestiaires & casiers sécurisés",
      "Douches propres",
      "Cours collectifs",
      "Ambiance motivante",
    ],
    locked: ["Cours spinning"],
    highlight: false,
  },
  {
    name: "3 MOIS",
    tag: "Pour des résultats visibles",
    price: "650",
    period: "DH",
    features: [
      "Accès complet à la salle",
      "Matériel & équipements haut de gamme",
      "Vestiaires & casiers sécurisés",
      "Douches propres",
      "Cours collectifs",
      "Ambiance motivante",
    ],
    locked: ["Cours spinning"],
    highlight: false,
  },
  {
    name: "1 AN",
    tag: "Ton engagement, ta meilleure transformation",
    price: "2000",
    period: "DH",
    features: [
      "Accès complet à la salle",
      "Matériel & équipements haut de gamme",
      "Vestiaires & casiers sécurisés",
      "Douches propres",
      "Cours collectifs",
      "Cours spinning",
      "Ambiance motivante",
    ],
    locked: [],
    highlight: true,
  },
];

export const site = {
  brand: "BOLT FITNESS",
  tagline: "Unleash Your Power",
  subtitle: "Train at BOLT FITNESS — Morocco's Elite Gym",
  phone: "08 08 52 79 47",
  phoneIntl: "+212808527947",
  whatsapp: `+${WA_NUMBER}`,
  whatsappJoin: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG)}`,
  hours: [
    { day: "Monday — Friday", time: "8h00 — 22h30" },
    { day: "Saturday", time: "8h00 — 21h00" },
    { day: "Sunday", time: "10h00 — 18h00" },
  ],
  mapsUrl: "https://maps.app.goo.gl/BF4u55HUWKv1Hdc97",
  mapsEmbed:
    "https://www.google.com/maps?q=The+Bolt+Gym+Morocco&output=embed",
  social: {
    instagram: "https://instagram.com/theboltgym",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Gallery", href: "#gallery" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
