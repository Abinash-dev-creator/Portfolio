// Central content config. Update CONTACT below with real links once available.

export const CONTACT = {
  name: "Abinash Ray",
  email: "royabinash069@gmail.com",
  phone: "+91 62909 25342",
  linkedin: "https://www.linkedin.com/in/abinash-roy-b7457031a/",
  github: "https://github.com/Abinash-dev-creator",
};

export const PORTRAIT_SRC = "/portrait.jpg";
export const UPI_QR_SRC = "/upi-qr.jpg";

export const PROFILE = {
  name: "Abinash Ray",
  degree: "B.Tech, Computer Science Engineering (AIML)",
  university: "Sister Nivedita University",
  destination: "Sichuan Information Vocational Technology College (SVCIT), China",
  focus: "Internet of Things",
};

export type JourneyChapter = {
  id: string;
  year: string;
  kicker: string;
  title: string;
  body: string[];
  message: string;
  images?: string[];
};

export const JOURNEY: JourneyChapter[] = [
  {
    id: "chapter-01",
    year: "2024",
    kicker: "Chapter 01",
    title: "Started Engineering",
    body: [
      "Began B.Tech in Computer Science Engineering (AIML) at Sister Nivedita University.",
      "Attended multiple Web3 events and Women in Tech events to widen technical perspective early.",
      "Selected for the Smart India Hackathon 2024 Grand Finale — Problem Statement 1719 — building a monitoring system for classroom sessions in skill training programs.",
      "Travelled to Srinagar to compete at the SIH Grand Finale.",
    ],
    message: "Started early.",
  },
  {
    id: "chapter-02",
    year: "Early 2025",
    kicker: "Chapter 02",
    title: "Learning to Lead",
    body: [
      "After reaching the SIH 2024 Grand Finale in first year, wanted to contribute back to the student community rather than only competing in events.",
      "Selected as Campus Ambassador — Kolkata Region — for Hack4Bihar 2025.",
      "Worked closely with the Hack4Bihar team for nearly two months, visiting colleges across Kolkata to spread awareness about the hackathon ecosystem.",
      "Conducted offline awareness sessions, explained the benefits of participating in hackathons, and encouraged students to turn ideas into real projects.",
      "Connected with hundreds of engineering students and promoted a culture of innovation and hackathon participation.",
      "Developed leadership, public speaking, community building, and communication skills beyond software development.",
    ],
    message: "Leadership begins by helping others grow.",
    images: [
      "Campus Ambassador Certificate",
      "College Visit Photo",
      "Speaking Session Photo",
      "Student Interaction Photo",
    ],
  },
  {
    id: "chapter-03",
    year: "2025",
    kicker: "Chapter 03",
    title: "Building Real Solutions",
    body: [
      "Participated in TechExpo at IIT Guwahati, placing Top 10 among nearly 2,000 participants and gaining direct exposure to one of India's premier engineering institutes.",
      "Built AI SoilBuddy — an affordable, automated rover for farmers, combining sensors and on-device AI for real-time soil intelligence.",
      "Selected for MumbaiHacks, collaborating with talented developers and building a strong technical network.",
      "Met Finance With Sharan (Sharad) at MumbaiHacks, with discussions spanning startups, finance, and innovation.",
    ],
    message: "Building ideas that create impact.",
  },
  {
    id: "chapter-04",
    year: "2026",
    kicker: "Chapter 04",
    title: "Taking Engineering Global",
    body: [
      "Selected for the Official Student Exchange Program at Sichuan Information Vocational Technology College (SVCIT), China.",
      "Program focus: Internet of Things.",
      "Accommodation, meals, and local transportation are already sponsored by the host university.",
      "The remaining requirement is international travel — the reason this page exists.",
    ],
    message: "Taking engineering global.",
  },
];

export type Project = {
  id: string;
  name: string;
  tag: string;
  year: string;
  summary: string;
  details: string[];
  status: "shipped" | "recognized" | "upcoming";
};

export const PROJECTS: Project[] = [
  {
    id: "ai-soilbuddy",
    name: "AI SoilBuddy",
    tag: "AgriTech · Robotics",
    year: "2025",
    summary:
      "A budget-friendly autonomous rover that gives farmers real-time soil intelligence using sensors and on-device AI.",
    details: [
      "Sensor fusion for soil moisture, nutrient, and pH readings",
      "AI-driven recommendations for irrigation and crop planning",
      "Designed for low-cost deployment in resource-constrained farms",
      "Selected Top 10 among nearly 2,000 participants at TechExpo, IIT Guwahati",
    ],
    status: "recognized",
  },
  {
    id: "sih-monitoring-system",
    name: "Classroom Session Monitor",
    tag: "EdTech · SIH 2024",
    year: "2024",
    summary:
      "A monitoring system for classroom sessions in skill training programs, built for Smart India Hackathon Problem Statement 1719.",
    details: [
      "Built for the SIH 2024 Grand Finale in Srinagar",
      "Focused on real-time session tracking and engagement signals for trainers",
      "One of the selected finalist teams nationwide",
    ],
    status: "shipped",
  },
  {
    id: "iot-china",
    name: "Next: IoT Systems in China",
    tag: "IoT · In Progress",
    year: "2026",
    summary:
      "The next chapter — applying an IoT specialization at SVCIT to build systems that connect hardware, data, and intelligence at scale.",
    details: [
      "Coursework and lab work focused on Internet of Things architecture",
      "Exposure to Chinese hardware manufacturing and IoT ecosystems",
      "Findings and prototypes will be shared with partners post-program",
    ],
    status: "upcoming",
  },
];

export type Achievement = {
  id: string;
  date: string;
  title: string;
  description: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "sih-2024",
    date: "2024",
    title: "SIH 2024 Grand Finalist",
    description:
      "Selected for the Smart India Hackathon Grand Finale (Problem Statement 1719) and travelled to Srinagar to compete on a national stage.",
  },
  {
    id: "techexpo-2025",
    date: "2025",
    title: "Top 10 at TechExpo, IIT Guwahati",
    description:
      "AI SoilBuddy placed Top 10 among nearly 2,000 participants for its approach to affordable, AI-driven farming technology.",
  },
  {
    id: "mumbaihacks-2025",
    date: "2025",
    title: "Selected for MumbaiHacks",
    description:
      "Built alongside hundreds of engineers and founders, expanding both technical range and professional network.",
  },
  {
    id: "exchange-2026",
    date: "2026",
    title: "Selected for International Exchange — SVCIT, China",
    description:
      "Selected for the official student exchange program with a specialization in Internet of Things, fully backed for accommodation, meals, and local transport.",
  },
];

export type BudgetItem = {
  label: string;
  amount: number;
  description: string;
};

export const BUDGET_NEEDED: BudgetItem[] = [
  { label: "Flights", amount: 55000, description: "Round-trip international airfare to Chengdu, China" },
  { label: "Visa", amount: 8000, description: "Student visa application and processing fees" },
  { label: "Insurance", amount: 5000, description: "International travel and health insurance for the program duration" },
  { label: "Miscellaneous", amount: 7000, description: "Airport transfers, documentation, and contingency costs" },
];

export const BUDGET_TOTAL = BUDGET_NEEDED.reduce((sum, item) => sum + item.amount, 0);

export type CoveredItem = {
  label: string;
  description: string;
};

export const BUDGET_COVERED: CoveredItem[] = [
  { label: "Accommodation", description: "Provided by SVCIT for the full exchange duration" },
  { label: "Meals", description: "Daily meals covered by the host university" },
  { label: "Local Transportation", description: "On-campus and local transport arranged by the host" },
];

export type Package = {
  id: string;
  name: string;
  price: number;
  tagline: string;
  benefits: string[];
  cta: string;
  featured?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: "supporter",
    name: "Supporter",
    price: 2500,
    tagline: "Perfect for individuals who want to encourage young innovators.",
    benefits: [
      "Name listed in Supporters section (Optional)",
      "Thank-you email",
      "Journey updates after the exchange",
    ],
    cta: "Become a Supporter",
  },
  {
    id: "bronze",
    name: "Bronze Partner",
    price: 5000,
    tagline: "Help build the next chapter.",
    benefits: [
      "Website acknowledgement",
      "LinkedIn appreciation post",
      "Journey updates",
      "Digital appreciation certificate",
    ],
    cta: "Become a Bronze Partner",
  },
  {
    id: "silver",
    name: "Silver Partner",
    price: 10000,
    tagline: "Support innovation at an international level.",
    benefits: [
      "Featured acknowledgement on website",
      "LinkedIn appreciation",
      "Digital appreciation certificate",
      "Post-program summary report",
      "Priority project updates",
    ],
    cta: "Become a Silver Partner",
  },
  {
    id: "gold",
    name: "Gold Partner",
    price: 20000,
    tagline: "Become an official journey partner.",
    benefits: [
      "Featured partner recognition",
      "Website logo (if organization)",
      "LinkedIn feature",
      "Appreciation certificate",
      "Post-exchange presentation invitation",
      "Direct thank-you message",
    ],
    cta: "Become a Gold Partner",
    featured: true,
  },
  {
    id: "platinum",
    name: "Platinum Partner",
    price: 50000,
    tagline: "Power the complete international journey.",
    benefits: [
      "Primary Partner recognition",
      "Logo featured prominently on website",
      "Featured LinkedIn appreciation",
      "Post-exchange knowledge sharing session",
      "Complete journey report",
      "Lifetime recognition on this project page",
    ],
    cta: "Become a Platinum Partner",
  },
];

export const UPI_ID = "rayabinash7@ibl";

export const CONTRIBUTION_USES: string[] = [
  "Flights",
  "Visa",
  "Travel Insurance",
  "Airport Transfers",
  "Emergency Travel Expenses",
];

export type Faq = {
  question: string;
  answer: string;
};

export const FAQS: Faq[] = [
  {
    question: "Why are you seeking sponsorship?",
    answer:
      "The host university, SVCIT, is already covering accommodation, meals, and local transportation for the full exchange duration. The only remaining gap is international travel — flights, visa, and insurance. This page exists to close that specific, well-defined gap, not to fund the program itself.",
  },
  {
    question: "Why should someone invest in you?",
    answer:
      "Because the track record is already visible: a national hackathon finale, a Top 10 placement among nearly 2,000 participants, and a competitive selection into an international exchange focused on IoT. Partnering here means backing an engineer early, before the rest of the market notices.",
  },
  {
    question: "How will funds be used?",
    answer:
      "Every rupee raised goes directly toward international travel costs: flights, visa processing, and travel insurance. A full breakdown is available in the Budget Transparency section above, with nothing hidden and nothing padded.",
  },
  {
    question: "What happens after China?",
    answer:
      "Partners receive a structured post-program report covering what was learned, built, and observed in China's IoT ecosystem — plus a knowledge-sharing session for higher-tier partners. The goal is for this exchange to directly inform future engineering projects, some of which partners will be invited to see first.",
  },
];
