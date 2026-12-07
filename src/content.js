import {
  Globe,
  Cpu,
  Smartphone,
  Sparkles,
  Leaf,
  ShieldCheck,
  Boxes,
  Gamepad2,
  GraduationCap,
  Landmark,
  Truck,
  Code2,
  Layers,
  Lock,
} from "lucide-react";

// Coordonnées publiques : laisser "" pour masquer un lien.
export const CONTACT = {
  email: "miafokengnefredy@gmail.com",
  github: "https://github.com/miafokengnefredy-lang",
  linkedin: "https://www.linkedin.com/in/fredy-miafo-kengne-60933a37a/",
  whatsapp: "https://wa.me/237692336140",
};

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Projets", href: "#projets" },
  { label: "Compétences", href: "#competences" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: "09", label: "projets documentés" },
  { value: "05", label: "disciplines couvertes" },
  { value: "01", label: "interlocuteur unique" },
];

export const PROJECTS = [
  {
    num: "01",
    status: "Terminé",
    icon: Globe,
    title: "Site vitrine AZ Solution SARL",
    category: "Web",
    stack: ["Next.js", "TypeScript", "Vercel", "Turnstile"],
    desc:
      "Site vitrine professionnel d'une entreprise basée à Douala et Yaoundé : Next.js (App Router, TypeScript), design sur mesure, formulaire de contact protégé contre le spam, déployé sur Vercel.",
    github: "",
    live: "https://azsolutionsarl.com",
    screenshot: "/screenshots/az-solution.jpg",
    tone: ["#0E4C5C", "#071B22"],
  },
  {
    num: "02",
    status: "Terminé",
    icon: Leaf,
    title: "Serre connectée solaire",
    category: "IoT",
    stack: ["ESP32", "DHT22", "TP4056", "Panneau solaire", "Wi-Fi AP"],
    desc:
      "Serre autonome alimentée par panneau solaire, batterie 18650 et charge TP4056. Capteurs DHT22, LED d'état colorées, interface web servie directement par l'ESP32 en point d'accès. Guide de montage complet en 44 étapes.",
    github: "https://github.com/miafokengnefredy-lang/Sere_esp32_Arduino",
    screenshot: "/screenshots/serre.jpg",
    tone: ["#2E5B2E", "#0C1F12"],
  },
  {
    num: "03",
    status: "Terminé",
    icon: ShieldCheck,
    title: "Système de sécurité domotique",
    category: "Électronique",
    stack: ["Arduino", "RFID", "PIR", "Servomoteur", "EEPROM"],
    desc:
      "Contrôle d'accès par badge RFID avec détection de présence PIR, verrouillage par servomoteur, écran LCD et persistance des accès en EEPROM. Menu d'administration série. Documentation mise en forme en PDF.",
    github: "https://github.com/miafokengnefredy-lang/securite-domotique",
    screenshot: "/screenshots/securite.jpg",
    tone: ["#4B2A5E", "#1B0E26"],
  },
  {
    num: "04",
    status: "Terminé",
    icon: Boxes,
    title: "Trieuse de couleurs automatique",
    category: "Électronique",
    stack: ["TCS3200", "TCS34725", "Servomoteur"],
    desc:
      "Machine de tri par couleur : lecture colorimétrique via capteurs TCS3200/TCS34725, aiguillage mécanique par servomoteur selon la couleur détectée.",
    github: "https://github.com/miafokengnefredy-lang/trieuse-couleur-arduino",
    screenshot: "/screenshots/trieuse.jpg",
    tone: ["#5C3A12", "#241205"],
  },
  {
    num: "05",
    status: "En cours",
    icon: Smartphone,
    title: "Gestion de championnat sportif",
    category: "Mobile",
    stack: ["Kotlin", "Room", "MVVM"],
    desc:
      "Application Android en développement : architecture MVVM, persistance Room, génération de calendrier round-robin et calcul automatique des classements. Architecture déjà posée, codage en cours.",
    github: "https://github.com/miafokengnefredy-lang/championat",
    screenshot: "/screenshots/championnat.jpg",
    tone: ["#123A5E", "#07182A"],
  },
  {
    num: "06",
    status: "En cours",
    icon: Gamepad2,
    title: "Jeu d'action-aventure cyberpunk",
    category: "Jeu vidéo",
    stack: ["Unity", "Blender"],
    desc:
      "Projet personnel inspiré de Tomb Raider : modélisation et environnements sous Blender, logique de jeu sous Unity, protagoniste cyberpunk nommé Fredy.",
    github: "",
    screenshot: "/screenshots/jeu.jpg",
    tone: ["#5E1230", "#240714"],
  },
  {
    num: "07",
    status: "Terminé",
    icon: GraduationCap,
    title: "Gestion de notes universitaires",
    category: "Logiciel",
    stack: [],
    desc:
      "Système de gestion des notes des étudiants, réalisé en première année de Licence d'informatique.",
    github: "",
    screenshot: "/screenshots/gestion-notes.jpg",
    tone: ["#2A3B5E", "#0C1424"],
  },
  {
    num: "08",
    status: "Terminé",
    icon: Landmark,
    title: "Système de gestion bancaire",
    category: "Logiciel",
    stack: ["Python"],
    desc:
      "Application de gestion d'opérations bancaires, développée en Python.",
    github: "https://github.com/miafokengnefredy-lang/BankApp",
    screenshot: "/screenshots/bankapp.jpg",
    tone: ["#0F4A3C", "#061B16"],
  },
  {
    num: "09",
    status: "Terminé",
    icon: Truck,
    title: "Système de gestion de livraison",
    category: "Logiciel",
    stack: [],
    desc:
      "Système de suivi et de gestion de livraisons.",
    github: "",
    screenshot: "/screenshots/livraison.jpg",
    tone: ["#5C4A12", "#221A05"],
  },
];

export const SERVICES = [
  {
    icon: Globe,
    title: "Sites web",
    desc:
      "Site vitrine, portfolio ou boutique en ligne : moderne, rapide et lisible sur téléphone, pour présenter votre activité et être trouvé sur internet.",
  },
  {
    icon: Cpu,
    title: "Électronique, IoT & domotique",
    desc:
      "Montages Arduino et ESP32 : contrôle d'accès, serre connectée, capteurs et automatisation sur mesure.",
  },
  {
    icon: Smartphone,
    title: "Applications de gestion",
    desc:
      "Applications mobiles et logiciels pour gérer des notes, des livraisons, des opérations ou des championnats.",
  },
  {
    icon: Sparkles,
    title: "Projet sur mesure",
    desc:
      "Une idée, un besoin précis ? On en parle, et je vous propose une solution avec un devis gratuit.",
  },
];

export const SKILL_GROUPS = [
  {
    icon: Code2,
    title: "Logiciel",
    items: ["Kotlin / Android (Room, MVVM)", "C — listes, piles, files", "Python"],
  },
  {
    icon: Layers,
    title: "Développement web",
    items: ["HTML / CSS", "JavaScript", "React", "Next.js", "TypeScript", "PHP / SQL"],
  },
  {
    icon: Cpu,
    title: "Électronique & IoT",
    items: ["Arduino & ESP32", "Capteurs DHT22, TCS3200/34725, PIR, RFID", "Solaire & batterie"],
  },
  {
    icon: Gamepad2,
    title: "Jeu vidéo & 3D",
    items: ["Unity", "Blender"],
  },
  {
    icon: Lock,
    title: "Cybersécurité",
    items: ["Wireshark", "Burp Suite", "HTB / THM (apprentissage)"],
  },
];

export const MARQUEE = [
  "React",
  "Next.js",
  "TypeScript",
  "Kotlin",
  "Python",
  "C",
  "ESP32",
  "Arduino",
  "RFID",
  "DHT22",
  "Unity",
  "Blender",
  "Tailwind",
  "PHP / SQL",
];
