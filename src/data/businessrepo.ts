export interface ServiceDomain {
  id: string;
  index: string;
  name: string;
  shortName: string;
  desc: string;
  longDesc: string;
  tags: string[];
  deliverables: string[];
}

export interface BusinessSolution {
  id: string;
  index: string;
  name: string;
  desc: string;
  tags: string[];
}

export interface IndustrySector {
  id: string;
  name: string;
  features: string;
}

export interface ProcessStage {
  index: string;
  name: string;
  summary: string;
  detail: string;
}

export interface AcademicPackage {
  id: string;
  badge: string;
  title: string;
  priceRange: string;
  priceSubtext: string;
  deliveryTime?: string;
  plagiarismBadge: string;
  isAddon?: boolean;
  summary: string;
  inclusions: string[];
  footnote: string;
  ctaLabel: string;
  inquiryContext: string;
}

export const BRAND = {
  name: "BusinessRepo",
  wordmark: "BUSINESSREPO",
  tagline: "Turning Ideas into Reality",
  businessTagline: "Your Business, Powered Up.",
  coverage: "Pan-India Remote & On-Site Delivery",
} as const;

/**
 * Poster 2: 12 Customised Business Software & Growth Solutions
 */
export const BUSINESS_SOLUTIONS: BusinessSolution[] = [
  {
    id: "pos-billing",
    index: "01",
    name: "POS & Billing",
    desc: "Fast billing, barcode scanning and GST invoices.",
    tags: ["BARCODE", "GST", "MULTI-STORE"],
  },
  {
    id: "erp-systems",
    index: "02",
    name: "ERP Systems",
    desc: "Purchase, sales, stock and accounts in one system.",
    tags: ["PURCHASE", "SALES", "REPORTS"],
  },
  {
    id: "crm-leads",
    index: "03",
    name: "CRM & Leads",
    desc: "Track leads, follow-ups and every customer.",
    tags: ["LEADS", "FOLLOW-UPS", "WHATSAPP"],
  },
  {
    id: "inventory-stock",
    index: "04",
    name: "Inventory & Stock",
    desc: "Real-time stock with batch, expiry and alerts.",
    tags: ["STOCK", "BATCH", "ALERTS"],
  },
  {
    id: "accounting-gst",
    index: "05",
    name: "Accounting & GST",
    desc: "Invoices, e-way bills and GST return reports.",
    tags: ["INVOICES", "E-WAY BILL", "GSTR"],
  },
  {
    id: "hrms-payroll",
    index: "06",
    name: "HRMS & Payroll",
    desc: "Attendance, leave and salary slips, automated.",
    tags: ["ATTENDANCE", "PAYROLL"],
  },
  {
    id: "ecommerce-stores",
    index: "07",
    name: "E-commerce Stores",
    desc: "Sell online with payments and order tracking.",
    tags: ["PAYMENTS", "ORDERS", "DELIVERY"],
  },
  {
    id: "business-websites",
    index: "08",
    name: "Business Websites",
    desc: "Fast, SEO-ready websites that bring customers.",
    tags: ["SEO", "RESPONSIVE"],
  },
  {
    id: "business-mobile-apps",
    index: "09",
    name: "Mobile Apps",
    desc: "Android and iOS apps for customers and staff.",
    tags: ["ANDROID", "iOS"],
  },
  {
    id: "booking-systems",
    index: "10",
    name: "Booking Systems",
    desc: "Online appointments, reminders and payments.",
    tags: ["SLOTS", "REMINDERS"],
  },
  {
    id: "dashboards-mis",
    index: "11",
    name: "Dashboards & MIS",
    desc: "Live sales, profit and branch-wise insights.",
    tags: ["ANALYTICS", "KPIs", "TALLY"],
  },
  {
    id: "digital-marketing",
    index: "12",
    name: "Digital Marketing",
    desc: "SEO, social media and ads that drive sales.",
    tags: ["SEO", "SOCIAL", "ADS"],
  },
];

/**
 * Poster 2: 19+ Industries We Serve
 */
export const INDUSTRIES: IndustrySector[] = [
  {
    id: "retail",
    name: "Retail & Supermarkets",
    features: "POS · Inventory · Loyalty",
  },
  {
    id: "restaurants",
    name: "Restaurants & Cafés",
    features: "KOT · Table Orders · Online Menu",
  },
  {
    id: "hospitals",
    name: "Hospitals & Clinics",
    features: "Patient Records · OP Billing",
  },
  {
    id: "pharmacy",
    name: "Pharmacy & Medical",
    features: "Batch & Expiry · Billing",
  },
  {
    id: "schools",
    name: "Schools & Colleges",
    features: "School ERP · Fees · Attendance",
  },
  {
    id: "coaching",
    name: "Coaching & Training",
    features: "LMS · Admissions · Online Tests",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    features: "Production ERP · BOM · QC",
  },
  {
    id: "wholesale",
    name: "Wholesale & Distribution",
    features: "Orders · Dealer App · Route Sales",
  },
  {
    id: "jewellery",
    name: "Jewellery",
    features: "Gold-Rate Billing · Stock · Girvi",
  },
  {
    id: "textiles",
    name: "Textiles & Garments",
    features: "Size/Colour Stock · Billing",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    features: "Property CRM · Listings · Site Visits",
  },
  {
    id: "construction",
    name: "Construction",
    features: "Project Tracking · Material · Labour",
  },
  {
    id: "hotels",
    name: "Hotels & Lodges",
    features: "Room Booking · Front Desk",
  },
  {
    id: "travel",
    name: "Travel & Tourism",
    features: "Booking Portal · Itineraries",
  },
  {
    id: "logistics",
    name: "Logistics & Transport",
    features: "Fleet Tracking · Trip Sheets",
  },
  {
    id: "automobile",
    name: "Automobile & Service",
    features: "Job Cards · Spares · Reminders",
  },
  {
    id: "salons",
    name: "Salons, Spas & Gyms",
    features: "Memberships · Appointments",
  },
  {
    id: "ca-finance",
    name: "CA & Finance Firms",
    features: "Client Portal · GST/ITR Tracking",
  },
  {
    id: "agriculture",
    name: "Agriculture & Dairy",
    features: "Milk Collection · Farmer Payments",
  },
];

/**
 * Poster 1: 7 Academic & Engineering R&D Project Domains
 */
export const SERVICES: ServiceDomain[] = [
  {
    id: "web-development",
    index: "01",
    name: "Web Development",
    shortName: "Web Dev",
    desc: "Modern, scalable and responsive web applications.",
    longDesc:
      "Full-stack web platforms, cloud dashboards, SaaS portals, and real-time distributed applications engineered with modern JavaScript and TypeScript stacks.",
    tags: ["MERN", "MEAN", "NEXT.JS"],
    deliverables: ["Full Source Code", "Cloud Deployment", "API & DB Schema", "Project Report"],
  },
  {
    id: "iot-projects",
    index: "02",
    name: "IoT Projects",
    shortName: "IoT Systems",
    desc: "Smart, connected and automated systems.",
    longDesc:
      "Sensor-driven hardware prototypes, ESP32/Arduino/Raspberry Pi telemetry nodes, MQTT cloud bridges, and automated industrial/smart-city monitoring.",
    tags: ["SENSORS", "AUTOMATION", "MQTT"],
    deliverables: ["Working Hardware Kit", "Circuit Schematics", "Live Dashboard", "Documentation"],
  },
  {
    id: "ai-ml-projects",
    index: "03",
    name: "AI / ML Projects",
    shortName: "AI / ML",
    desc: "Machine learning, deep learning and AI solutions.",
    longDesc:
      "Computer vision, NLP, predictive pipelines, custom neural networks, and Generative AI / RAG applications with reproducible training notebooks and live inference UIs.",
    tags: ["ML", "DL", "GEN AI"],
    deliverables: ["Trained Weights", "Dataset Pipeline", "Inference App", "IEEE Paper Support"],
  },
  {
    id: "mobile-apps",
    index: "04",
    name: "Mobile Apps",
    shortName: "Mobile Apps",
    desc: "User-friendly, high-performance mobile apps.",
    longDesc:
      "Native and cross-platform Android & iOS applications featuring offline sync, push notifications, ML on-device inference, and clean modern UX.",
    tags: ["ANDROID", "iOS", "FLUTTER"],
    deliverables: ["Installable APK / IPA", "Backend API", "UI Flows", "Source Repository"],
  },
  {
    id: "data-science",
    index: "05",
    name: "Data Science",
    shortName: "Data Science",
    desc: "Analysis and visualization for smarter decisions.",
    longDesc:
      "End-to-end exploratory data engineering, statistical modelling, interactive BI dashboards, and forecasting engines that turn raw datasets into clear decisions.",
    tags: ["ANALYTICS", "VISUALIZATION", "PYTHON"],
    deliverables: ["Interactive Dashboards", "Clean Pipelines", "Statistical Analysis", "Presentation Deck"],
  },
  {
    id: "mechanical",
    index: "06",
    name: "Mechanical",
    shortName: "Mechanical",
    desc: "CAD design, 3D modelling and simulation.",
    longDesc:
      "Precision 3D part and assembly modelling, FEA structural/thermal analysis, kinematic simulation, and fabrication-ready engineering drawings.",
    tags: ["CAD", "3D", "SIMULATION"],
    deliverables: ["3D CAD Assemblies", "FEA / CFD Reports", "2D Drafting", "Prototype Guidance"],
  },
  {
    id: "ece-projects",
    index: "07",
    name: "ECE Projects",
    shortName: "ECE / VLSI",
    desc: "Embedded systems, VLSI and electronics.",
    longDesc:
      "Microcontroller firmware, FPGA/Verilog/VHDL digital design, signal processing, PCB layout, and wireless communication systems built to specification.",
    tags: ["EMBEDDED", "VLSI", "PCB"],
    deliverables: ["Verilog / Firmware", "Simulation Waveforms", "Hardware Prototype", "Technical Thesis"],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: "01",
    name: "Discuss",
    summary: "Requirement scoping, workflow audit & blueprint sign-off.",
    detail:
      "Whether scoping a multi-branch ERP/POS rollout or locking down an IEEE engineering abstract, we map clear goals, timelines, and deliverables upfront.",
  },
  {
    index: "02",
    name: "Design",
    summary: "System architecture, DB schemas, CAD/circuits & UI flows.",
    detail:
      "We design intuitive staff/customer interfaces, GST-compliant data models, 3D CAD assemblies, and hardware schematics before writing code.",
  },
  {
    index: "03",
    name: "Develop",
    summary: "Custom engineering across software, mobile, AI & hardware.",
    detail:
      "Iterative sprints with live milestone demos — covering POS/ERP modules, mobile apps, ML models, microcontroller firmware, or digital growth setups.",
  },
  {
    index: "04",
    name: "Deliver",
    summary: "Deployment, staff onboarding, documentation & support.",
    detail:
      "Cloud/on-premise go-live, barcode/billing hardware setup, staff training, or complete academic documentation and 1-on-1 viva walkthroughs.",
  },
];

/**
 * Academic Project Pricing Tiers & IEEE Conference Publication Add-On
 */
export const ACADEMIC_PACKAGES: AcademicPackage[] = [
  {
    id: "case-1-full-project",
    badge: "CASE 01 · END-TO-END PROJECT",
    title: "Full Academic Project + Report & IEEE Paper",
    priceRange: "₹10,000 – ₹12,000",
    priceSubtext:
      "Software base fare · IoT & ECE project pricing changes completely based on purchased hardware devices",
    deliveryTime: "10 – 12 Days Delivery",
    plagiarismBadge: "≤ 5% Plagiarism (College & Conference Application)",
    summary:
      "Complete working build, full documentation, presentation decks, live walkthroughs, and revision support in one turnkey student package.",
    inclusions: [
      "Complete end-to-end working project build & source code",
      "Full Project Report + IEEE format paper included",
      "3 presentation decks (3 PPTs) ready for reviews & final viva",
      "2× live 1-on-1 project explanation sessions",
      "Up to 2× code correction rounds included",
      "Up to 2× Project Report / IEEE paper correction rounds included",
      "AI plagiarism & content plagiarism check reports for both IEEE paper & Project Report",
      "Up to ≤ 5% plagiarism — suitable for college submission & applying to conferences",
    ],
    footnote:
      "Base fare applies to standard software scope. For IoT & ECE projects, total pricing changes completely depending on the sensors, boards, and hardware devices purchased.",
    ctaLabel: "Enquire Case 01 Package",
    inquiryContext:
      "Academic Case 1: End-to-End Project + Report + IEEE + 3 PPTs (₹10,000–₹12,000)",
  },
  {
    id: "case-2-docs-only",
    badge: "CASE 02 · DOCUMENTATION ONLY",
    title: "Project Report + IEEE Paper Only",
    priceRange: "₹6,000 – ₹7,000",
    priceSubtext: "Documentation-only fare (~₹7,000 standard) · No project build",
    plagiarismBadge: "AI & Content Plagiarism Checks Included",
    summary:
      "Designed for students and teams who have already built their project and need university-ready documentation and an IEEE paper.",
    inclusions: [
      "Complete structured Project Report formatted to college guidelines",
      "IEEE format paper drafted around your project implementation",
      "AI plagiarism & content plagiarism check reports included for both documents",
      "Ideal when your software or hardware prototype is already ready",
    ],
    footnote:
      "Covers Project Report + IEEE paper + plagiarism checks only (project code, PPTs, and conference publication authoring not included).",
    ctaLabel: "Enquire Case 02 Docs",
    inquiryContext:
      "Academic Case 2: Project Report + IEEE Paper Only (₹6,000–₹7,000)",
  },
  {
    id: "conference-paper-addon",
    badge: "ADD-ON · CONFERENCE PUBLICATION PAPER",
    title: "Strict ≤ 1% Plagiarism Conference Paper",
    priceRange: "₹8,000 – ₹10,000",
    priceSubtext: "Billed separately · Covers paper writing ONLY (registration fees extra)",
    plagiarismBadge: "≤ 1% Strict Plagiarism Guarantee",
    isAddon: true,
    summary:
      "Dedicated high-depth research paper authoring for students publishing in IEEE or international conferences requiring ultra-low similarity.",
    inclusions: [
      "Charged separately — NOT included in Case 1 (₹10k–₹12k) or Case 2 (₹6k–₹7k)",
      "Expanded original research content written specifically for conference publication",
      "Strict ≤ 1% plagiarism threshold (verified AI + content plagiarism check)",
      "Fee covers research paper authoring ONLY — conference registration fee is separate",
    ],
    footnote:
      "CAUTION: Once your paper is selected by the conference, the official conference registration / publication fee must be paid separately as decided by that conference.",
    ctaLabel: "Add ≤ 1% Conference Paper",
    inquiryContext:
      "Conference Publication Add-On: ≤1% Plagiarism IEEE Paper Only (₹8,000–₹10,000)",
  },
];

export const ACADEMIC_CAUTION_NOTES: { title: string; detail: string }[] = [
  {
    title: "IoT & ECE Hardware Projects — Pricing Changes Completely by Devices",
    detail:
      "IoT and ECE project pricing varies and changes completely depending on the sensors, microcontrollers, boards, modules, and hardware devices we purchase for your build — the ₹10,000 – ₹12,000 range is the standard software base fare only.",
  },
  {
    title: "Conference Publication Is Charged Separately",
    detail:
      "Publishing an IEEE paper in a conference is NOT included in Case 1 (₹10,000 – ₹12,000) or Case 2 (₹6,000 – ₹7,000), because conference publication demands substantially more original research writing and strict similarity control.",
  },
  {
    title: "≤ 5% vs ≤ 1% Plagiarism Tiers",
    detail:
      "The ₹10,000 – ₹12,000 base package provides up to ≤ 5% plagiarism (suitable only for college submission and initial conference application). Strict ≤ 1% plagiarism conference paper writing is charged separately at ₹8,000 – ₹10,000 (paper only).",
  },
  {
    title: "Conference Selection & Registration Fees Excluded",
    detail:
      "The ₹8,000 – ₹10,000 add-on covers authoring the ≤ 1% plagiarism paper ONLY. Once your paper is accepted/selected by a conference, you must pay the official conference registration/publication fee separately — that fee is decided solely by the respective conference.",
  },
  {
    title: "Scope & Included Revisions",
    detail:
      "Case 1 (₹10,000 – ₹12,000) is the base fare for standard academic projects (10–12 days delivery, 2 project explanations, 2 code corrections & 2 report/IEEE paper corrections) and may vary depending on project size.",
  },
];
