/**
 * All site copy lives here. Edit this file to update text across the website.
 * Items marked TODO still need confirming.
 */

export const site = {
  name: "AiTion Labs",
  tagline: "AI Innovation Labs",
  description:
    "AiTion Labs (AI Innovation Labs) builds agentic AI software as a service, creates websites for new businesses, and audits, fixes and rebuilds websites for established ones.",
  url: "https://aitionlabs.com", // TODO: confirm production domain
  email: "info@aitionlabs.com",
  whatsapp: {
    display: "+971 52 507 9960",
    href: "https://wa.me/971525079960?text=Hi%20AiTion%20Labs%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services.",
  },
  location: "Serving businesses worldwide", // TODO: add city/country if wanted
  year: 2026,
  socials: [
    { label: "LinkedIn", icon: "linkedin", handle: "AiTion Labs", href: "https://www.linkedin.com/company/inftest/" },
    { label: "Instagram", icon: "instagram", handle: "@aitionlabs.ae", href: "https://www.instagram.com/aitionlabs.ae/" },
  ],
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "tranZ", href: "/tranz-ai" },
  { label: "Use cases", href: "/use-cases" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const hero = {
  badge: "Agentic AI · Websites · SaaS",
  title: { before: "AI agents that", highlight: "get work done", after: "." },
  intro:
    "Most AI tools answer questions. Agentic AI gets work done. Our AI agents understand goals, plan the steps, connect to your systems and complete tasks on their own — while keeping people in control of the decisions that matter.",
};

/** Answer vs. agent comparison shown on the home page. */
export const agenticSteps = [
  { title: "Understand the goal", body: "Agents work from what you want achieved, not a script of clicks." },
  { title: "Plan the steps", body: "They break the goal into tasks and decide the right order to run them." },
  { title: "Connect to your systems", body: "They use your data, tools and platforms through secure integrations." },
  { title: "Complete the work", body: "Tasks get done end to end — with people approving the decisions that matter." },
] as const;

export type ServiceIcon = "bot" | "sparkles" | "layout" | "plug" | "globe" | "audit";

export const services: {
  slug: string;
  icon: ServiceIcon;
  title: string;
  summary: string;
  deliverables: string[];
}[] = [
  {
    slug: "agentic-saas",
    icon: "bot",
    title: "Agentic AI SaaS products",
    summary: "AI agents that automate real business workflows end to end — from the first trigger to the finished result.",
    deliverables: ["Workflow automation agents", "Multi-step task execution", "Human-in-the-loop approvals", "Monitoring & audit trails"],
  },
  {
    slug: "custom-agents",
    icon: "sparkles",
    title: "Custom AI agents & copilots",
    summary: "Agents and copilots built around your business, integrated with your data, tools and platforms.",
    deliverables: ["Custom AI agents", "Copilots & assistants", "Knowledge & data connections", "Tool and API integrations"],
  },
  {
    slug: "new-websites",
    icon: "globe",
    title: "Websites for new businesses",
    summary: "Starting a business? We design, build and launch a fast, professional website that helps customers find and trust you from day one.",
    deliverables: ["Brand-ready design", "Mobile-first build", "SEO foundations", "Hosting & launch"],
  },
  {
    slug: "website-audit",
    icon: "audit",
    title: "Website audit, fix & rebuild",
    summary: "Already have a website? We audit it, fix what's holding it back, and help you rebuild when it's time for something new.",
    deliverables: ["Performance & SEO audit", "Accessibility & security checks", "Bug fixes & improvements", "Redesign & rebuild"],
  },
  {
    slug: "saas-platforms",
    icon: "layout",
    title: "SaaS platforms & web apps",
    summary: "Modern SaaS platforms and web applications — designed, engineered and launched by our team.",
    deliverables: ["SaaS platforms", "Web applications", "Dashboards & portals", "Product & UX design"],
  },
  {
    slug: "ai-integration",
    icon: "plug",
    title: "AI integration",
    summary: "Add intelligence to the software you already have, without rebuilding what already works.",
    deliverables: ["AI features in existing products", "Smart search & assistants", "Document & data understanding", "Automation of manual steps"],
  },
];

export const process = {
  intro:
    "We take products from idea to launch. Every product is built to be reliable, secure and simple to use — because AI is only useful when people trust it.",
  steps: [
    { step: "01", title: "Strategy", body: "We find where agents can take real work off your team and define what success looks like." },
    { step: "02", title: "Design", body: "Simple, clear experiences that keep people informed and in control." },
    { step: "03", title: "AI engineering", body: "Agents, integrations and guardrails engineered to be reliable and secure." },
    { step: "04", title: "Cloud", body: "Scalable, monitored cloud infrastructure built for production from day one." },
    { step: "05", title: "Improve", body: "Ongoing improvement after launch, so your product gets better as it's used." },
  ],
} as const;

export const pillars = [
  { value: "End to end", label: "Idea to launch, one team" },
  { value: "Agentic", label: "Agents that complete tasks" },
  { value: "Human control", label: "People approve key decisions" },
  { value: "Secure", label: "Built to be trusted" },
] as const;

/** Example workflows an agent can run — illustrative, not client case studies. */
export const useCases = [
  {
    slug: "operations",
    area: "Operations",
    title: "Back-office processing agent",
    summary: "Reads incoming documents and emails, extracts the details, updates your systems and flags exceptions for review.",
    tags: ["Documents", "Data entry", "Approvals"],
  },
  {
    slug: "support",
    area: "Customer support",
    title: "Support resolution agent",
    summary: "Answers customer questions, looks up orders and accounts, and resolves routine requests — handing complex cases to your team.",
    tags: ["Helpdesk", "CRM", "Hand-off"],
  },
  {
    slug: "sales",
    area: "Sales",
    title: "Lead research & follow-up agent",
    summary: "Researches new leads, enriches your CRM, drafts personalised follow-ups and schedules them for approval.",
    tags: ["CRM", "Email", "Research"],
  },
  {
    slug: "finance",
    area: "Finance",
    title: "Invoice & reconciliation agent",
    summary: "Matches invoices to orders and payments, chases missing information and prepares entries for sign-off.",
    tags: ["Invoices", "Reconciliation", "Accounting"],
  },
  {
    slug: "hr",
    area: "People & HR",
    title: "Recruiting coordination agent",
    summary: "Screens applications against your criteria, schedules interviews and keeps candidates updated.",
    tags: ["Screening", "Scheduling", "Communication"],
  },
  {
    slug: "reporting",
    area: "Management",
    title: "Reporting & insights agent",
    summary: "Pulls data from your tools, builds regular reports and highlights what needs attention.",
    tags: ["Analytics", "Reports", "Alerts"],
  },
] as const;

export const mission =
  "To make agentic AI practical for every business, turning hours of manual work into results delivered automatically.";

export const values = [
  {
    title: "People in control",
    body: "Agents do the work; people make the decisions that matter. Every product is designed around that balance.",
  },
  {
    title: "Reliable by design",
    body: "AI is only useful when it works every time. We engineer, test and monitor for dependability.",
  },
  {
    title: "Secure from day one",
    body: "Your data and systems are protected with security built into every integration and deployment.",
  },
  {
    title: "Simple to use",
    body: "Powerful doesn't have to mean complicated. We build products people trust and enjoy using.",
  },
] as const;

export const founder = {
  name: "Mohammed Infas",
  role: "Founder & CEO",
  image: "/team/founder-ceo.webp",
  bio: "Mohammed Infas founded AiTion Labs to make agentic AI practical for every business — building AI agents that turn hours of manual work into results delivered automatically.",
  quote: "Most AI tools answer questions. We build AI that gets work done — while keeping people in control.",
  socials: [
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/mohammed-infas/" },
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/moh.infas/" },
  ],
} as const;

export const cta = {
  title: "Building something with AI?",
  highlight: "Let’s talk.",
  body: "Tell us about the work you want automated or the product you want to build. We'll reply with honest thoughts on how agentic AI can help.",
};

/** Industries we focus on — shown as tabs on the home page. */
export const industries = [
  {
    id: "transportation",
    icon: "truck",
    label: "Transportation",
    tag: "Limousine · Chauffeur · Fleet",
    title: "Smarter operations from booking to drop-off.",
    body: "Transport companies juggle bookings, drivers, vehicles, flights and partners all day. We build software and AI agents that keep every trip on track — including our own product, tranZ.",
    points: [
      "Booking, dispatch and fleet management",
      "Flight tracking and live trip visibility",
      "Driver apps and partner outsourcing",
      "AI agents for scheduling and routine follow-ups",
    ],
    link: { label: "Explore tranZ", href: "/tranz-ai" },
    tasks: ["Flight EK202 delayed — pickup moved to 19:55", "Driver assigned · S-Class · DXB T3", "Service due: 2 vehicles this week"],
  },
  {
    id: "tourism",
    icon: "palm",
    label: "Tourism",
    tag: "Tour operators · Hotels · Travel agencies",
    title: "Guest experiences that run themselves.",
    body: "From enquiries to itineraries, tourism runs on fast, personal replies. We build websites, booking flows and AI agents that answer guests, plan trips and keep your team focused on hospitality.",
    points: [
      "Websites and online booking for tours and stays",
      "AI assistants that answer guest questions 24/7",
      "Automated itineraries, confirmations and reminders",
      "Reviews, follow-ups and repeat-guest campaigns",
    ],
    link: { label: "Talk to us about tourism", href: "/contact" },
    tasks: ["New enquiry: desert safari for 4 — quote sent", "Itinerary confirmed · 3 nights · Dubai", "Reminder sent: pickup tomorrow 07:30"],
  },
  {
    id: "ecommerce",
    icon: "bag",
    label: "E-commerce",
    tag: "Online stores · D2C brands · Marketplaces",
    title: "Sell more, with less manual work.",
    body: "Online stores lose hours to support tickets, order updates and catalogue upkeep. We build fast storefronts and AI agents that handle the repetitive work so you can focus on growth.",
    points: [
      "Fast, conversion-focused store websites",
      "AI support agents for orders, returns and FAQs",
      "Product descriptions and catalogue automation",
      "Order, inventory and customer insights",
    ],
    link: { label: "Talk to us about e-commerce", href: "/contact" },
    tasks: ["Where is my order? — tracking link sent", "Return approved · label emailed", "12 product descriptions drafted for review"],
  },
] as const;

export type IndustryIcon = (typeof industries)[number]["icon"];

/** Our products. */
export const tranz = {
  name: "tranZ",
  formerly: "Limo AI",
  tagline: "Operations, elevated.",
  summary:
    "tranZ is an operations platform for limousine, chauffeur and transport companies — bookings, dispatch, fleet, drivers and partners in one place, with a mobile app for drivers.",
  audience: "Built for limousine, chauffeur and ground-transport operators.",
  features: [
    {
      icon: "calendar",
      title: "Bookings",
      body: "Capture passengers, arrivals and departures, flight numbers, journeys, fares and notes — with address suggestions as you type.",
    },
    {
      icon: "route",
      title: "Dispatch & outsourcing",
      body: "Assign your own drivers and vehicles, or outsource a job to a partner company, with a full assignment history.",
    },
    {
      icon: "car",
      title: "Fleet & maintenance",
      body: "Vehicle profiles, mileage and trip logs, and service reminders by kilometres or date — whichever comes first.",
    },
    {
      icon: "plane",
      title: "Flight tracking",
      body: "Check flight status for airport jobs, see when drivers need to be ready, and get alerts when flights change.",
    },
    {
      icon: "map",
      title: "Live trip tracking",
      body: "See drivers currently on a trip and their progress, so the operations team always knows where things stand.",
    },
    {
      icon: "smartphone",
      title: "Driver app",
      body: "An installable mobile app where drivers check in and out, start and end trips, and see only their own assignments.",
    },
    {
      icon: "users",
      title: "Customers & suppliers",
      body: "Customer profiles and a register of partner companies, with search, filters and CSV export.",
    },
    {
      icon: "shield",
      title: "Roles & security",
      body: "Admins, managers, viewers and drivers each see exactly what they should — enforced in the database, per company.",
    },
  ],
  roadmap: "AI agents for smarter dispatch and automated operations are on the way.",
} as const;

export type TranzIcon = (typeof tranz.features)[number]["icon"];

export const interests = [
  "Agentic AI / custom agents",
  "New website",
  "Website audit & fix",
  "SaaS platform or web app",
  "AI integration",
  "tranZ demo",
  "Something else",
] as const;

export const budgets = ["< $10k", "$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k+"] as const;
