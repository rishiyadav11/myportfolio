/**
 * Case studies. Add a project by appending an object here and dropping
 * screenshots into /public/work/<slug>-desktop.webp and <slug>-mobile.webp.
 *
 * Honesty rule: only fill `metrics`, `testimonial`, `role`, `duration` with real,
 * confirmed information. Leave them out otherwise and the UI hides them. Example:
 *
 *   metrics: [{ label: "<what>", value: "<measured number>", note: "<how and when measured>" }],
 *   testimonial: { quote: "<their words>", author: "<name>", role: "<job, company>" },
 */

export type Industry =
  | "Healthcare"
  | "Education"
  | "Hospitality"
  | "Retail & e-commerce"
  | "Fitness"
  | "SaaS & AI"
  | "Brands & studios";

export const industries: Industry[] = [
  "Healthcare",
  "Education",
  "Hospitality",
  "Retail & e-commerce",
  "Fitness",
  "SaaS & AI",
  "Brands & studios",
];

/** A measured outcome: Lighthouse score, load time, enquiry lift, and so on. */
export type Metric = {
  label: string;
  value: string;
  /** e.g. "Measured 15 Oct 2026, Lighthouse mobile" */
  note?: string;
};

/** A client's own words, published with their permission. */
export type ProjectTestimonial = {
  quote: string;
  author: string;
  role?: string;
};

export type Project = {
  slug: string;
  client: string;
  industry: Industry;
  city?: string;
  year?: number;
  /** Live site. Leave out when the site is offline and the UI hides the link. */
  url?: string;
  /** Extra live URLs (e.g. subdomains) shown under the main link. */
  links?: { label: string; url: string }[];
  /** One plain-language line for cards. */
  summary: string;
  role?: string;
  duration?: string;
  problem?: string;
  built: string[];
  metrics?: Metric[];
  testimonial?: ProjectTestimonial;
  stack: string[];
  /** Areas used to link from local landing pages. */
  region?: "Narnaul" | "Haryana" | "Delhi NCR" | "India";
  featured?: boolean;
  /** Short technical note shown on /engineering. */
  architecture?: { title: string; what: string; why: string; tradeoffs: string };
  screenshots: {
    desktop: string;
    mobile: string;
    desktopAlt: string;
    mobileAlt: string;
  };
};

const shots = (slug: string, client: string) => ({
  desktop: `/work/${slug}-desktop.webp`,
  mobile: `/work/${slug}-mobile.webp`,
  desktopAlt: `${client} website home page on desktop`,
  mobileAlt: `${client} website home page on a phone`,
});

export const projects: Project[] = [
  {
    slug: "goyal-netra",
    client: "Goyal Netra",
    industry: "Healthcare",
    city: "Narnaul",
    region: "Narnaul",
    // TODO: confirm year, role, duration, problem and metrics.
    url: "https://www.goyalnetra.com/",
    summary: "Website for an eye hospital: treatments, doctors and appointment enquiries.",
    built: [
      "Treatment and service pages patients can understand",
      "Doctor profiles and hospital information",
      "Appointment enquiry flow that works on any phone",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Node.js"],
    featured: true,
    screenshots: shots("goyal-netra", "Goyal Netra"),
  },
  {
    slug: "pariksha-career-institute",
    client: "Pariksha Career Institute",
    industry: "Education",
    // TODO: confirm city, year, role, duration, problem and metrics.
    url: "https://www.parikshacareerinstitute.in/",
    summary: "Website for a coaching institute running NEET, JEE, Olympiad and foundation batches.",
    built: [
      "Course and batch pages for NEET, JEE, Olympiads and classes 8–10",
      "Admission enquiry form for parents and students",
      "Fast, mobile-first layout for students on budget phones",
    ],
    stack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS"],
    featured: true,
    screenshots: shots("pariksha-career-institute", "Pariksha Career Institute"),
  },
  {
    slug: "chadni-resorts",
    client: "Chandni Resorts",
    industry: "Hospitality",
    city: "Narnaul",
    region: "Narnaul",
    // TODO: confirm year, role, duration, problem and metrics.
    // Spelling is correct: the client registered "chadni", and chandniresorts.in does not exist.
    url: "https://www.chadniresorts.in/",
    summary: "Resort website with rooms, amenities, events and booking requests.",
    built: [
      "Room, amenity and event pages with large, fast-loading photos",
      "Booking request form that reaches the front desk directly",
      "Event and wedding enquiry flow",
    ],
    stack: ["Next.js", "Tailwind CSS"],
    featured: true,
    screenshots: shots("chadni-resorts", "Chandni Resorts"),
  },
  // TODO: Baemark (https://www.baemark.com/, fashion e-commerce) is left out for now: the
  // domain did not resolve on 15 Oct 2026, so there's no live site or screenshot to show.
  {
    slug: "rb-health-club",
    client: "RB Health Club",
    industry: "Fitness",
    city: "Narnaul",
    region: "Narnaul",
    // TODO: confirm year, role, duration, problem and metrics.
    url: "https://www.rbhealthclub.com/",
    summary: "Gym website with programmes, membership plans and enquiries.",
    built: [
      "Programme and membership plan pages",
      "Membership enquiry flow",
      "Mobile-first layout for people checking plans on the go",
    ],
    stack: ["Next.js", "Tailwind CSS", "Node.js"],
    screenshots: shots("rb-health-club", "RB Health Club"),
  },
  {
    slug: "reviewboost-ai",
    client: "ReviewBoost AI",
    industry: "SaaS & AI",
    // TODO: confirm year, role, duration, problem and metrics.
    url: "https://reviewboosted.in/",
    summary: "AI tool that drafts replies to customer reviews, grounded in each business's own details.",
    built: [
      "Review analysis and reply drafting with an open-weight LLM (Llama 3)",
      "Retrieval over each business's own information so replies stay specific",
      "Web dashboard to review and approve replies",
    ],
    stack: ["Python", "FastAPI", "Llama 3", "Qdrant", "LangChain", "Next.js"],
    featured: true,
    architecture: {
      title: "grounded AI replies",
      what: "A FastAPI service retrieves business-specific context from a Qdrant vector store and passes it to Llama 3 to draft a review reply, which a person approves in a Next.js dashboard.",
      why: "Generic LLM replies read as canned. Grounding each reply in the business's own details (services, hours, tone) keeps responses specific without fine-tuning a model per customer.",
      tradeoffs:
        "Retrieval adds latency and an extra service to run, but it keeps per-business data editable and avoids retraining. A human approval step trades full automation for fewer embarrassing replies.",
    },
    screenshots: shots("reviewboost-ai", "ReviewBoost AI"),
  },
  {
    slug: "yes-quote",
    client: "Yes",
    industry: "SaaS & AI",
    year: 2026,
    url: "https://yesquote.vercel.app/",
    summary: "Quoting tool for painters and remodelers: send a price as a link, get a yes, know who to follow up.",
    problem:
      "Painters and remodelers send a price, the customer goes quiet, and nobody knows whether the quote was even opened.",
    built: [
      "A quote page customers open without an account, to say yes, ask a question or say not now",
      "An owner's board showing which quotes were opened, who has replied and who to message today",
      "Follow-up messages already written, sent from the owner's own WhatsApp or texts",
      "Business accounts with a 14-day free trial, and prices in each country's currency",
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    featured: true,
    architecture: {
      title: "quotes that track themselves",
      what: "A Next.js app on Postgres. Each quote gets a long random link the customer opens without signing in. Opens and replies are saved to the quote, and the owner's board works out the next step from its dates.",
      why: "The customer should be able to answer in one tap, so there's no login on their side. Opens are counted in the browser, so a WhatsApp link preview doesn't look like a customer reading the quote.",
      tradeoffs:
        "Messages go out from the owner's own phone, not from a server. It means one more tap for the owner, but the customer hears from someone they know. Anyone holding a link can see that one quote, so links are unguessable and kept out of search.",
    },
    screenshots: shots("yes-quote", "Yes"),
  },

  // Added 15 Oct 2026. Summaries and "built" lists describe what is visible on each
  // live site. TODO for all: confirm year, role, duration, problem, metrics and stack.
  {
    slug: "vijay-hospital",
    client: "Vijay Hospital",
    industry: "Healthcare",
    city: "Narnaul",
    region: "Narnaul",
    url: "https://vijayhospitalnnl.in/",
    summary: "Bilingual website for a multispeciality hospital: departments, doctors, empanelments and appointments.",
    built: [
      "A page for each department, labelled in English and Hindi",
      "English and Hindi versions of the site with a language switch",
      "Doctor, empanelment and facility pages, plus blogs and careers",
      "Appointment booking and quick call buttons on every page",
    ],
    stack: ["Next.js"],
    screenshots: shots("vijay-hospital", "Vijay Hospital"),
  },
  {
    slug: "gice-academy",
    client: "GICE Computer Education",
    industry: "Education",
    city: "Narnaul",
    region: "Narnaul",
    url: "https://giceedu.com/",
    summary: "Website for a computer institute offering HARTRON, HKCL and Tally courses.",
    built: [
      "Course pages for computer basics, Tally, programming, web development and digital marketing",
      "Facilities, team and gallery pages",
      "Enquiry and contact flow for students and parents",
    ],
    stack: ["Next.js"],
    screenshots: shots("gice-academy", "GICE Computer Education"),
  },
  {
    slug: "revonix-labs",
    client: "Revonix Labs",
    industry: "Education",
    url: "https://revonixlabs.in/",
    summary: "Website for a venture studio that runs product-building labs inside schools.",
    built: [
      "Programme, curriculum and lab pages that explain the model to school leaders",
      "Research and resources sections",
      "Enquiry flow for schools that want to bring the programme in",
    ],
    stack: ["Next.js"],
    screenshots: shots("revonix-labs", "Revonix Labs"),
  },
  {
    slug: "saawariya-hotels",
    client: "Saawariya Hotels",
    industry: "Hospitality",
    city: "Narnaul",
    region: "Narnaul",
    url: "https://saawariyahotels.com/",
    summary: "Hotel website for rooms, a food court, conference halls and wedding bookings.",
    built: [
      "Room, facility and gallery pages with large photos",
      "Booking enquiry flow for rooms and events",
      "Pages for the conference hall and wedding venue",
    ],
    stack: ["Next.js"],
    screenshots: shots("saawariya-hotels", "Saawariya Hotels"),
  },
  {
    slug: "electronic-smart-plaza",
    client: "Electronics Smart Plaza",
    industry: "Retail & e-commerce",
    city: "Narnaul",
    region: "Narnaul",
    url: "https://electronicsmartplaza.com/",
    summary: "Showroom website for an electronics, appliance and furniture store.",
    built: [
      "Showroom pages for electronics, appliances and furniture",
      "Brand and collection pages customers can browse before visiting",
      "Delivery, installation and contact information",
    ],
    stack: ["Next.js"],
    screenshots: shots("electronic-smart-plaza", "Electronics Smart Plaza"),
  },
  {
    slug: "om-garments",
    client: "Om Garments",
    industry: "Retail & e-commerce",
    city: "Narnaul",
    region: "Narnaul",
    url: "https://omgarments.in/",
    summary: "Website for a clothing store selling to retail and wholesale customers.",
    built: [
      "Collection pages for men, women and kids",
      "Separate information for retail shoppers and wholesale buyers",
      "Store location and contact details for walk-in customers",
    ],
    stack: ["Next.js"],
    screenshots: shots("om-garments", "Om Garments"),
  },
  {
    slug: "happy-laptops",
    client: "Happy Laptops & Computer",
    industry: "Retail & e-commerce",
    city: "Narnaul",
    region: "Narnaul",
    url: "https://happylaptops.in/",
    links: [{ label: "Tally site", url: "https://tally.happylaptops.in/" }],
    summary: "Website for a laptop store and repair centre, plus a separate site for its Tally software business.",
    built: [
      "Store website covering laptops, custom PCs, repairs and accounting software",
      "A separate site for Tally sales, renewals, cloud hosting and support",
      "Store hours, location and WhatsApp contact on every page",
    ],
    stack: ["Next.js"],
    screenshots: shots("happy-laptops", "Happy Laptops & Computer"),
  },
  {
    slug: "happy-laptops-repair",
    client: "Happy Laptops repair tracker",
    industry: "Retail & e-commerce",
    city: "Narnaul",
    region: "Narnaul",
    url: "https://repair.happylaptops.in/",
    summary: "Repair tracking web app: customers check their repair status using the ticket number on their job slip.",
    built: [
      "Ticket numbers and barcoded job slips for every device that comes in",
      "Public status page where customers check their repair without calling",
      "Installable web app for staff to manage the workshop, with nothing to download from an app store",
    ],
    stack: ["Next.js"],
    screenshots: shots("happy-laptops-repair", "Happy Laptops repair tracker"),
  },
  {
    slug: "ravi-jangid",
    client: "Ravi Jangid",
    industry: "Fitness",
    city: "Narnaul",
    region: "Narnaul",
    url: "https://ravijangid.in/",
    summary: "Personal site for a fitness coach and the founder of RB Health Club.",
    built: [
      "Profile, achievements and gallery pages",
      "Training and coaching information",
      "Join and contact buttons linked to RB Health Club",
    ],
    stack: ["Next.js"],
    screenshots: shots("ravi-jangid", "Ravi Jangid"),
  },
  {
    slug: "ram-gurjar",
    client: "Ram Gurjar",
    industry: "Brands & studios",
    url: "https://www.ramgurjar.in/",
    summary: "Portfolio for a hotel general manager: resume, experience, media and testimonials.",
    built: [
      "Online resume and experience timeline",
      "Media and gallery section",
      "Skills, testimonials and contact pages",
    ],
    stack: [], // TODO: confirm stack (couldn't tell from the live site).
    screenshots: shots("ram-gurjar", "Ram Gurjar"),
  },
  {
    slug: "vidocraft",
    client: "Vidocraft",
    industry: "Brands & studios",
    city: "Narnaul",
    region: "Narnaul",
    url: "https://vidocraft.in/",
    summary: "Website for a social media and video agency serving local businesses.",
    built: [
      "Services, work samples, pricing and founder pages",
      "Lead capture with a booking call to action",
      "Dark, video-led design to match the agency's style",
    ],
    stack: ["Next.js"],
    screenshots: shots("vidocraft", "Vidocraft"),
  },
  {
    slug: "reworks-studio",
    client: "Reworks Studio",
    industry: "Brands & studios",
    // No `url`: reworksstudio.in stopped resolving (checked 24 Dec 2026).
    summary: "Studio website for a software and AI engineering practice.",
    built: [
      "Hand-drawn style home page with services, work and process sections",
      "Pages explaining web apps, AI agents and custom software services",
      "Booking flow for scoping calls",
    ],
    stack: ["Next.js"],
    screenshots: shots("reworks-studio", "Reworks Studio"),
  },
];

/** Projects whose site can still be visited. */
export const liveProjects = projects.filter((p): p is Project & { url: string } => Boolean(p.url));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = () => projects.filter((p) => p.featured);
export const projectsByRegion = (region: Project["region"]) =>
  projects.filter((p) => p.region === region);
