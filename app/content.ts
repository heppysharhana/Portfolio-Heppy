// Copy and images come from the Figma frame "Portfolio Heppy" (file "Case Study");
// current job and experience come from her CV (CV HEPPY SHARHANA ENG 2026).

export const profile = {
  name: "Masayu Heppy Sharhana",
  role: "UIUX Designer",
  city: "Jakarta",
  email: "heppymasayu19@gmail.com",
  linkedin: "https://www.linkedin.com/in/masayuheppysharhana/",
  instagram: "https://www.instagram.com/heppysharhana",
  // Shown in the design's "Let's Connect" row, but the design has no URL for it yet.
  dribbble: undefined as string | undefined,
};

export type Link = { label: string; href?: string };

export type Cover = {
  image: string;
  width: number;
  height: number;
  // Which side of the visual the text sits on (follows the Figma layout).
  textSide: "left" | "right";
  links?: Link[];
  laptop?: Laptop; // laptop mockups open their lid as they scroll in
};

type Point = [number, number];

type Layer = { src: string; x: number; y: number; width: number; height: number };

// A laptop cover cut into layers (made from the Figma layers of the mockup).
// Coordinates are pixels of the 2880×2160 cover image.
export type Laptop = {
  background: string; // the cover with the lid (and its shadow) taken out
  shadow?: Layer; // the open lid's shadow on the wall
  lid: Layer; // includes the screen design
  base?: Layer; // in front of the lid
  hinge: [Point, Point]; // the lid rotates about this line
  screen: Point[]; // the screen's corners, blacked out while the laptop is "off"
  deck?: Point[]; // where the closed lid lies (seen from above); drawn as the lid's back
};

const laptops: Partial<Record<string, Laptop>> = {
  // Seen from below: the base hides the bottom of the lid.
  "web-reservation": {
    background: "/work/web-reservation/laptop-bg.webp",
    shadow: { src: "/work/web-reservation/laptop-shadow.webp", x: 1242, y: 581, width: 1281, height: 1139 },
    lid: { src: "/work/web-reservation/laptop-lid.webp", x: 943, y: 585, width: 1221, height: 974 },
    base: { src: "/work/web-reservation/laptop-base.webp", x: 344, y: 1468, width: 1820, height: 204 },
    hinge: [
      [951, 1524],
      [2149, 1546],
    ],
    screen: [
      [964, 745],
      [2140, 597],
      [2149, 1546],
      [951, 1524],
    ],
  },
  // Seen from above: the closed lid covers the keyboard.
  commando: {
    background: "/work/commando/laptop-bg.webp",
    lid: { src: "/work/commando/laptop-lid.webp", x: 1174, y: 248, width: 1527, height: 1223 },
    hinge: [
      [1190, 1112],
      [2393, 1466],
    ],
    screen: [
      [1493, 269],
      [2685, 642],
      [2398, 1447],
      [1196, 1092],
    ],
    deck: [
      [1190, 1112],
      [2393, 1466],
      [2618, 2002],
      [1346, 1657],
    ],
  },
};

export type Slide =
  | { type: "cover"; cover: Cover }
  | { type: "image"; src: string; width: number; height: number; alt: string }
  | { type: "overview"; blocks: { title: string; body: string[] }[] }
  | { type: "typography"; font: "helvetica" | "poppins"; colors: string[] };

export type Project = {
  slug: string;
  number: string;
  title: string; // case study title
  cardTitle: string; // title on the home index card
  cardSubtitle: string;
  period: string; // e.g. "Inhouse | 2023 - Present"
  thumb: string;
  thumbNarrow?: boolean; // phone screenshots get a narrow thumbnail on the index card
  category: string;
  year: string;
  description: string[];
  slides: Slide[];
};

const cover = (slug: string, n: number, textSide: Cover["textSide"], links?: Link[], height = 1080): Slide => ({
  type: "cover",
  cover: {
    image: `/work/${slug}/cover-${n}.webp`,
    width: 2880,
    height: height * 2,
    textSide,
    links,
    laptop: n === 1 ? laptops[slug] : undefined,
  },
});

const image = (slug: string, n: number, height: number, alt: string): Slide => ({
  type: "image",
  src: `/work/${slug}/slide-${n}.webp`,
  width: 1440,
  height,
  alt,
});

// Typography slide colour sets used in the design.
const citilinkGreens = ["#52BB0B", "#E1FFE2", "#008C3C", "#424242"];

export const projects: Project[] = [
  {
    slug: "web-reservation",
    number: "01",
    title: "Web Reservation",
    cardTitle: "Web Reservation",
    cardSubtitle: "Citilink Web Reservation Revamp 2024",
    period: "Inhouse | 2023 - Present",
    thumb: "/thumbs/web-reservation.webp",
    category: "Flight Reservation",
    year: "2023",
    description: [
      "Citilink Web reservation is a website that allows passengers to book airplane tickets, buy baggage, add on extras and make payments on the Citilink website.",
    ],
    slides: [
      cover("web-reservation", 1, "left", [{ label: "See Prototype" }, { label: "Live Web Reservation" }]),
      cover("web-reservation", 2, "left", [{ label: "Responsive Web Reservation" }, { label: "Actual Mobile Apps" }]),
      image("web-reservation", 1, 754, "Before revamp (2022): the old Citilink booking site on a desktop screen"),
      image("web-reservation", 2, 754, "First revamp (2023) of the Citilink flight reservation"),
      image("web-reservation", 3, 754, "Proposed revamp (2024) in Figma, shown on laptop and phone"),
      {
        type: "overview",
        blocks: [
          {
            title: "Overview",
            body: [
              "Citilink Web Reservation is the airline's primary digital booking platform, allowing passengers to search for flights, select schedules, enter passenger information, purchase additional services, and complete payments.",
              "The revamp focused on improving the overall booking experience and creating a more intuitive digital journey for passengers across web and mobile devices.",
              "As the UI/UX Designer, I contributed to the redesign process, from evaluating the existing experience and exploring design concepts to developing high-fidelity prototypes and supporting implementation.",
            ],
          },
          {
            title: "The Challenge",
            body: [
              "Flight booking involves multiple steps and important decisions, from choosing a flight schedule to reviewing additional services and completing payment.",
              "The challenge was to create a more intuitive and consistent experience while accommodating different passenger needs and supporting Citilink's commercial objectives.",
              "The redesign needed to improve information clarity, simplify interactions, and maintain a consistent experience across different screen sizes.",
            ],
          },
        ],
      },
      { type: "typography", font: "helvetica", colors: citilinkGreens },
      image("web-reservation", 4, 858, "Mockups: Homepage, Select Schedule and Your Trip screens"),
    ],
  },
  {
    slug: "commando",
    number: "02",
    title: "Commando",
    cardTitle: "Commando",
    cardSubtitle: "Operational Web App",
    period: "Inhouse | 2023 - Present",
    thumb: "/thumbs/commando.webp",
    category: "Digital Operation",
    year: "2023",
    description: [
      "Commando is a responsive mobile and web app for used Digital Operation of Citilink. It is used to view the on-time performance dashboard of pilots and their flights. Pilots can view personal data such as their various flight certificate achievements.",
    ],
    slides: [
      cover("commando", 1, "left"),
      { type: "typography", font: "poppins", colors: ["#2D2D3C", "#1B1B22", "#008C3C", "#FD1F9B"] },
      image("commando", 1, 1507, "Responsive mockups: Homepage, Sign In, Logbook and EFB Logbook screens on laptop and phone"),
    ],
  },
  {
    slug: "groupbooking",
    number: "03",
    title: "Groupbooking",
    cardTitle: "Groupbook",
    cardSubtitle: "Citilink Groupbooking web App",
    period: "Inhouse | 2024 - Present",
    thumb: "/thumbs/groupbooking.webp",
    category: "Group Booking Reservation",
    year: "2024",
    description: [
      "Citilink groupbooking is a part of citilink web reservation that allows passengers to book flight tickets in a large number of pax at once, with different flight destinations in one booking.",
    ],
    slides: [
      cover("groupbooking", 1, "left", [{ label: "See Prototype" }, { label: "Actual Group Booking" }]),
      { type: "typography", font: "helvetica", colors: citilinkGreens },
      image("groupbooking", 1, 1507, "Responsive mockups: Homepage, My Reservation, Choose Extra, Search Flight and Itinerary screens"),
    ],
  },
  {
    slug: "package-tour",
    number: "04",
    title: "Package Tour",
    cardTitle: "Package Tour",
    cardSubtitle: "Citilink Package Tour Web App 2023",
    period: "Inhouse | 2023 - Present",
    thumb: "/thumbs/package-tour.webp",
    category: "Package Tour Reservation",
    year: "2023",
    description: [
      "Citilink package tour is part of citilink website reservation that sells various tour package products. Packages are sold bundling airline tickets, entertainment destination tickets and hotels.",
    ],
    slides: [
      cover("package-tour", 1, "right", [{ label: "See Prototype" }, { label: "See Actual Linktrip" }]),
      { type: "typography", font: "helvetica", colors: citilinkGreens },
      image("package-tour", 1, 1210, "Package Tour mockups"),
    ],
  },
  {
    slug: "citiconnect",
    number: "05",
    title: "Citiconnect",
    cardTitle: "Citiconnect",
    cardSubtitle: "Citilink Citiconnect Web based application",
    period: "Inhouse | 2023",
    thumb: "/thumbs/citiconnect.webp",
    category: "Data Analyzing",
    year: "2023",
    description: [
      "Citiconnect is an application that can facilitate citilink companies in analyzing aircraft data to crew data which is integrated and aims to facilitate the company's audit process.",
    ],
    slides: [
      cover("citiconnect", 1, "left", undefined, 1024),
      { type: "typography", font: "poppins", colors: ["#FFFFFF", "#EEEEEE", "#008C3C", "#DE0303"] },
      image("citiconnect", 1, 1210, "Citiconnect mockups: welcome dashboard and crew data screens"),
    ],
  },
  {
    slug: "efb-handover",
    number: "06",
    title: "EFB Handover",
    cardTitle: "EFB Handover",
    cardSubtitle: "Citilink EFB Handover application Ipad Based",
    period: "Inhouse | 2024 - Present",
    thumb: "/thumbs/efb-handover.webp",
    category: "Digital Form",
    year: "2023",
    description: [
      "EFB Handover is an office automation application from manual forms to ipad-based digital forms. This form is used to collect information related to aircraft filled in by aircrew.",
    ],
    slides: [
      cover("efb-handover", 1, "right", undefined, 1024),
      { type: "typography", font: "helvetica", colors: citilinkGreens },
      image("efb-handover", 1, 1033, "iPad mockups: Sign In, Homepage and EFB Form screens"),
    ],
  },
  {
    slug: "citagana",
    number: "07",
    title: "Citagana",
    cardTitle: "CITAGANA",
    cardSubtitle: "Citilink CITAGANA mobile application",
    period: "Inhouse | 2024 - Present",
    thumb: "/thumbs/citagana.webp",
    thumbNarrow: true,
    category: "Digital ERP App",
    year: "2023",
    description: [
      "Citagana is a digital platform used for emergency response plans. This application is used in the event of an emergency such as a plane crash or other things that indicate an emergency for the company.",
    ],
    slides: [
      cover("citagana", 1, "right"),
      { type: "typography", font: "helvetica", colors: ["#52BB0B", "#9CFFAC", "#008C3C", "#424242"] },
      image("citagana", 1, 1033, "Citagana mobile mockups: sign up, home menu and victim identification screens"),
    ],
  },
  {
    slug: "fadr",
    number: "08",
    title: "FADR",
    cardTitle: "Citilink FADR",
    cardSubtitle: "Citilink Flight Attendant Duty Report Apps",
    period: "Inhouse | 2023",
    thumb: "/thumbs/fadr.webp",
    thumbNarrow: true,
    category: "Flight Attendant Report",
    year: "2023",
    description: [
      "FADR is an office automation application used by Flight Attendants in filling out flight data checklist forms.",
    ],
    slides: [
      cover("fadr", 1, "left"),
      { type: "typography", font: "helvetica", colors: citilinkGreens },
      image("fadr", 1, 1033, "Phone mockups: FADR Sign In, Homepage, Notification and FADR Report screens"),
    ],
  },
  {
    slug: "citilink-flyer",
    number: "09",
    title: "Citilink Flyer",
    cardTitle: "Citilink Flyer",
    cardSubtitle: "All Citilink Flyer vector Figma based editor.",
    period: "Inhouse | 2023 - Present",
    thumb: "/thumbs/citilink-flyer.webp",
    thumbNarrow: true,
    category: "Published Flyer",
    year: "Present",
    description: ["Citilink flyer collection."],
    slides: [
      cover("citilink-flyer", 1, "left", undefined, 1081),
      image("citilink-flyer", 1, 932, "Published pictures on the Google Play Store for the Citilink mobile app"),
      image("citilink-flyer", 2, 932, "Citilink e-ticket design"),
      image("citilink-flyer", 3, 932, "Published pictures on the App Store for the Citilink mobile app"),
      image("citilink-flyer", 4, 932, "Citilink banner"),
      image("citilink-flyer", 5, 932, "Citilink poster"),
    ],
  },
  {
    slug: "ehms",
    number: "10",
    title: "EHMS",
    cardTitle: "EHMS",
    cardSubtitle: "Citilink Health Management System",
    period: "Inhouse | 2025",
    thumb: "/work/ehms/cover-1.webp",
    category: "Health Management",
    year: "2025",
    description: [
      "Citilink Health Management System is a web-based healthcare platform designed to support employee health monitoring across the organization. Used by company doctors and employees (head office and air crew) to record, manage, and review health data in a structured and reliable way.",
      "Role & Focus: UI/UX Design focused on flow-driven experiences, role-based access, and clear health data presentation. Designed to ensure accuracy, usability, and a calm, trustworthy experience for daily and long-term health monitoring.",
      "Platform: Web-based system. Design approach: System-first & flow-oriented (adaptable to mobile health applications).",
    ],
    slides: [
      cover("ehms", 1, "left", [{ label: "See Prototype" }], 1024),
      { type: "typography", font: "poppins", colors: ["#FFFFFF", "#EEEEEE", "#008C3C", "#DE0303"] },
      image("ehms", 1, 2528, "EHMS mockups"),
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

// Shown big on the home page, in this order.
export const featuredSlugs = ["web-reservation", "commando", "package-tour"];

export type Job = {
  company: string;
  role: string;
  period: string;
  years: string; // big outline label in the experience section
  current: boolean;
  logo?: string; // no logo file yet → the section shows the company name on the tile instead
  brand: string; // tints the light behind the role
  summary: string;
  highlights: string[];
  tools: string[];
};

// Newest first. Copy from her CV (CV HEPPY SHARHANA ENG 2026).
export const experience: Job[] = [
  {
    company: "Citilink Indonesia",
    role: "UI/UX Designer",
    period: "Nov 2022 – Present",
    years: "2022",
    current: true,
    logo: "/logos/citilink.svg",
    brand: "#52BB0B",
    summary:
      "I specialize in crafting user centered digital experiences that seamlessly blend functionality and visual appeal. By creating wireframes, interactive prototypes, and engaging visual designs, I transform complex user needs into intuitive and impactful solutions.",
    highlights: [
      "Crafted seamless, user-friendly interfaces that elevated the overall user experience and fostered engagement.",
      "Transformed ideas into interactive wireframes, prototypes, and mockups that effectively communicated design concepts.",
      "Collaborated with cross-functional teams to align on user needs, business objectives, and technical possibilities.",
      "Led user research and usability testing, using insights to continuously refine designs and enhance the user journey.",
      "Developed and maintained comprehensive design systems, ensuring consistency across digital products.",
      "Iterated and optimized design solutions based on real-time user feedback.",
    ],
    tools: [],
  },
  {
    company: "Garuda Indonesia",
    role: "Data Analyst Intern",
    period: "Jan 2021 – Jul 2021",
    years: "2021",
    current: false,
    logo: "/logos/garuda-indonesia.svg",
    brand: "#1B9AAA",
    summary:
      "Contributed to optimizing Datalink services and improving billing accuracy through data analysis and system development.",
    highlights: [
      "Developed a Datalink Billing Dashboard to streamline the billing calculation for Aircom services.",
      "Analyzed historical data to project Datalink usage for the coming months, supporting forecasting and decisions.",
      "Analyzed and optimized the performance and data flow of the Datalink System using Skywise.",
      "Investigated the Datalink message exchange between service providers (SITA, ARINC) and its impact on billing accuracy.",
      "Designed and built a Datalink Validation System in Laravel to automate billing data validation.",
    ],
    tools: ["Skywise", "Laravel"],
  },
  {
    company: "DPR RI",
    role: "UI/UX Designer Intern",
    period: "Oct 2020 – Dec 2020",
    years: "2020",
    current: false,
    brand: "#C9A227",
    summary:
      "A 3 month internship where I initiated and designed an Online Petition web system integrated into the official DPR RI website, letting citizens submit aspirations to be reviewed in parliamentary meetings.",
    highlights: [
      "Applied the Waterfall methodology from requirement analysis to final delivery.",
      "Created wireframes, high-fidelity mockups and interactive prototypes in Figma and InVision.",
    ],
    tools: ["Figma", "InVision", "Ms. Visio"],
  },
];

export const speaking = {
  title: "Speaker Experience",
  role: "Guest Speaker",
  date: "Dec 2025",
  description:
    "AI Talent Day Ministry of Communication and Digital Technology (Komdigi) and Digitalent Scholarship with the title “Women in Digital Transformation”.",
  article: {
    label: "Read Here",
    href: "https://lensidn.com/ai-talent-day-2025-soroti-pentingnya-kepemimpinan-perempuan-dalam-transformasi-digital-nasional/",
  },
};
