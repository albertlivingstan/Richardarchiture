export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Healthcare"
  | "Institutional"
  | "Religious"
  | "Landscape"
  | "Hospitality"
  | "Interior";

export type ServiceSlug =
  | "architectural-design"
  | "engineering-structural-mep"
  | "interior-design"
  | "design-build";

export interface RoomTab {
  id: string;
  label: string;
  projectTitle: string;
  location: string;
  caption: string;
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  subtitle: string;
  scope: string;
  area?: string;
  client?: string;
  architect?: string;
  location: string;
  image: string;
  gallery?: string[];
  description?: string[];
  highlights?: string[];
  sourceUrl?: string;
}

export interface FeatureCardItem {
  id: string;
  caption: string;
  tag: string;
  image: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  duration: string;
  image: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  label: string;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  deliverables: string[];
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  client: string;
  project: string;
  category: ProjectCategory;
}

export const STUDIO_INFO = {
  name: "Richard Architecture Studio",
  shortName: "Richard Arch Studio",
  principal: "Ar. Nikhil Richard",
  principalRole: "Co-Founder & Principal Architect",
  taglinePrefix: "Timeless architecture,",
  taglineBold: "crafted to inspire.",
  phoneLandline: "04633 298385",
  phoneMobile: "+91 99944 20935",
  whatsappUrl:
    "https://wa.me/919994420935?text=Hello%20Richard%20Architecture%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  email: "info@richardarchstudio.in",
  address:
    "1st Floor, 162/23, Madurai to Courtallam Main Road, Kuthukalvalasai, Tenkasi - 627803",
  mapsUrl: "https://maps.app.goo.gl/hHALYnzNDwh31ASs9",
  instagram: "https://www.instagram.com/richard_architecture_studio/",
  facebook: "https://www.facebook.com/Richard.architecture.studio",
  youtube: "https://www.youtube.com/@richardarchstudio",
  heroImage: "/images/hero-bg.jpg",
  ctaImage: "/images/projects_interior_athira-residence_1.jpg",
  studioImage: "/images/about-img-1.jpg",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    image: "/images/hero-bg.jpg",
    label: "Contemporary Residential Architecture",
  },
  {
    id: "slide-2",
    image: "/images/hero-bg-2.jpg",
    label: "Bespoke Interior Environments",
  },
  {
    id: "slide-3",
    image: "/images/hero-bg-3.jpg",
    label: "Turnkey Design & Build",
  },
  {
    id: "slide-4",
    image: "/images/hero-bg-4.jpg",
    label: "Commercial & Institutional Spaces",
  },
];

export const STUDIO_METRICS = [
  { value: "8+ Yrs", label: "Architectural Practice" },
  { value: "40+", label: "Completed Projects" },
  { value: "100%", label: "In-House Structural & MEP" },
  { value: "End-to-End", label: "Turnkey Design & Build" },
];

export const STUDIO_TEAM = [
  { name: "Ar. Nikhil Richard", role: "Co-founder & CEO · Principal Architect" },
  { name: "Ar. Rudhraashree", role: "Junior Architect" },
  { name: "Mrs. Thaiyubu Thahira", role: "Design Co-ordinator & Administration" },
];

export const WHY_CHOOSE_PILLARS = [
  {
    num: "01",
    title: "Tailored Design Solutions",
    description:
      "Every residence, commercial complex, and interior is shaped around your site, climate, lifestyle, and functional goals — never templated.",
    image: "/images/why-choose-img-1.jpg",
  },
  {
    num: "02",
    title: "Seamless Project Management",
    description:
      "From initial sketches and statutory approvals to structural coordination and site execution, we manage every milestone with single-point accountability.",
    image: "/images/why-choose-img-2.jpg",
  },
  {
    num: "03",
    title: "Client-Centered Collaboration",
    description:
      "We treat every client as a design partner — reviewing 3D visualizations, material boards, and budgets openly at every stage.",
    image: "/images/why-choose-img-3.jpg",
  },
  {
    num: "04",
    title: "Integrated Structural & MEP Precision",
    description:
      "Architecture and engineering live under one roof, eliminating costly site clashes and ensuring buildings are both visually striking and structurally sound.",
    image: "/images/why-choose-img-4.jpg",
  },
];

export const SERVICES_LIST: ServiceDetail[] = [
  {
    slug: "architectural-design",
    title: "Architectural Design",
    shortTitle: "Architectural Design",
    tagline: "Spaces shaped by light, climate, and proportion.",
    description:
      "At Richard Architecture Studio, we deliver innovative architectural design solutions that balance aesthetic clarity with everyday functionality across residential, commercial, healthcare, institutional, religious, and hospitality typologies.",
    deliverables: [
      "Site & Climate Orientation Studies",
      "Concept Massing & Floor Plan Optimization",
      "3D Architectural Visualizations",
      "Municipal & Approval Drawings",
      "Detailed Working & Elevation Drawings",
    ],
    image: "/images/projects_residential_skewed-house_1.jpg",
  },
  {
    slug: "engineering-structural-mep",
    title: "Engineering — Structural & MEP",
    shortTitle: "Structural & MEP",
    tagline: "Visually striking, structurally sound, mechanically efficient.",
    description:
      "We ensure every building performs reliably for decades. Our integrated Structural and MEP (Mechanical, Electrical & Plumbing) engineering eliminates coordination gaps between design intent and on-site construction.",
    deliverables: [
      "RCC & Steel Structural Analysis & Detailing",
      "Electrical Load & Lighting Layouts",
      "Plumbing, Drainage & Rainwater Harvesting",
      "HVAC & Thermal Comfort Planning",
      "Fire Safety & Code Compliance",
    ],
    image: "/images/projects_commercial_ragavs-square_1.jpg",
  },
  {
    slug: "interior-design",
    title: "Interior Design",
    shortTitle: "Interior Design",
    tagline: "Quiet luxury, warm materiality, and effortless utility.",
    description:
      "We believe interiors should reflect personality and elegance while maximizing space utility. Our designers curate custom millwork, lighting, textures, and furnishings with meticulous attention to detail.",
    deliverables: [
      "Space Planning & Ergonomic Zoning",
      "Custom Joinery, Kitchen & Wardrobe Detailing",
      "Material, Stone & Fabric Curation",
      "Architectural & Ambient Lighting Design",
      "Turnkey Fit-Out Supervision",
    ],
    image: "/images/projects_interior_pss-villa-interior_1.jpg",
  },
  {
    slug: "design-build",
    title: "Design & Build Services",
    shortTitle: "Design & Build",
    tagline: "One accountable partner from first sketch to handover.",
    description:
      "Our comprehensive Design & Build service gives clients a streamlined, transparent construction experience — uniting architectural design, engineering, procurement, and site execution under one roof.",
    deliverables: [
      "Transparent BOQ & Milestone Budgeting",
      "Dedicated Site Engineering & Quality Audits",
      "Material Procurement & Vendor Coordination",
      "Weekly Progress & Timeline Tracking",
      "Final Quality Walkthrough & Handover",
    ],
    image: "/images/projects_residential_athiraa-residence_1.jpg",
  },
];

export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "Ar. Nikhil Richard and his team translated our vague ideas into a home filled with natural light and cross-ventilation. Having design and execution under one roof saved us months of stress.",
    client: "Dr. Praveen & Family",
    project: "Dr. Praveen Residence",
    category: "Residential",
  },
  {
    id: "t-2",
    quote:
      "From structural planning to the final interior finish, every detail at PSS Villa was handled with remarkable clarity. Their 3D previews matched the finished rooms down to the timber grain.",
    client: "PSS Villa Owners",
    project: "PSS Villa & Interiors",
    category: "Interior",
  },
  {
    id: "t-3",
    quote:
      "For our commercial complex, we needed a bold elevation paired with practical MEP planning. Richard Architecture Studio delivered a landmark facade that elevated our entire brand presence.",
    client: "Ragav's Square Management",
    project: "Ragav's Square",
    category: "Commercial",
  },
  {
    id: "t-4",
    quote:
      "Designing a healthcare facility demands strict functional flow alongside a calm atmosphere for patients. Their team balanced clinical efficiency with warm, welcoming architecture.",
    client: "Athira Hospital Trust",
    project: "Athira Hospital",
    category: "Healthcare",
  },
];

export const ALL_PROJECT_CATEGORIES: ProjectCategory[] = [
  "Residential",
  "Commercial",
  "Healthcare",
  "Institutional",
  "Religious",
  "Landscape",
  "Hospitality",
  "Interior",
];

export const ROOM_TABS: RoomTab[] = [
  {
    id: "living",
    label: "Living Room",
    projectTitle: "PSS Villa Interior",
    location: "Tenkasi",
    caption: "Warm timber accents, natural daylight, and bespoke spatial flow.",
    image: "/images/projects_interior_pss-villa-interior_1.jpg",
  },
  {
    id: "residence",
    label: "Residence",
    projectTitle: "Premier Residence Interior",
    location: "Tamil Nadu",
    caption: "Refined material palettes engineered for effortless daily living.",
    image: "/images/projects_interior_premier-residence-interior_1.jpg",
  },
  {
    id: "workspace",
    label: "Workspace",
    projectTitle: "Premier Office Interior",
    location: "Tenkasi",
    caption: "Acoustic clarity, clean geometry, and executive minimalism.",
    image: "/images/projects_interior_premier-office-interior_1.jpg",
  },
  {
    id: "exterior",
    label: "Exterior",
    projectTitle: "Skewed House",
    location: "Tenkasi",
    caption: "Sculptural cantilevered volumes anchored in local climate.",
    image: "/images/projects_residential_skewed-house_1.jpg",
  },
];

export const DISCIPLINES_STRIP = [
  "ARCHITECTURAL DESIGN",
  "STRUCTURAL & MEP",
  "INTERIOR ARCHITECTURE",
  "DESIGN & BUILD",
  "TURNKEY EXECUTION",
];

export const GALLERY_PROJECTS: ProjectItem[] = [
  // Residential (17)
  {
    id: "dr-praveen-residence",
    title: "Dr. Praveen Residence",
    category: "Residential",
    subtitle: "6025 Sq.ft · Tenkasi",
    scope: "Architecture · Design & Build",
    area: "6025 Sq.ft",
    location: "Tenkasi",
    image: "/images/projects_residential_drpraveen-residence_3.jpg",
    sourceUrl: "https://www.richardarchstudio.in/drpraveen-residence.php",
  },
  {
    id: "ambrose-residence",
    title: "Mr. Ambrose Residence",
    category: "Residential",
    subtitle: "1968 Sq.ft · Tenkasi",
    scope: "Architecture · Structural",
    area: "1968 Sq.ft",
    location: "Tenkasi",
    image: "/images/projects_residential_ambrose-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/ambrose-residence.php",
  },
  {
    id: "gnanadass-residence",
    title: "Mr. Gnanadass Residence",
    category: "Residential",
    subtitle: "1500 Sq.ft · Pavoorchatram",
    scope: "Architecture · Planning",
    area: "1500 Sq.ft",
    location: "Pavoorchatram",
    image: "/images/projects_residential_gnanadass-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/gnanadass-residence.php",
  },
  {
    id: "johnson-residence",
    title: "Mr. Johnson Residence",
    category: "Residential",
    subtitle: "2324.61 Sq.ft · Mysore",
    scope: "Architecture · Interiors",
    area: "2324.61 Sq.ft",
    location: "Mysore",
    image: "/images/projects_residential_nisha-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/nisha-residence.php",
  },
  {
    id: "floating-concrete-house",
    title: "Floating Concrete House",
    category: "Residential",
    subtitle: "7946.10 Sq.ft · Poigai",
    scope: "Architecture · Landscape",
    area: "7946.10 Sq.ft",
    location: "Poigai",
    image: "/images/projects_residential_poigai-residence_4.jpg",
    sourceUrl: "https://www.richardarchstudio.in/poigai-residence.php",
  },
  {
    id: "raja-residence",
    title: "Mr. Raja Residence",
    category: "Residential",
    subtitle: "3197.89 Sq.ft · Melagaram",
    scope: "Architecture · Design & Build",
    area: "3197.89 Sq.ft",
    location: "Melagaram",
    image: "/images/projects_residential_raja-residence_5.jpg",
    sourceUrl: "https://www.richardarchstudio.in/raja-residence.php",
  },
  {
    id: "saravanan-residence",
    title: "Mr. Saravanan Residence",
    category: "Residential",
    subtitle: "1053.71 Sq.ft · Kadayam",
    scope: "Architecture · Planning",
    area: "1053.71 Sq.ft",
    location: "Kadayam",
    image: "/images/projects_residential_saravanan-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/saravanan-residence.php",
  },
  {
    id: "skewed-house",
    title: "Skewed House",
    category: "Residential",
    subtitle: "1461 Sq.ft · Ramachandrapattinam",
    scope: "Architecture · Structural · MEP",
    area: "1461 Sq.ft",
    location: "Ramachandrapattinam",
    image: "/images/projects_residential_skewed-house_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/skewed-house.php",
  },
  {
    id: "mrsaravanans-residence",
    title: "Mr. Saravanan’s Residence",
    category: "Residential",
    subtitle: "7500 Sq.ft · Tenkasi",
    scope: "Architecture · Design & Build",
    area: "7500 Sq.ft",
    location: "Tenkasi",
    image: "/images/projects_residential_mrsaravanans-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/mrsaravanans-residence.php",
  },
  {
    id: "floating-cube-residence",
    title: "Floating Cube Residence",
    category: "Residential",
    subtitle: "4496.3 Sq.ft · Mysore",
    scope: "Architecture · Structural",
    area: "4496.3 Sq.ft",
    location: "Mysore",
    image: "/images/projects_residential_sounderrajan-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/sounderrajan-residence.php",
  },
  {
    id: "sudarsan-residence",
    title: "Mr. Sudarsan Residence",
    category: "Residential",
    subtitle: "4264 Sq.ft · Ramachandrapattinam",
    scope: "Architecture · Interiors",
    area: "4264 Sq.ft",
    location: "Ramachandrapattinam",
    image: "/images/projects_residential_sudharsan-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/sudharsan-residence.php",
  },
  {
    id: "athiraa-residence",
    title: "Mrs. Athira Residence",
    category: "Residential",
    subtitle: "9406 Sq.ft · Kadayanallur",
    scope: "Architecture · Design & Build",
    area: "9406 Sq.ft",
    location: "Kadayanallur",
    image: "/images/projects_residential_athiraa-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/athiraa-residence.php",
  },
  {
    id: "latha-residence",
    title: "Dr. Latha Residence",
    category: "Residential",
    subtitle: "3200 Sq.ft · Kadayam",
    scope: "Architecture · Structural",
    area: "3200 Sq.ft",
    location: "Kadayam",
    image: "/images/projects_residential_latha-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/latha-residence.php",
  },
  {
    id: "gabriel-residence",
    title: "Mr. Gabriel Residence",
    category: "Residential",
    subtitle: "3026 Sq.ft · Melagaram",
    scope: "Architecture · Interiors",
    area: "3026 Sq.ft",
    location: "Melagaram",
    image: "/images/projects_residential_gabriel-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/gabriel-residence.php",
  },
  {
    id: "ramakrishnan-residence",
    title: "Mr. Ramakrishnan Residence",
    category: "Residential",
    subtitle: "2200 Sq.ft · Tenkasi",
    scope: "Architecture · Planning",
    area: "2200 Sq.ft",
    location: "Tenkasi",
    image: "/images/projects_residential_ramakrishnan-residence_1.png",
    sourceUrl: "https://www.richardarchstudio.in/ramakrishnan-residence.php",
  },
  {
    id: "victor-residence",
    title: "Mr. Victor Residence",
    category: "Residential",
    subtitle: "1456 Sq.ft · Pavoorchatram",
    scope: "Architecture · Structural",
    area: "1456 Sq.ft",
    location: "Pavoorchatram",
    image: "/images/projects_residential_victor-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/victor-residence.php",
  },
  {
    id: "vijaya-residence",
    title: "Mrs. Vijaya Residence",
    category: "Residential",
    subtitle: "1700 Sq.ft · Nallur",
    scope: "Architecture · Design & Build",
    area: "1700 Sq.ft",
    location: "Nallur",
    image: "/images/projects_residential_vijaya-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/vijaya-residence.php",
  },

  // Commercial (4)
  {
    id: "cherry-dates-nuts",
    title: "Cherry Dates & Nuts",
    category: "Commercial",
    subtitle: "Boutique Retail Identity · Tenkasi",
    scope: "Commercial · Interiors",
    location: "Tenkasi",
    image: "/images/projects_commercial_cherry-dates-nuts_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/cherry-dates-nuts.php",
  },
  {
    id: "lakshmi-jewellers",
    title: "Lakshmi Jewellers",
    category: "Commercial",
    subtitle: "Signature Retail Facade · Tenkasi",
    scope: "Commercial Architecture",
    location: "Tenkasi",
    image: "/images/projects_commercial_lakshmi-jewellers_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/lakshmi-jewellers.php",
  },
  {
    id: "ragavs-square",
    title: "Ragav's Square",
    category: "Commercial",
    subtitle: "Contemporary Commercial Complex · Tenkasi",
    scope: "Architecture · Structural · MEP",
    location: "Tenkasi",
    image: "/images/projects_commercial_ragavs-square_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/ragavs-square.php",
  },
  {
    id: "sarah-saloon",
    title: "S.M. Sarah Saloon",
    category: "Commercial",
    subtitle: "Modern Commercial & Wellness Space",
    scope: "Commercial · Interiors",
    location: "Tamil Nadu",
    image: "/images/projects_commercial_sarah-saloon_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/sarah-saloon.php",
  },

  // Healthcare (1)
  {
    id: "athira-hospital",
    title: "Mr. Athira Hospital",
    category: "Healthcare",
    subtitle: "36,634 Sq.ft · Tenkasi · 50-Bed Multispeciality",
    scope: "Healthcare Architecture · Structural & MEP",
    area: "36,634 Sq.ft",
    client: "Mr. Lakshmi Narayanan",
    architect: "Ar. Nikhil Richard",
    location: "Tenkasi",
    image: "/images/projects_healthcare_athira-hospital_1.jpg",
    gallery: [
      "/images/projects_healthcare_athira-hospital_1.jpg",
      "/images/projects_healthcare_athira-hospital_2.jpg",
      "/images/projects_healthcare_athira-hospital_3.jpg",
      "/images/projects_healthcare_athira-hospital_4.jpg",
      "/images/projects_healthcare_athira-hospital_5.jpg",
    ],
    description: [
      "Architect Nikhil Richard designed Athira Multispeciality Hospital for Mr. Lakshmi Narayanan, following the principle of form follows function. Spread across a built-up area of 36,634 sq.ft, the hospital integrates vertical aluminium fins for climate control and a clean, modern architectural identity.",
      "The vertical aluminium fins serve both a visual and functional purpose—providing passive cooling by shading the exterior walls to regulate indoor temperatures and improve energy efficiency. The gap between the fins and the building creates shifting shadows, symbolizing healing, change, and hope.",
      "Athira Multispeciality Hospital is a 50-bed patient-focused healthcare environment featuring 11 Standard IP Rooms, 11 Suite Rooms, and 2 VIP Rooms, alongside efficiently zoned OT, ICU, NICU, Casualty, Lab, and OPD departments.",
      "At the entrance, a Healthy Drink Café is planned to promote wellness and offer a calm, refreshing experience for patients and visitors during their wait.",
    ],
    highlights: [
      "36,634 Sq.ft Built-up Area",
      "50-Bed Multispeciality Facility",
      "11 Standard IP, 11 Suite & 2 VIP Rooms",
      "OT, ICU, NICU, Casualty, Lab & OPD",
      "Passive-Cooling Vertical Aluminium Fins",
      "Entrance Healthy Drink Café",
    ],
    sourceUrl: "https://www.richardarchstudio.in/athira-hospital.php",
  },

  // Institutional (2)
  {
    id: "jayaguru-nursing-college",
    title: "JAYAGURU NURSING COLLEGE",
    category: "Institutional",
    subtitle: "Academic Campus Block · Tamil Nadu",
    scope: "Institutional Architecture",
    location: "Tamil Nadu",
    image: "/images/projects_institutional_jayaguru-nursing-college_1.png",
    sourceUrl: "https://www.richardarchstudio.in/jayaguru-nursing-college.php",
  },
  {
    id: "kanna-school",
    title: "Sri Kanna CBSE School",
    category: "Institutional",
    subtitle: "Daylit Learning Campus · Tamil Nadu",
    scope: "Institutional · Design & Build",
    location: "Tamil Nadu",
    image: "/images/projects_residential_kanna-school_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/kanna-school.php",
  },

  // Religious (2)
  {
    id: "menorah-hall",
    title: "Menorah Hall",
    category: "Religious",
    subtitle: "Sacred Gathering Hall · Tamil Nadu",
    scope: "Religious Architecture",
    location: "Tamil Nadu",
    image: "/images/projects_religious_menorah-hall_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/menorah-hall.php",
  },
  {
    id: "sarah-tucker-arch",
    title: "Sarah Tucker Arch",
    category: "Religious",
    subtitle: "Heritage-Inspired Gateway · Tirunelveli",
    scope: "Architectural Landmark",
    location: "Tirunelveli",
    image: "/images/projects_religious_sarah-tucker-arch_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/sarah-tucker-arch.php",
  },

  // Landscape (1)
  {
    id: "sarah-tucker-landscape",
    title: "Sarah Tucker Landscape",
    category: "Landscape",
    subtitle: "Campus Walkways & Plaza · Tirunelveli",
    scope: "Landscape Architecture",
    location: "Tirunelveli",
    image: "/images/projects_landscape_sarah-tucker-landscape_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/sarah-tucker-landscape.php",
  },

  // Hospitality (2)
  {
    id: "bali-villa",
    title: "Bali Villa",
    category: "Hospitality",
    subtitle: "Boutique Courtyard Retreat · Tenkasi",
    scope: "Hospitality · Architecture",
    location: "Tenkasi",
    image: "/images/projects_hospitality_pss-villa_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/pss-villa.php",
  },
  {
    id: "kodai-villa",
    title: "Kodai Villa",
    category: "Hospitality",
    subtitle: "Hillside Timber & Stone Retreat · Kodaikanal",
    scope: "Hospitality · Design & Build",
    location: "Kodaikanal",
    image: "/images/projects_residential_kodai-villa_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/kodai-villa.php",
  },

  // Interior (9)
  {
    id: "athira-residence-interior",
    title: "Mrs. Athira Residence Interior",
    category: "Interior",
    subtitle: "Bespoke Living & Dining · Kadayanallur",
    scope: "Interior Architecture",
    location: "Kadayanallur",
    image: "/images/projects_interior_athira-residence_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/athira-residence.php",
  },
  {
    id: "dr-nisha-interior",
    title: "Dr. Nisha Interior",
    category: "Interior",
    subtitle: "Serene Neutral Palette · Tenkasi",
    scope: "Interior Design · Execution",
    location: "Tenkasi",
    image: "/images/projects_interior_nisha-interior_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/nisha-interior.php",
  },
  {
    id: "pandiyan-interior",
    title: "Mr. Pandiyan Interior",
    category: "Interior",
    subtitle: "Custom Millwork & Warm Lighting",
    scope: "Interior Architecture",
    location: "Tamil Nadu",
    image: "/images/projects_interior_pandian-interior_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/pandian-interior.php",
  },
  {
    id: "prabhu-interior",
    title: "Mr. Prabhu Interior",
    category: "Interior",
    subtitle: "Contemporary Residence Interiors",
    scope: "Interior Design",
    location: "Tamil Nadu",
    image: "/images/projects_interior_prabhu-interior_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/prabhu-interior.php",
  },
  {
    id: "premier-office-interior",
    title: "Premier Office Interior",
    category: "Interior",
    subtitle: "Acoustic Glass & Executive Suites · Tenkasi",
    scope: "Commercial Interiors",
    location: "Tenkasi",
    image: "/images/projects_interior_premier-office-interior_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/premier-office-interior.php",
  },
  {
    id: "premier-residence-interior",
    title: "Premier Residence Interior",
    category: "Interior",
    subtitle: "Refined Materiality & Spatial Flow",
    scope: "Residential Interiors",
    location: "Tamil Nadu",
    image: "/images/projects_interior_premier-residence-interior_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/premier-residence-interior.php",
  },
  {
    id: "bali-villa-interior",
    title: "Bali Villa Interior",
    category: "Interior",
    subtitle: "Tropical Hospitality Suite · Tenkasi",
    scope: "Interior Architecture",
    location: "Tenkasi",
    image: "/images/projects_interior_pss-villa-interior_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/pss-villa-interior.php",
  },
  {
    id: "raja-interior",
    title: "Mr. Raja Interior",
    category: "Interior",
    subtitle: "Tailored Family Living · Melagaram",
    scope: "Interior Design · Execution",
    location: "Melagaram",
    image: "/images/projects_interior_raja-interior_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/raja-interior.php",
  },
  {
    id: "sathya-narayanan-interior",
    title: "Mr. Sathya Narayanan Interior",
    category: "Interior",
    subtitle: "Minimalist Residence Interiors",
    scope: "Interior Architecture",
    location: "Tamil Nadu",
    image: "/images/projects_interior_sathyanarayanan-interior_1.jpg",
    sourceUrl: "https://www.richardarchstudio.in/sathyanarayanan-interior.php",
  },
];

export const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: "architectural-design",
    tag: "Architecture",
    caption: "Tailored architectural concepts shaped around light, wind, and site.",
    image: "/images/hero-bg-2.jpg",
  },
  {
    id: "structural-mep",
    tag: "Engineering",
    caption: "Integrated Structural & MEP engineering for lasting strength and safety.",
    image: "/images/why-choose-img-1.jpg",
  },
  {
    id: "interior-craft",
    tag: "Interiors",
    caption: "Bespoke interiors balancing warm materiality with everyday utility.",
    image: "/images/why-choose-img-2.jpg",
  },
  {
    id: "design-build",
    tag: "Design & Build",
    caption: "Single-point turnkey execution from foundation to final handover.",
    image: "/images/hero-bg-3.jpg",
  },
  {
    id: "material-curation",
    tag: "Materials",
    caption: "3D visualizations and tactile material palettes curated before build.",
    image: "/images/why-choose-img-3.jpg",
  },
  {
    id: "commercial-spaces",
    tag: "Commercial",
    caption: "High-impact commercial, healthcare, and institutional environments.",
    image: "/images/hero-bg-4.jpg",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Initial Consultation",
    description:
      "We begin with a one-on-one conversation with Ar. Nikhil Richard to understand your vision, lifestyle, functional requirements, and budget.",
    duration: "Week 1",
    image: "/images/about-img-1.jpg",
  },
  {
    step: "02",
    title: "Site Study & Feasibility",
    description:
      "Detailed site measurements, solar orientation, wind-flow analysis, and local regulatory assessment to ground every design decision.",
    duration: "Weeks 2–3",
    image: "/images/projects_residential_poigai-residence_4.jpg",
  },
  {
    step: "03",
    title: "Architectural Concept",
    description:
      "Spatial zoning, massing studies, and floor plan iterations crafted to maximize natural daylight, cross-ventilation, and proportion.",
    duration: "Weeks 4–6",
    image: "/images/projects_residential_skewed-house_1.jpg",
  },
  {
    step: "04",
    title: "3D & Material Curation",
    description:
      "Photorealistic 3D renderings alongside physical stone, timber, and finish selections so you experience the space before breaking ground.",
    duration: "Weeks 7–8",
    image: "/images/projects_interior_pss-villa-interior_1.jpg",
  },
  {
    step: "05",
    title: "Structural & MEP Engineering",
    description:
      "Complete structural drawings, electrical, plumbing, and HVAC coordination engineered for durability, safety, and zero site surprises.",
    duration: "Weeks 9–11",
    image: "/images/why-choose-img-4.jpg",
  },
  {
    step: "06",
    title: "Turnkey Execution",
    description:
      "Dedicated project management, quality-checked craftsmanship, and transparent milestone tracking across every construction phase.",
    duration: "Build Phase",
    image: "/images/projects_residential_athiraa-residence_1.jpg",
  },
  {
    step: "07",
    title: "Final Walkthrough",
    description:
      "A comprehensive quality inspection and personal walkthrough with our studio team before handing over the keys to your completed space.",
    duration: "Handover",
    image: "/images/projects_interior_premier-residence-interior_1.jpg",
  },
];
