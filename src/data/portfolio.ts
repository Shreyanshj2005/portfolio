// Portfolio content based on the CV, supplied photos and public GitHub projects.
export const profile = {
  name: "Shreyansh Jaiswal",
  role: "AI/ML & full-stack development",
  location: "Noida, India",
  email: "jaiswalshreyansh259@gmail.com",
  github: "https://github.com/Shreyanshj2005",
  linkedin: "https://www.linkedin.com/in/shreyansh-jaiswal-30a17a315",
  resume: "/resume.pdf?v=20261224-2",
  resumeFileName: "Shreyansh-Jaiswal-Resume.pdf",
  cgpa: "7.42",
  summary:
    "I’m a computer science student building tools for everyday work. My projects include a Hindi voice interface for job seekers and a search tool that shows the evidence behind each answer.",
  about: [
    "I'm a third-year B.Tech student on the AI-ML track at APJ Abdul Kalam Technical University, Lucknow. I like turning ideas into working software: a CRM that routes counselling leads, a Wi-Fi sensing prototype, an intent-based payment concept.",
    "I'm comfortable with Python, NumPy, Pandas and scikit-learn, and I work with Supabase, Git and cloud tools on the web side. I'm looking for an AI/ML or software engineering internship where I can apply these skills on real problems.",
  ],
  targetRoles: [
    "AI/ML Intern",
    "Machine Learning Intern",
    "Python Developer Intern",
    "Software Engineering Intern",
  ],
  focusAreas: [
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Computer Vision",
    "Generative AI",
    "LLMs",
    "Agentic AI",
    "MLOps",
  ],
  strengths: [
    "Practical project mindset",
    "Problem solving",
    "Continuous learning",
    "Adaptability",
    "Team collaboration",
    "Technical curiosity",
  ],
  images: {
    hero: "/images/profile-working.jpg",
    about: "/images/profile-portrait.jpg",
  },
} as const;

export const education = [
  {
    title: "B.Tech, Computer Science (AI-ML track)",
    place: "APJ Abdul Kalam Technical University, Lucknow",
    detail: `3rd year · CGPA ${profile.cgpa}`,
  },
  { title: "Class 12 (PCM)", place: "Senior secondary", detail: "86%" },
  { title: "Class 10", place: "Secondary", detail: "78%" },
] as const;

export const skillGroups = [
  { label: "Languages", items: ["Python", "C", "JavaScript (basic)"] },
  {
    label: "AI / ML",
    items: [
      "Machine learning fundamentals",
      "Regression",
      "Classification",
      "KNN",
      "SVM",
      "Model evaluation",
      "Train/test split",
      "Feature scaling",
    ],
  },
  { label: "Python stack", items: ["NumPy", "Pandas", "Matplotlib", "scikit-learn"] },
  {
    label: "Web & backend",
    items: ["HTML", "CSS", "Responsive UI", "Supabase", "Basic API/backend concepts"],
  },
  {
    label: "Tools & cloud",
    items: ["Git", "GitHub", "VS Code", "Hostinger", "Google Cloud tools"],
  },
  {
    label: "Core",
    items: ["Data structures", "Problem solving", "OOP", "Debugging", "Data handling"],
  },
] as const;

export const experience = [
  {
    title: "Campus Ambassador",
    detail:
      "Held two campus ambassador roles, working on student engagement, communication and outreach activities.",
  },
] as const;

export const achievements = [
  "Google Cloud Arcade 2025: Trooper tier, with hands-on exposure to GKE, BigQuery, Looker Studio, Vertex AI/API integration, Cloud Run/Functions, Cloud SQL and Cloud Storage.",
  "Completed two Microsoft certification programs.",
  "ISRO (IIRS Dehradun) online course certificate: AI/ML for Geodata Analysis.",
  "Campus Ambassador in two roles.",
] as const;

export interface ProjectLink {
  label: string;
  href: string;
}

export type Category = "AI & ML" | "Full-stack" | "IoT";
export interface Project {
  category: Category;
  slug: string;
  title: string;
  kind: string;
  tagline: string;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
  links: readonly ProjectLink[];
}

function source(repo: string) {
  return { label: "GitHub repository", href: `${profile.github}/${repo}` };
}

export const projects: readonly Project[] = [
  {
    slug: "saksham-ai",
    title: "SAKSHAM AI",
    category: "AI & ML",
    kind: "Hackathon prototype",
    tagline: "Job seekers can describe their skills in Hindi and turn a spoken profile into a CV.",
    summary:
      "Filling out a long form can be a barrier to applying for work. For the Graftcode hackathon, I built a voice-first application flow with text input and gesture controls.",
    highlights: [
      "Asked workers to confirm details before using them in a downloadable PDF résumé.",
      "Mapped hand landmarks to cursor movement, pinch clicks and an open-palm pause.",
      "Broke job matches down by skills, location and pay so workers can see why a role fits.",
    ],
    stack: ["MediaPipe", "Python", "Graftcode", "Web Speech API"],
    links: [source("SAKSHAM-AI")],
  },
  {
    slug: "companybrain",
    title: "CompanyBrain",
    category: "AI & ML",
    kind: "Knowledge search prototype",
    tagline:
      "Search company notes and trace an answer back to the people, projects and sources behind it.",
    summary:
      "I wanted readers to be able to check an answer against the original material. CompanyBrain connects a FastAPI search service to a knowledge graph and returns evidence alongside responses.",
    highlights: [
      "Separated document ingestion, graph building and search into individual endpoints.",
      "Exposed entities and relationships so readers can explore connections across sources.",
      "Handled empty retrieval results with an explicit insufficient-evidence response.",
    ],
    stack: ["Python", "FastAPI", "Cognee", "Knowledge graphs"],
    links: [source("CompanyBrain")],
  },
  {
    slug: "digital-udhaar-khata",
    title: "Digital Udhaar Khata",
    category: "Full-stack",
    kind: "Business application",
    tagline:
      "Shopkeepers can track credit sales, partial payments and upcoming dues in one ledger.",
    summary:
      "A single customer may have several bills and pay in instalments. I built a customer ledger that brings those entries together and helps the shopkeeper plan follow-ups.",
    highlights: [
      "Connected bills and payment records to individual customer accounts.",
      "Added a reminder queue with business-specific WhatsApp settings.",
      "Kept transaction history available when settled customers are archived and restored.",
    ],
    stack: ["TypeScript", "Supabase", "Node.js", "WhatsApp"],
    links: [source("khata")],
  },
  {
    slug: "indian-institute",
    title: "Indian Institute",
    category: "Full-stack",
    kind: "Education platform",
    tagline:
      "A course catalogue and enquiry flow for students, with an admissions workspace for staff.",
    summary:
      "I built a public site for a computer training institute in Sultanpur alongside a workspace for managing student records, enrolment and attendance.",
    highlights: [
      "Organised course information and connected student enquiries to the institute’s workflow.",
      "Linked attendance to course admissions so each enrolment has its own record.",
      "Distinguished late and excused attendance from absences.",
    ],
    stack: ["React", "TanStack Start", "TypeScript", "Supabase"],
    links: [source("indian-institute")],
  },
  {
    slug: "trustway-career-guidance-crm",
    category: "Full-stack",
    title: "Trustway Career Guidance CRM",
    kind: "Full-stack web app",
    tagline: "Managing and distributing counselling leads with role-based access.",
    summary:
      "A full-stack CRM workflow for a career guidance business. Leads are uploaded or entered by hand, tracked through statuses, and distributed to counsellors who each see only what their role allows.",
    highlights: [
      "Full-stack CRM workflow for managing and distributing counselling leads with role-based counsellor access.",
      "Lead upload and manual entry, status tracking, customer data handling and Supabase database integration.",
      "Deployment and production-oriented fixes covering routing, branding, data visibility and large lead-list usability.",
    ],
    stack: ["Supabase", "Role-based access", "Web app"],
    links: [],
  },
  {
    slug: "wifi-sentinel",
    category: "IoT",
    title: "Wi-Fi Sentinel",
    kind: "Sensing prototype",
    tagline: "Wi-Fi CSI/RSSI sensing for security and environment monitoring.",
    summary:
      "A web prototype built around Wi-Fi CSI/RSSI-based sensing concepts, aimed at monitoring environmental or device-related changes, with an ESP32 sensing-node architecture explored for real deployment.",
    highlights: [
      "Developed a web prototype around Wi-Fi CSI/RSSI-based sensing for monitoring environmental or device-related changes.",
      "Explored an ESP32 CSI/RSSI sensing node architecture and router-based data collection for practical deployment.",
    ],
    stack: ["ESP32", "Wi-Fi CSI/RSSI", "Web prototype"],
    links: [
      { label: "Live prototype", href: "https://wi-fi-sentinel-main.vercel.app" },
      { label: "GitHub repository", href: "https://github.com/Shreyanshj2005/wifi---sense-" },
    ],
  },
  {
    slug: "paytm-intentpay-ai",
    category: "AI & ML",
    title: "Paytm IntentPay AI",
    kind: "Hackathon concept",
    tagline: "Pay by saying what you want to do, not by tapping through screens.",
    summary:
      "A hackathon concept for an AI-assisted UPI payment experience driven by natural-language payment intent instead of multi-step navigation.",
    highlights: [
      "Designed an AI-assisted UPI payment experience based on natural-language payment intent rather than multi-step navigation.",
      "Focused on intent understanding, payment-action generation and a simple flow for common P2P use cases such as bill splitting and transfers.",
    ],
    stack: ["Intent understanding", "UPI payments", "UX flow design"],
    links: [],
  },
  {
    slug: "leadpilot",
    category: "AI & ML",
    title: "LeadPilot",
    kind: "AI workflow design",
    tagline: "An AI-agent workflow for marketing campaigns and company discovery.",
    summary:
      "A designed AI-agent workflow that turns a requirement into a list of qualified companies and personalised outreach emails.",
    highlights: [
      "Designed an agent workflow for requirement parsing, search planning, parallel company discovery, pagination, normalisation and deduplication.",
      "Planned ICP filtering, enrichment levels, email verification, technology/signal collection and personalised AI email generation using RAG/embeddings concepts.",
    ],
    stack: ["AI agents", "RAG / embeddings", "Data enrichment"],
    links: [],
  },
  {
    slug: "machine-learning-projects",
    category: "AI & ML",
    title: "Machine Learning Projects",
    kind: "Data science",
    tagline: "Supervised ML workflows on real-world style datasets.",
    summary:
      "Hands-on supervised machine learning work in Python across insurance, student performance, housing and Titanic datasets.",
    highlights: [
      "Built and practised supervised ML workflows with Python, Pandas, NumPy and scikit-learn.",
      "Worked with preprocessing, one-hot encoding, feature mapping, train/test split, scaling, model training, GridSearchCV and evaluation metrics.",
    ],
    stack: ["Python", "Pandas", "NumPy", "scikit-learn", "GridSearchCV"],
    links: [],
  },
] as const;

export interface Certification {
  title: string;
  issuer: string;
  detail: string;
  image?: string;
  imageAlt?: string;
  verifyUrl?: string;
}

export const certifications: readonly Certification[] = [
  {
    title: "AI/ML for Geodata Analysis",
    issuer: "ISRO · Indian Institute of Remote Sensing, Dehradun",
    detail:
      "Certificate of participation in an online course held 19–23 August 2024 (7 hours 30 minutes).",
    image: "/images/isro-ai-certificate.jpg",
    imageAlt:
      "ISRO IIRS certificate of participation for the AI/ML for Geodata Analysis online course",
    verifyUrl: "https://isrolms.iirs.gov.in/mod/customcert/verify_certificate.php",
  },
  {
    title: "Microsoft certification programs",
    issuer: "Microsoft",
    detail: "Completed two certification programs.",
  },
  {
    title: "Google Cloud Arcade 2025",
    issuer: "Google Cloud",
    detail:
      "Trooper tier, with hands-on exposure to GKE, BigQuery, Looker Studio, Vertex AI/API integration, Cloud Run/Functions, Cloud SQL and Cloud Storage.",
  },
] as const;

export interface EventItem {
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const events: readonly EventItem[] = [
  {
    title: "Cloud Native Noida",
    caption: "Handing over a memento at the volunteers and speakers thank-you session.",
    image: "/images/event-recognition.jpg",
    alt: "Two people exchanging a small gift in front of a Cloud Native Noida thank-you slide",
  },
  {
    title: "Cloud Native Noida",
    caption: "A moment from the volunteers and speakers thank-you session.",
    image: "/images/event-thank-you.jpg",
    alt: "Two people greeting each other in front of a Cloud Native Noida thank-you slide",
  },
  {
    title: "Community meet-up",
    caption: "Receiving a gift on stage at a community event.",
    image: "/images/event-campus.jpg",
    alt: "Three people on stage holding a gift while another attendee films on a phone",
  },
  {
    title: "kipi.ai welcome kit",
    caption: "A notebook, pen, keychain and bottle from kipi.ai.",
    image: "/images/event-gift.jpg",
    alt: "A boxed set with a notebook, keychain, pen and bottle branded kipi.ai",
  },
] as const;

export const navItems = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "events", label: "Events" },
  { id: "contact", label: "Contact" },
] as const;

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
