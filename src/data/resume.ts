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

export interface GenerationSample {
  readonly settings: string;
  readonly prompt: string;
  readonly text: string;
}

export interface ConfusionMatrix {
  readonly classes: readonly [string, string];
  readonly rows: readonly [
    readonly [number, number],
    readonly [number, number],
  ];
  readonly caption: string;
}

export interface Project {
  readonly name: string;
  readonly tagline: string;
  readonly bullets: readonly string[];
  readonly metrics: readonly string[];
  readonly stack: readonly string[];
  readonly repo: string;
  readonly demo?: string;
  readonly video?: ProjectVideo;
  readonly sample?: GenerationSample;
  readonly confusionMatrix?: ConfusionMatrix;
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
    "Software engineering student at Polytechnique Montréal (AI & data science). " +
    "Builds ML systems from scratch in PyTorch and ships them like production software. " +
    "Ex-AWS intern, quantum algorithms researcher at Calcul Québec, 3× AWS certified.",
};

export const email = "jamoussi.mail@gmail.com";
export const github = "https://github.com/Ilyes-Jamoussi";
export const linkedin = "https://www.linkedin.com/in/ilyes-jamoussi";
export const sourceRepo =
  "https://github.com/Ilyes-Jamoussi/Ilyes-Jamoussi.github.io";

export const hero = {
  kicker: "Software engineering · Polytechnique Montréal",
  lede:
    "I build ML systems from scratch — GPT and Transformer architectures in raw " +
    "PyTorch — and ship them like production software: typed, tested, " +
    "containerized, deployed with CI and live demos.",
  now: [
    "Sole author of a quantum computing paper (arXiv:2608.11890) @ Calcul Québec",
    "ex-AWS Cloud Consultant Intern (ProServe)",
    "3× AWS certified",
  ],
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
      caption:
        "Serverless backend — offline-first sync (AppSync) · Lambda · Bedrock · Location Service",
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
    name: "Peaked Circuits",
    tagline: "A quantum-advantage paper, reproduced number for number.",
    bullets: [
      "Reproduction of Aaronson & Zhang (arXiv:2404.14493), Section 3: 1D brick-wall circuits — 40 Haar-random layers followed by 10 variational SU(4) layers trained to concentrate the output distribution on a single basis state.",
      "Peak weight maximized with batched Adam restarts, step-decay learning rate and early stopping; every run is fully seeded and the saved artifact rebuilds the exact circuit.",
      "Reaches peak weight 0.2024 at 12 qubits against the paper's reported ~0.2, boosting the peaked string three orders of magnitude above the 2⁻¹² baseline.",
    ],
    metrics: ["δ = 0.2024 (paper: ~0.2)", "12 qubits · 50 layers", "CI-tested"],
    stack: ["PennyLane", "NumPy", "SciPy"],
    repo: "https://github.com/Ilyes-Jamoussi/peaked-circuits-pennylane",
    image: {
      src: "/media/peaked-circuits-distribution.png",
      width: 900,
      height: 600,
      alt: "Sorted output distributions of the random circuit alone and with optimized peaking layers",
      caption:
        "Output distribution before vs. after peaking — the peaked basis state is boosted three orders of magnitude",
    },
  },
  {
    name: "RL Environments with Known Optimal Q-Values",
    tagline: "Reinforcement learning benchmarks with a known optimal solution.",
    bullets: [
      "Gymnasium environments built from a chosen optimal action-value function, so an agent's value error and regret are measured exactly.",
      "Transition-noise and action-gap settings that change the difficulty without changing the optimal policy.",
      "Finding: Double DQN removes the overestimation of DQN without measurably lowering its regret.",
    ],
    metrics: ["1,200 runs", "20 seeds per setting", "Team of 3"],
    stack: ["Python", "PyTorch", "Gymnasium", "NumPy"],
    repo: "https://github.com/Ilyes-Jamoussi/rl-environments-known-optimal-q-values",
  },
  {
    name: "Predicting CRISPR Knockdown Effects",
    tagline: "Predicting how genes respond to a knockdown, across cell lines.",
    bullets: [
      "Predicts the gene expression response of a cell line to a CRISPR knockdown from the responses measured in other cell lines.",
      "Stacked ensemble in two stages: kernel ridge, a low-rank Gaussian model and a neural network, then a second network and gradient-boosted trees.",
      "Cross-validation that mirrors the test setting, with a test checking that no prediction depends on held-out responses.",
    ],
    metrics: ["0.66 Pearson correlation", "0.44 baseline"],
    stack: ["Python", "PyTorch", "LightGBM", "scikit-learn"],
    repo: "https://github.com/Ilyes-Jamoussi/predicting-crispr-knockdown-effects",
  },
  {
    name: "MiniGPT",
    tagline: "A GPT built from scratch, down to the tokenizer.",
    bullets: [
      "Decoder-only GPT in pure PyTorch — causal multi-head attention, learned positional embeddings, weight tying — with no nn.Transformer and no pretrained weights.",
      "Byte-level BPE tokenizer (8,192-token vocabulary) trained on the train split only; 13.9M parameters trained on TinyStories to 5.32 validation perplexity.",
      "Token-streaming inference over FastAPI (server-sent events), Dockerized, with CI running pytest, ruff, and mypy.",
    ],
    metrics: ["13.9M parameters", "5.32 val perplexity"],
    stack: ["PyTorch", "FastAPI", "Docker", "Streamlit"],
    repo: "https://github.com/Ilyes-Jamoussi/minigpt-llm",
    demo: "https://minigpt-llm.streamlit.app",
    diagram: "minigpt-pipeline",
    sample: {
      settings: "temperature 0.8 · top-k 50 · top-p 0.95",
      prompt: "Once upon a time",
      text: "Once upon a time, there was a little girl named Lily. She loved to play outside in the park. One day, she saw a big, juicy apple on a tree. She picked it up and ate it all up.",
    },
  },
  {
    name: "Poly Arena",
    tagline: "Cross-platform multiplayer tactics game.",
    bullets: [
      "Cross-platform multiplayer tactics game — Angular web, Flutter mobile, and Electron desktop clients driven by one authoritative NestJS + Socket.IO server (MongoDB, Firebase Auth); 4 game modes, visual map editor, AI players.",
      "980+ unit tests (Jest & Jasmine), all passing in a GitHub Actions pipeline that tests, lints, and builds on every push.",
      "Team project of 6 at Polytechnique — top contributor with 283 of 545 commits; led the Angular client and core server gateways.",
    ],
    metrics: ["980+ unit tests", "3 platforms, 1 server"],
    stack: [
      "Angular",
      "NestJS",
      "Socket.IO",
      "Flutter",
      "Electron",
      "TypeScript",
      "MongoDB",
    ],
    repo: "https://github.com/Ilyes-Jamoussi/cross-platform-multiplayer-game",
    demo: "https://ilyes-jamoussi.github.io/cross-platform-multiplayer-game/",
  },
  {
    name: "MailGuard AI",
    tagline: "Transformer spam detection, every layer hand-built.",
    bullets: [
      "Encoder-only Transformer in PyTorch — padding-masked multi-head attention, sinusoidal positional encoding, masked mean pooling — implemented entirely from scratch.",
      "Custom 30K-token vocabulary built from the training split only; class-weighted loss on stratified splits.",
      "97.0% accuracy and 0.95 spam F1 on the SpamAssassin corpus.",
    ],
    metrics: ["97.0% accuracy", "0.95 spam F1", "10.9M parameters"],
    stack: ["PyTorch", "Streamlit"],
    repo: "https://github.com/Ilyes-Jamoussi/mailguard-ai",
    demo: "https://mailguard-ai.streamlit.app",
    confusionMatrix: {
      classes: ["ham", "spam"],
      rows: [
        [600, 16],
        [10, 238],
      ],
      caption: "Confusion matrix — 864 unseen test emails",
    },
  },
  {
    name: "AVR Robot",
    tagline: "Autonomous navigation in bare-metal C++.",
    bullets: [
      "Autonomous line-following robot in bare-metal C++ on an AVR ATmega324PA — self-localizes by matching its recorded move sequence against known route signatures and stops 10 cm from target posts.",
      "Register-level PWM motor control, infrared sensing, I2C EEPROM persistence, and UART reporting — no Arduino, no HAL.",
    ],
    metrics: [],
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
