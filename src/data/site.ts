export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const SITE = {
  name: "Varshith Julakanti",
  shortName: "VARSHITH JULAKANTI",
  subtitle: "AI ENGINEER · BUILDER · EXPLORER",
  role: "AI Engineer | Generative AI | Agentic AI | Machine Learning",
  education: "B.Tech CSE (AI & ML) · VIT-AP",
  heroEyebrow: "ARTIFICIAL INTELLIGENCE",
  location: "INDIA",
  city: "Hyderabad, Telangana, India",
  availability:
    "Open to AI Engineer, Generative AI and Software Engineering opportunities.",
  email: "varshithjulakanti@gmail.com",
  phoneDisplay: "+91 7842524222",
  phoneHref: "tel:+917842524222",
  whatsappHref: "https://wa.me/917842524222",
  github: "https://github.com/Varshith0105",
  linkedin: "https://www.linkedin.com/in/varshith-j/",
  instagram: "https://www.instagram.com/_.varshith_.7/",
  resumePath: "/documents/Varshith_Julakanti_Resume.pdf",
  url: "https://varshith-julakanti.vercel.app",
  portraitPath: "/images/profile/varshith-sketch.jpg",
  originalPortraitPath: "/images/profile/varshith-original.jpg",
  avatarPath: "/images/profile/varshith-avatar.jpg",
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    description: "Personal introduction and portfolio overview",
  },
  {
    label: "Work",
    href: "/work",
    description: "Education, certifications, skills and project case studies",
  },
  {
    label: "Lab",
    href: "/lab",
    description: "AI experiments, agentic systems and technical explorations",
  },
  {
    label: "Writing",
    href: "/writing",
    description: "Technical articles and engineering notes",
  },
  {
    label: "Life",
    href: "/life",
    description: "Trips, chess, coffee, solo bike rides and reflections",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Start a conversation or collaboration",
  },
];
