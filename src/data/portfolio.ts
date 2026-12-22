export interface TechnicalDetail {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  tmNumber: string;
  category: string;
  title: string;
  description: string;
  bullets: string[];
  tags: string[];
  technicalDetails: TechnicalDetail[];
  githubUrl?: string;
  demoUrl?: string;
  awardBadge?: string;
  imageUrl?: string;
}

export interface FocusArea {
  title: string;
  subtitle: string;
}

export interface LeadershipRole {
  organization: string;
  role: string;
  slug: string;
  period: string;
  website: string;
  logoUrl: string;
  description: string;
  bullets: string[];
  tags: string[];
}

export const profile = {
  name: "Aadrit",
  role: "AI/ML & Systems Developer",
  university: "SRM University AP",
  degree: "B.Tech in Computer Science & Engineering",
  period: "2025–2029",
  pokedexEntry:
    "Computer Science undergraduate at SRM University AP building lightweight machine learning systems in Python and systems software in C.",
  contact: {
    email: "aadrit.yks@gmail.com",
    github: "https://github.com/Aadrit555",
    linkedin: "https://www.linkedin.com/in/skaoldi-ntlap",
  },
};

export const focusAreas: FocusArea[] = [
  {
    title: "Systems",
    subtitle: "C · Embedded · Low-level",
  },
  {
    title: "Machine Learning",
    subtitle: "Python · NLP · Attention Policies",
  },
  {
    title: "Security & Integrity",
    subtitle: "ECDSA · Perceptual Hash · Provenance",
  },
  {
    title: "Open Source",
    subtitle: "FOSS SRMAP · Next Tech Lab",
  },
];

export const projects: Project[] = [
  {
    id: "slm",
    tmNumber: "01",
    category: "Machine Learning",
    title: "DidSomethinSLM",
    description:
      "A small language model built from scratch in PyTorch. It uses reinforcement learning (REINFORCE) and self-attention to learn intent decision-making, running locally on CPU without pretrained weights.",
    bullets: [
      "Built custom character-level tokenization and self-attention in PyTorch.",
      "Trained with policy gradients based on reward feedback.",
      "Runs completely locally on standard CPU hardware without external weights.",
    ],
    tags: ["Python", "PyTorch", "Reinforcement Learning", "NLP"],
    technicalDetails: [
      { value: "CPU Local", label: "Inference Engine" },
      { value: "REINFORCE", label: "Policy Gradient" },
      { value: "PyTorch", label: "Custom Architecture" },
    ],
    githubUrl: "https://github.com/Aadrit555/DidSomethinSLM",
  },
  {
    id: "hemlock",
    tmNumber: "02",
    category: "C & Image Security",
    title: "Hemlock",
    awardBadge: "FOSS United Hackathon 2025",
    description:
      "A security tool written in C to detect whether an image has been altered. It combines digital signatures (ECDSA) and perceptual image hashing to verify origin and catch tampering.",
    bullets: [
      "Wrote core image processing and verification logic in C.",
      "Uses perceptual hashing (pHash) and ECDSA signatures to verify file integrity.",
      "Built and presented at FOSS United JUST A HACKATHON 2025.",
    ],
    tags: ["C", "Security", "ECDSA", "Image Hashing", "FOSS United"],
    technicalDetails: [
      { value: "2025", label: "FOSS United Hackathon" },
      { value: "C Language", label: "Core Engine" },
      { value: "pHash + ECDSA", label: "Tamper Detection" },
    ],
    imageUrl: "/images/just-a-hack.png",
    githubUrl: "https://github.com/Aadrit555/Hemlock",
  },
  {
    id: "primordial-void",
    tmNumber: "03",
    category: "Agent Compliance",
    title: "primordial-void",
    description:
      "An adversarial specification-compliance auditor for AI agents. Finds shortcuts that complete the task by breaking a declared rule, verifies them independently over the full trace, and renders 3D overlays inside Paper 26.3 Minecraft.",
    bullets: [
      "Independent objective and constraint oracles verify task success + rule violation.",
      "Includes replay runner, delta-debugging trace minimiser, SARIF export, and SVG/Paper 26.3 overlays.",
      "Open-source under the MIT License with 50 passing automated tests.",
    ],
    tags: ["Python", "Minecraft Paper 26.3", "Agent Safety", "Compliance Auditing"],
    technicalDetails: [
      { value: "50 / 50", label: "Automated Tests" },
      { value: "Paper 26.3", label: "3D In-World Overlay" },
      { value: "Python", label: "Core Auditor" },
    ],
    githubUrl: "https://github.com/Aadrit555/primordial-void",
    demoUrl: "https://void.aadrit.space",
  },
  {
    id: "superrag",
    tmNumber: "04",
    category: "Search & Retrieval",
    title: "SuperRAG",
    description:
      "A search pipeline that helps LLMs answer questions accurately using your documents. It combines vector similarity search, knowledge graphs, and reranking.",
    bullets: [
      "Built with FastAPI and Python to process PDFs and markdown documents.",
      "Connects vector search with entity linking and reranking for better answers.",
      "Modular architecture for easy integration.",
    ],
    tags: ["Python", "FastAPI", "Vector Search", "RAG"],
    technicalDetails: [
      { value: "FastAPI", label: "Async API" },
      { value: "Vector + Graph", label: "Hybrid Retrieval" },
      { value: "Reranking", label: "Relevance Scoring" },
    ],
    githubUrl: "https://github.com/Aadrit555/SuperRAG",
  },
  {
    id: "aadrit-tech",
    tmNumber: "05",
    category: "Web Development",
    title: "aadrit.space",
    description:
      "Personal developer portfolio built with Next.js and Tailwind CSS, featuring an interactive command palette, terminal console, and live GitHub activity.",
    bullets: [
      "Built using Next.js 14 App Router and TypeScript.",
      "Fast, responsive interface with keyboard shortcuts and clean typography.",
      "Open-source and hosted at aadrit.space.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    technicalDetails: [
      { value: "Next.js 14", label: "App Router" },
      { value: "TypeScript", label: "Type Safety" },
      { value: "Tailwind CSS", label: "Modern Styling" },
    ],
    githubUrl: "https://github.com/Aadrit555/aadrit-tech",
    demoUrl: "https://aadrit.space",
  },
  {
    id: "tune-em",
    tmNumber: "06",
    category: "LLM Runtime",
    title: "tune-em",
    description:
      "A typed, uncertainty-aware decision runtime extracting decisions directly from LLM probabilities.",
    bullets: [
      "Extracts structured decisions directly from model probability distributions.",
      "Uncertainty-aware runtime interface hosted at tune.aadrit.space.",
    ],
    tags: ["LLM", "Probabilities", "Runtime", "AI Systems"],
    technicalDetails: [
      { value: "tune.aadrit.space", label: "Live Site" },
      { value: "Typed Runtime", label: "Decision Engine" },
      { value: "Uncertainty", label: "Probability-Aware" },
    ],
    githubUrl: "https://github.com/Aadrit555/tune-em",
    demoUrl: "https://tune.aadrit.space",
  },
  {
    id: "forkdpo",
    tmNumber: "07",
    category: "Agent Training",
    title: "forkdpo",
    description:
      "Finds the first failed decision in tool-calling agent runs, tests alternatives in cloned state, and trains LoRA DPO adapters. Rust core, Python trainer.",
    bullets: [
      "Locates the first failed decision point in tool-calling agent trajectories.",
      "Forks cloned state to test alternatives and trains LoRA DPO adapters.",
    ],
    tags: ["Rust", "Python", "LoRA DPO", "Agents"],
    technicalDetails: [
      { value: "Rust + Python", label: "Core / Trainer" },
      { value: "LoRA DPO", label: "Adapter Training" },
      { value: "forkdpo.aadrit.space", label: "Live Site" },
    ],
    githubUrl: "https://github.com/Aadrit555/forkdpo",
    demoUrl: "https://forkdpo.aadrit.space",
  },
  {
    id: "contextproof",
    tmNumber: "08",
    category: "Verification",
    title: "ContextProof (Pascal)",
    description:
      "ContextProof deployed under pascal.aadrit.space on Cloudflare Workers.",
    bullets: [
      "Hosted at pascal.aadrit.space (Worker: pascal-contextproof).",
      "Source available at github.com/Aadrit555/ContextProof.",
    ],
    tags: ["Cloudflare Workers", "Verification", "Pascal"],
    technicalDetails: [
      { value: "pascal.aadrit.space", label: "Live Site" },
      { value: "Worker", label: "pascal-contextproof" },
      { value: "Open Source", label: "GitHub" },
    ],
    githubUrl: "https://github.com/Aadrit555/ContextProof",
    demoUrl: "https://pascal.aadrit.space",
  },
];

export const leadershipRoles: LeadershipRole[] = [
  {
    organization: "Next Tech Lab AP",
    role: "Member at NTL AP",
    slug: "ntlap",
    period: "Nov 2025 - Present",
    website: "https://www.ntlap.in",
    logoUrl: "/images/ntl.png",
    description:
      "Student-led technology lab at SRM University AP working on practical machine learning and systems engineering.",
    bullets: [
      "Trained and evaluated machine learning models in Python for lab projects.",
      "Wrote data preparation scripts to clean and format datasets.",
      "Collaborated with lab peers on code reviews and experiments.",
    ],
    tags: ["MEMBER", "NTL AP", "MACHINE LEARNING", "PYTHON"],
  },
  {
    organization: "FOSS SRMAP",
    role: "Co-Lead at FOSS SRMAP",
    slug: "foss",
    period: "2026 - Present",
    website: "https://fossunited.org",
    logoUrl: "/images/foss.png",
    description:
      "Student open-source chapter at SRM University AP affiliated with the FOSS United Foundation.",
    bullets: [
      "Co-leading campus workshops, open-source meetups, and developer sprints.",
      "Mentoring peers on Git, GitHub, and contributing to open-source software.",
      "Organizing local hackathons and student tech events.",
    ],
    tags: ["CO-LEAD", "FOSS SRMAP", "OPEN SOURCE", "COMMUNITY"],
  },
];

export const securityControls: string[] = [
  "Server-side input validation (Zod schema enforcement)",
  "Signed admin session tokens (HMAC-SHA256)",
  "Security response headers (CSP, HSTS, X-Frame-Options, nosniff)",
  "Application-level rate limiting on contact and authentication endpoints",
];

