export const profile = {
  name: "Patricia Yuan",
  email: "p3yuan@uwaterloo.ca",
  phone: "(403) 926-0668",
  linkedin: "https://linkedin.com/in/patriciayuan",
  website: "https://patriciayuan.com",
  school: "University of Waterloo",
  program: "Honours Applied Mathematics",
  focus: "Scientific Computing and Scientific Machine Learning",
  graduation: "2028",
};

export const about = {
  heading: "about",
  intro:
    "I study Honours Applied Mathematics at Waterloo, with a focus on scientific computing and scientific machine learning.",
  points: [
    "BMath, 2023–2028",
    "voice AI, clinic systems, and automation",
    "I like making slow tools faster and easier to trust",
  ],
};

export type Pattern = "swirl" | "speckle" | "rays" | "streaks" | "foam" | "bands";

export type CardItem = {
  id: string;
  title: string;
  kicker: string;
  period: string;
  summary: string;
  details: string[];
  tags: string[];
  pattern: Pattern;
};

export const projects: CardItem[] = [
  {
    id: "portal",
    title: "Property Management Portal",
    kicker: "full-stack app",
    period: "project",
    summary: "A rebuilt property portal with auth, roles, and automated email.",
    details: [
      "Rebuilt a Google Apps Script property transaction portal as a full-stack application.",
      "Added authentication, role-based access control, and database security policies.",
      "Automated email notifications for property transactions.",
    ],
    tags: ["React", "TypeScript", "Supabase", "Vercel", "Resend"],
    pattern: "swirl",
  },
  {
    id: "pulse",
    title: "PULSE",
    kicker: "Aethex AI",
    period: "2026",
    summary: "Voice-agent memory and follow-ups on up to 500 calls a day.",
    details: [
      "Owned PULSE end to end, from build to live client use.",
      "Gave voice agents persistent customer context and durable follow-ups.",
      "Supported up to 500 calls a day.",
    ],
    tags: ["Python", "agents", "memory"],
    pattern: "speckle",
  },
  {
    id: "evals",
    title: "LLM Evaluation Harness",
    kicker: "Aethex AI",
    period: "2026",
    summary: "A test harness that caught 9 production agent bugs.",
    details: [
      "Built simulated calls, LLM-as-judge scoring, mutation testing, and CI.",
      "Caught 9 bugs in production LLM agents before customers did.",
      "Colleagues adopted the harness, and it became part of the product.",
    ],
    tags: ["Python", "CI", "evals"],
    pattern: "rays",
  },
  {
    id: "hausa",
    title: "Hausa Pocket TTS",
    kicker: "Aethex AI",
    period: "2026",
    summary: "Hausa speech fine-tuning that cut character error rate by 60%.",
    details: [
      "Fine-tuned Kyutai Pocket TTS for Hausa.",
      "Cut speech model character error rate by 60%.",
      "Built a 10-script pipeline that processed 89.2 hours of audio.",
    ],
    tags: ["PyTorch", "TTS", "eval"],
    pattern: "streaks",
  },
  {
    id: "rag",
    title: "Document RAG",
    kicker: "Aethex AI",
    period: "2026",
    summary: "Retrieval and transcription pipelines for multi-format audio.",
    details: [
      "Built retrieval-augmented generation and asynchronous audio transcription pipelines.",
      "Used token-aware chunking and structured extraction.",
      "Supported multi-format audio.",
    ],
    tags: ["RAG", "audio", "Python"],
    pattern: "foam",
  },
  {
    id: "clinic",
    title: "Clinic Integrations",
    kicker: "Cortico",
    period: "2026",
    summary: "FHIR and SOAP paths that clinics rely on.",
    details: [
      "Led architecture and lifecycle work on a FHIR API used by clinic customers.",
      "Built a SOAP integration so legacy EMR systems could stay in the loop.",
      "Simplified REST, SOAP, Selenium, and RPA paths into shared data models.",
    ],
    tags: ["Django", "FHIR", "SOAP"],
    pattern: "bands",
  },
];

export const roles: CardItem[] = [
  {
    id: "aethex",
    title: "Full-Stack Intern",
    kicker: "Aethex AI · London, UK",
    period: "Sep 2026 – Dec 2026",
    summary: "Voice AI performance, evals, and speech systems.",
    details: [
      "Made Call Review 4.6x faster, from 25.8s to 5.6s, and first rows from 3.1s to 0.54s.",
      "Caught 9 production agent bugs with a test harness colleagues later extended.",
      "Owned PULSE for persistent customer context on up to 500 calls a day.",
      "Cut Hausa character error rate by 60% with Kyutai Pocket TTS.",
      "Cut slow-tool dead air from 9s to 2.5s with background agents.",
    ],
    tags: ["Python", "React", "evals", "TTS"],
    pattern: "streaks",
  },
  {
    id: "cortico",
    title: "Backend Developer",
    kicker: "Cortico Health · Vancouver",
    period: "Jan 2026 – Aug 2026",
    summary: "EMR integrations for clinic customers.",
    details: [
      "Cut customer support escalations by 40% through FHIR API architecture work.",
      "Built a SOAP integration for legacy EMR systems.",
      "Unified 10+ REST, SOAP, Selenium, and RPA paths into standard workflows.",
      "Sped up Selenium and RPA pipelines with caching and deduplication.",
    ],
    tags: ["Python", "Django", "FHIR", "SOAP"],
    pattern: "bands",
  },
  {
    id: "wellcare",
    title: "Automation Engineer",
    kicker: "WellCare Insurance · Markham",
    period: "Apr 2025 – Aug 2025",
    summary: "Document workflows for a 100+ person team.",
    details: [
      "Cut document-heavy workflow time by over 90% with Python, JavaScript, and Selenium.",
      "Turned up to 100 PDFs a day into validated JSON with Azure, pdfplumber, and Pandas.",
      "Closed 50+ requests and bugs for tools used by 100+ people.",
    ],
    tags: ["Python", "Selenium", "Azure", "Pandas"],
    pattern: "foam",
  },
  {
    id: "waterloo",
    title: "Applied Mathematics",
    kicker: "University of Waterloo",
    period: "2023 – 2028",
    summary: "Honours Applied Mathematics, scientific computing and ML.",
    details: [
      "Bachelor of Mathematics, Honours Applied Mathematics.",
      "Focus: Scientific Computing and Scientific Machine Learning.",
      "Coursework includes neural networks, scientific ML, optimization, computational linear algebra, data structures, and computer systems.",
    ],
    tags: ["scientific computing", "ML", "optimization"],
    pattern: "swirl",
  },
];

export const skills: CardItem[] = [
  {
    id: "languages",
    title: "Languages",
    kicker: "what I write in",
    period: "current",
    summary: "Python, TypeScript, C/C++, and the rest of the toolkit.",
    details: [
      "Python, C/C++, TypeScript, JavaScript, Java, SQL, R, and PHP.",
    ],
    tags: ["Python", "TypeScript", "C/C++", "SQL"],
    pattern: "speckle",
  },
  {
    id: "ml",
    title: "ML and evals",
    kicker: "models and measurement",
    period: "current",
    summary: "Training, speech, retrieval, and LLM evaluation.",
    details: [
      "PyTorch, TTS fine-tuning, Pandas, benchmarking, and LLM evaluation.",
      "Agentic workflows and retrieval-augmented generation.",
    ],
    tags: ["PyTorch", "TTS", "RAG", "evals"],
    pattern: "rays",
  },
  {
    id: "backend",
    title: "Backend and web",
    kicker: "services and APIs",
    period: "current",
    summary: "APIs, clinic integrations, and product UI.",
    details: [
      "FastAPI, Django, asyncio, Node.js, React, REST, SOAP, FHIR, and Selenium.",
    ],
    tags: ["FastAPI", "Django", "React", "FHIR"],
    pattern: "bands",
  },
  {
    id: "systems",
    title: "Systems",
    kicker: "where it runs",
    period: "current",
    summary: "Linux, cloud, data stores, and everyday tooling.",
    details: [
      "Linux, Docker, Redis, PostgreSQL, MySQL, AWS, and Azure.",
      "Git, Bash, CI, Claude Code, and Cursor.",
    ],
    tags: ["Linux", "Docker", "AWS", "CI"],
    pattern: "streaks",
  },
];
