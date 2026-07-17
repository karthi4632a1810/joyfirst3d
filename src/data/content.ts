export const company = {
  name: "Joy First Interiors",
  tagline: "Interior fit-out & project management, built to last",
  city: "Chennai",
  statesServed: [
    "Tamil Nadu",
    "Kerala",
    "Karnataka",
    "Telangana",
    "Maharashtra",
    "Gujarat",
    "Punjab",
  ],
  certifications: ["ISO 9001:2015", "ISO 14001:2015", "ISO 45001:2018"],
};

export const contact = {
  phones: ["78450 50502", "044 4860 4600"],
  emails: ["arjun@joyfirst.in", "info@joyfirst.in"],
  address: "Mylapore, Chennai, Tamil Nadu",
  whatsappNumber: "917845050502",
  socials: [
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "Threads", href: "#" },
  ],
};

export const navLinks = [
  { label: "Who We Are", href: "/who-we-are" },
  { label: "Team", href: "/team" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "Guidance", href: "/guidance" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const heroSlides = [
  {
    eyebrow: "Interior Fit-Out & Project Management",
    headline: "What are interior details?",
    sub: "The finish, the fixtures, the follow-through — every detail we execute end to end.",
  },
  {
    eyebrow: "Residential & Commercial",
    headline: "An interior design",
    sub: "That performs as well as it looks — engineered for real spaces, real timelines.",
  },
  {
    eyebrow: "ISO 9001 · 14001 · 45001 Certified",
    headline: "Built on process",
    sub: "Seven states served, one accredited standard of execution across every site.",
  },
];

export type Service = {
  number: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Interior Fit Out",
    description:
      "Complete turnkey fit-out for residential and commercial interiors, from concept to handover.",
  },
  {
    number: "02",
    title: "Civil",
    description:
      "Structural and civil works executed to support every stage of the interior build.",
  },
  {
    number: "03",
    title: "HVAC",
    description:
      "Heating, ventilation and air conditioning systems designed and installed for comfort and efficiency.",
  },
  {
    number: "04",
    title: "Electrical",
    description:
      "End-to-end electrical design and installation, built to code and built to last.",
  },
  {
    number: "05",
    title: "FAS",
    description:
      "Fire Alarm System design and installation for compliant, safe interior spaces.",
  },
  {
    number: "06",
    title: "Networking",
    description:
      "Structured cabling and networking infrastructure for modern, connected interiors.",
  },
  {
    number: "07",
    title: "PMC",
    description:
      "Project Management Consultancy overseeing timelines, vendors and quality across the build.",
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

// PLACEHOLDER — confirm real figures with the client before publishing.
export const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 3, suffix: "", label: "ISO Certifications" },
  { value: 7, suffix: "", label: "States Served" },
];

export type Testimonial = {
  quote: string;
  name: string;
  company: string;
};

// PLACEHOLDER quote copy — replace with the client's actual testimonial text.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Joy First delivered our fit-out on schedule with a level of finish we didn't expect at this speed.",
    name: "Facilities Lead",
    company: "Ocean Lifespaces India",
  },
  {
    quote:
      "Professional from the first site visit to final handover. Communication never dropped.",
    name: "Project Director",
    company: "Adithyaram Group",
  },
  {
    quote:
      "They managed civil, electrical and HVAC as one coordinated team — no finger-pointing between vendors.",
    name: "Operations Head",
    company: "Core Plasto Enterprises",
  },
  {
    quote:
      "A dependable interior partner for a multi-location rollout — consistent quality at every site.",
    name: "Infrastructure Manager",
    company: "Siemens Gamesa",
  },
];

export const clients = [
  "Ocean Lifespaces India",
  "Adithyaram Group",
  "Core Plasto Enterprises",
  "Siemens Gamesa",
];

export const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description: "Understand the brief, the site and the budget before anything is drawn.",
  },
  {
    number: "02",
    title: "Design",
    description: "Concept and technical drawings aligned to ISO-accredited process standards.",
  },
  {
    number: "03",
    title: "Execution",
    description: "Civil, electrical, HVAC, FAS and networking coordinated on one site schedule.",
  },
  {
    number: "04",
    title: "Handover",
    description: "Quality checks, documentation and a completed space ready for use.",
  },
];
