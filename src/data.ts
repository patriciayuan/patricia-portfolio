export const profile = {
  name: "Patricia Yuan",
  email: "p3yuan@uwaterloo.ca",
  linkedin: "https://linkedin.com/in/patriciayuan",
  school: "University of Waterloo",
  program: "Honours Applied Mathematics",
  focus: "Scientific Computing and Scientific Machine Learning",
  graduation: "April 2028",
};

export const about = [
  "applied math at Waterloo",
  "scientific computing and ML",
  "I ship production systems",
];

export type Project = {
  title: string;
  period: string;
  description: string;
  stack: string[];
  pattern: "swirl" | "speckle" | "rays" | "streaks" | "foam" | "bands";
};

export const projects: Project[] = [
  {
    title: "Property Management Portal",
    period: "2025",
    description:
      "Auth, roles, database policies, and automated email.",
    stack: ["React", "TypeScript", "Supabase", "Vercel"],
    pattern: "swirl",
  },
  {
    title: "PULSE",
    period: "09/2026",
    description:
      "Persistent context and follow-ups on 40,000 calls a day.",
    stack: ["Python", "agents", "async"],
    pattern: "speckle",
  },
  {
    title: "LLM Evaluation Harness",
    period: "2026",
    description:
      "Judge, simulated calls, and CI. Caught 9 production bugs.",
    stack: ["Python", "CI", "evals"],
    pattern: "rays",
  },
  {
    title: "Hausa Pocket TTS",
    period: "2026",
    description:
      "Fine-tuned Pocket TTS for Hausa and cut character error rate by 60%.",
    stack: ["PyTorch", "speech", "eval"],
    pattern: "streaks",
  },
  {
    title: "Document RAG",
    period: "2026",
    description:
      "Document retrieval and async transcription with structured extraction.",
    stack: ["RAG", "audio", "Python"],
    pattern: "foam",
  },
  {
    title: "Clinic Integrations",
    period: "2026",
    description:
      "FHIR API for clinics, plus a SOAP path for legacy EMR systems.",
    stack: ["Django", "FHIR", "SOAP"],
    pattern: "bands",
  },
];

export type Role = {
  title: string;
  company: string;
  period: string;
  points: string[];
  pattern: Project["pattern"];
};

export const roles: Role[] = [
  {
    title: "Full-Stack Intern",
    company: "Aethex AI",
    period: "09/2026 – 12/2026",
    points: [
      "Call Review load: 25.8s to 5.6s.",
      "Slow-tool wait: 9s to 2.5s.",
      "SDK fixes and a client integration.",
    ],
    pattern: "streaks",
  },
  {
    title: "Backend Developer",
    company: "Cortico",
    period: "01/2026 – 08/2026",
    points: [
      "Owned FHIR for clinic customers.",
      "Unified REST, SOAP, Selenium, and RPA.",
      "Cached and deduplicated repeat calls.",
    ],
    pattern: "bands",
  },
  {
    title: "Automation Engineer",
    company: "WellCare Insurance",
    period: "04/2025 – 08/2025",
    points: [
      "Cut a document workflow by over 90%.",
      "Turned 100 PDFs a day into JSON.",
      "Closed 50+ requests for 100+ users.",
    ],
    pattern: "foam",
  },
  {
    title: "Applied Mathematics",
    company: "University of Waterloo",
    period: "Expected 04/2028",
    points: [
      "Scientific computing and ML.",
      "Neural nets, optimization, math.",
      "Data structures and systems.",
    ],
    pattern: "swirl",
  },
  {
    title: "Languages",
    company: "What I write in",
    period: "current",
    points: [
      "Python, TypeScript, SQL, C, C++.",
      "PyTorch, evals, agents, and RAG.",
      "React, Django, REST, SOAP, FHIR.",
    ],
    pattern: "speckle",
  },
  {
    title: "Systems",
    company: "What I run it on",
    period: "current",
    points: [
      "Linux, AWS, Docker, Postgres.",
      "Benchmarks, Git, and CI.",
      "Selenium when there is no API.",
    ],
    pattern: "rays",
  },
];
