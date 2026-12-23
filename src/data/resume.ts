/**
 * Single source of truth for all site content.
 * Every fact here is taken verbatim from the resume (Ilyes_Jamoussi_Resume.pdf)
 * or from the READMEs/descriptions of the referenced repositories — nothing invented.
 */

export interface SiteMeta {
  readonly name: string;
  readonly url: string;
  readonly title: string;
  readonly description: string;
}

export interface ContactLink {
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
}

export interface EntryImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly caption: string;
}

export interface ExperienceEntry {
  readonly org: string;
  readonly role: string;
  readonly period: string;
  readonly bullets: readonly string[];
  readonly image?: EntryImage;
}

export interface ProjectVideo {
  readonly src: string;
  readonly poster: string;
  readonly width: number;
  readonly height: number;
  readonly label: string;
}

export interface Project {
  readonly name: string;
  readonly tagline: string;
  readonly bullets: readonly string[];
  readonly stack: readonly string[];
  readonly repo: string;
  readonly demo?: string;
  readonly video?: ProjectVideo;
  readonly diagram?: "minigpt-pipeline";
  readonly image?: EntryImage;
}

export interface EducationEntry {
  readonly school: string;
  readonly degree: string;
  readonly period: string;
  readonly detail?: string;
}

export interface Certification {
  readonly name: string;
  readonly date: string;
  readonly verifyUrl: string;
}

export interface SkillGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export const site: SiteMeta = {
  name: "Ilyes Jamoussi",
  url: "https://ilyes-jamoussi.github.io",
  title: "Ilyes Jamoussi — Software Engineering, Polytechnique Montréal",
  description:
    "Software engineering student at Polytechnique Montréal, AI & data science concentration. " +
    "Machine learning projects, research and software engineering experience.",
};

export const email = "jamoussi.mail@gmail.com";
export const github = "https://github.com/Ilyes-Jamoussi";
export const linkedin = "https://www.linkedin.com/in/ilyes-jamoussi";
export const sourceRepo =
  "https://github.com/Ilyes-Jamoussi/Ilyes-Jamoussi.github.io";

export const hero = {
  kicker: "Software Engineering · Polytechnique Montréal",
} as const;

export const experience: readonly ExperienceEntry[] = [
  {
    org: "Calcul Québec",
    role: "Quantum Algorithms Researcher, Summer Program",
    period: "Jun — Sep 2026",
    bullets: [
      "Sole-authored a paper submitted to Quantum (arXiv:2608.11890) proving a limit on the optimization of peaked quantum circuits.",
      "Ran 18,000+ optimizations under a preregistered protocol; released code and data reproducing 311 reported numbers.",
    ],
  },
  {
    org: "Amazon Web Services",
    role: "Cloud Consultant Intern, Professional Services (ProServe)",
    period: "May — Aug 2025",
    bullets: [
      "Delivered a field-service app end-to-end in 4 months as sole engineer, from customer requirements (PR/FAQ) to final live demo.",
      "Built an offline-first iOS & Android app on a serverless AWS backend, turning end-of-day paper reports into instant submissions.",
      "Integrated an AI assistant (Claude 3.5 Sonnet on Amazon Bedrock) that drafts structured service reports from technicians' raw notes.",
    ],
    image: {
      src: "/media/aws-architecture.png",
      width: 750,
      height: 780,
      alt: "AWS architecture diagram: a cross-platform mobile app using Amplify DataStore with local SQLite storage syncs over a GraphQL API to AWS AppSync, with Cognito for authentication, S3 and DynamoDB for storage, and Lambda functions calling Amazon Bedrock and Amazon Location Service.",
      caption: "Architecture of the serverless backend",
    },
  },
  {
    org: "Polytechnique Montréal",
    role: "Team Lead, Peer Tutoring",
    period: "May 2025 — Sep 2026",
    bullets: [
      "Authored the program's first official Tutor Guide, adopted for all tutors starting Fall 2026, codifying academic-integrity standards.",
      "Led recruitment for a team of about 20 tutors, interviewing candidates and defining the criteria used to evaluate teaching ability.",
    ],
  },
  {
    org: "Polytechnique Montréal",
    role: "Peer Tutor",
    period: "Oct 2024 — Apr 2025",
    bullets: [
      "Tutored Linear Algebra, Probability & Statistics, Discrete Mathematics, Data Structures & Algorithms and Design Patterns.",
    ],
  },
  {
    org: "Polytechnique Montréal",
    role: "Teaching Assistant, Data Structures & Algorithms",
    period: "Jan — Apr 2025",
    bullets: [
      "Taught weekly sessions on algorithm design and analysis to about 80 students across both lab sections.",
    ],
  },
] as const;

export const extracurriculars: readonly ExperienceEntry[] = [
  {
    org: "Accenture — AI Strategy Mandate",
    role: "Consultant, CCGP (AOTC Program)",
    period: "Jan — Apr 2025",
    bullets: [
      "Designed a RAG-powered chatbot for a 10,000+ document portal, projected to cut navigation time by 75% for 1,000+ users.",
      "Recommended an AI workflow automation roadmap, projected to save 2+ hours daily per employee on repetitive tasks.",
    ],
  },
  {
    org: "PolyAI — Polytechnique's AI Society",
    role: "Event Manager",
    period: "Jan — Dec 2024",
    bullets: [
      "Organized AI hackathons, learnathons and expert panels, engaging 200+ students per event.",
      "Secured partnerships with 8 tech sponsors, generating $15,000+ in funding within 6 months.",
    ],
  },
] as const;

export const projects: readonly Project[] = [
  {
    name: "RL Environments with Known Optimal Q-Values",
    tagline: "Reinforcement learning benchmarks with a known optimal solution.",
    bullets: [
      "Gymnasium environments built by inverting the Bellman optimality equation, so an agent's errors are measured exactly.",
      "Finding: Double DQN removes the overestimation of DQN without measurably lowering its regret.",
    ],
    stack: ["Python", "PyTorch", "Gymnasium"],
    repo: "https://github.com/Ilyes-Jamoussi/rl-environments-known-optimal-q-values",
  },
  {
    name: "Predicting CRISPR Knockdown Effects",
    tagline: "Predicting how genes respond to a knockdown, across cell lines.",
    bullets: [
      "Stacked ensemble of neural networks and gradient-boosted trees.",
      "50% above the baseline (0.44 to 0.66 Pearson correlation) under leakage-free cross-validation.",
    ],
    stack: ["Python", "PyTorch", "LightGBM"],
    repo: "https://github.com/Ilyes-Jamoussi/predicting-crispr-knockdown-effects",
  },
  {
    name: "Peaked Circuits",
    tagline: "A quantum-advantage paper, reproduced.",
    bullets: [
      "PennyLane reproduction of the peaked-circuit construction of Aaronson & Zhang (arXiv:2404.14493).",
      "Reaches a peak weight of 0.2024 at 12 qubits, against the paper's reported 0.2.",
    ],
    stack: ["Python", "PennyLane", "NumPy"],
    repo: "https://github.com/Ilyes-Jamoussi/peaked-circuits-pennylane",
    image: {
      src: "/media/peaked-circuits-distribution.png",
      width: 900,
      height: 600,
      alt: "Sorted output distributions of the random circuit alone and with optimized peaking layers",
      caption: "Output distribution before and after peaking",
    },
  },
  {
    name: "MiniGPT",
    tagline: "A GPT language model built from scratch.",
    bullets: [
      "Implemented and trained in PyTorch, including attention layers and a BPE tokenizer.",
      "Served as a streaming API with a live demo.",
    ],
    stack: ["Python", "PyTorch", "FastAPI", "Docker"],
    repo: "https://github.com/Ilyes-Jamoussi/minigpt-llm",
    demo: "https://minigpt-llm.streamlit.app",
    diagram: "minigpt-pipeline",
  },
  {
    name: "Poly Arena",
    tagline: "Real-time cross-platform multiplayer game.",
    bullets: [
      "One authoritative game server (NestJS, Socket.IO) driving web, mobile and desktop clients in real time.",
      "Team of 6: top contributor with 283 of 545 commits, and 980+ unit tests passing in CI.",
    ],
    stack: ["TypeScript", "NestJS", "Angular", "Flutter"],
    repo: "https://github.com/Ilyes-Jamoussi/cross-platform-multiplayer-game",
    demo: "https://ilyes-jamoussi.github.io/cross-platform-multiplayer-game/",
  },
  {
    name: "AVR Robot",
    tagline: "Autonomous line-following robot in bare-metal C++.",
    bullets: [
      "Locates itself on the course and stops 10 cm from target posts.",
      "Register-level motor control, infrared sensing and UART on an AVR ATmega324PA, with no Arduino library.",
    ],
    stack: ["C++", "AVR"],
    repo: "https://github.com/Ilyes-Jamoussi/AVR-Microcontroller-Robot",
    video: {
      src: "/media/avr-robot.mp4",
      poster: "/media/avr-robot-poster.jpg",
      width: 576,
      height: 720,
      label:
        "Demo loop: the robot follows the black line course and navigates an intersection",
    },
  },
] as const;

export const education: readonly EducationEntry[] = [
  {
    school: "Polytechnique Montréal",
    degree:
      "B.Eng., Software Engineering — Artificial Intelligence & Data Science concentration",
    period: "Jan 2023 — Dec 2027 (expected)",
  },
] as const;

export const certifications: readonly Certification[] = [
  {
    name: "AWS Certified Developer — Associate",
    date: "Aug 2025",
    verifyUrl:
      "https://cp.certmetrics.com/amazon/en/public/verify/credential/7c243cd2805b427484d5fb5926abe0c2",
  },
  {
    name: "AWS Certified Solutions Architect — Associate",
    date: "Jul 2025",
    verifyUrl:
      "https://cp.certmetrics.com/amazon/en/public/verify/credential/4b478e121d514772950efa62f5388b5a",
  },
  {
    name: "AWS Certified AI Practitioner",
    date: "Jun 2025",
    verifyUrl:
      "https://cp.certmetrics.com/amazon/en/public/verify/credential/07c3fe33640849dc9d4d3f3d57077560",
  },
] as const;

export const skills: readonly SkillGroup[] = [
  {
    label: "Programming",
    items: ["Python", "TypeScript", "Java", "C++", "SQL"],
  },
  {
    label: "Machine Learning",
    items: [
      "PyTorch",
      "scikit-learn",
      "LightGBM",
      "Gymnasium",
      "PennyLane",
      "Transformers",
      "NumPy",
      "Pandas",
    ],
  },
  {
    label: "Cloud & Tools",
    items: [
      "AWS (Bedrock, Lambda, DynamoDB, EC2)",
      "Docker",
      "FastAPI",
      "GitHub Actions",
      "pytest",
      "React",
      "Node.js",
    ],
  },
  {
    label: "Languages",
    items: ["English (fluent)", "French (native)", "Arabic (native)"],
  },
] as const;
