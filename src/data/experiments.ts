export interface ExperimentStep {
  step: string;
  label: string;
  detail: string;
}

export interface Experiment {
  slug: string;
  title: string;
  status: "Published" | "Active" | "Research" | "Archived";
  domain: string;
  objective: string;
  problem: string;
  approach: string;
  lessons: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  pipelineSteps?: ExperimentStep[];
}

export const EXPERIMENTS: Experiment[] = [
  {
    slug: "kshetraiq-pipeline",
    title: "KshetraIQ — Multi-Model & LangGraph Agronomy",
    status: "Published",
    domain: "Agricultural AI · Computer Vision · Geospatial",
    objective:
      "Unify leaf-level vision diagnostics with Sentinel-2 satellite vegetation analysis and RAG-backed agronomic knowledge under a bilingual English/Telugu agentic workflow.",
    problem:
      "Farmers and agronomists rarely have a single interface that connects visual crop symptoms on a leaf with broader satellite field health, soil conditions, and local-language guidance.",
    approach:
      "Combined eight specialized ML models (ResNet50, SAM, LIME, BLIP, LightGBM) with Google Earth Engine Sentinel-2 telemetry and RAG retrieval, orchestrated via LangGraph in FastAPI and Next.js.",
    lessons:
      "Visual explainability (LIME heatmaps + SAM region masks) matters as much as raw classification accuracy when recommendations affect real-world crop decisions.",
    stack: ["FastAPI", "PyTorch", "ResNet50", "SAM", "LIME", "BLIP", "Sentinel-2", "LightGBM", "LangGraph"],
    githubUrl: "https://github.com/Varshith0105/KshetraIQ",
    pipelineSteps: [
      {
        step: "01",
        label: "Image & Field Capture",
        detail: "Accepts crop leaf imagery alongside field coordinates for Sentinel-2 satellite lookup.",
      },
      {
        step: "02",
        label: "Segmentation & Vision",
        detail: "SAM isolates affected leaf regions while ResNet50 classifies disease patterns and BLIP enriches visual context.",
      },
      {
        step: "03",
        label: "Explainability Layer",
        detail: "LIME highlights the exact visual features driving the model prediction so diagnoses are inspectable.",
      },
      {
        step: "04",
        label: "Satellite Telemetry",
        detail: "Google Earth Engine retrieves Sentinel-2 vegetation indices scored by LightGBM.",
      },
      {
        step: "05",
        label: "LangGraph Bilingual Advisory",
        detail: "Agent workflow synthesises vision + satellite + RAG context into English and Telugu guidance.",
      },
    ],
  },
  {
    slug: "wealthpilot-orchestration",
    title: "WealthPilot AI — 6-Agent Financial Orchestration",
    status: "Published",
    domain: "Agentic AI · Quantitative Optimisation",
    objective:
      "Build a deterministic multi-agent coordination pipeline for constrained portfolio allocation, regime detection, and strict compliance verification.",
    problem:
      "Pure LLM agents struggle with mathematical optimisation, convex constraints, and numerical auditability in financial workflows.",
    approach:
      "Separated reasoning from math: KMeans detects market regimes, Ridge Regression estimates expected returns, CVXPY solves constrained convex optimisation, and LangGraph enforces a deterministic compliance execution gate across 50 simulated accounts over 24 months.",
    lessons:
      "Hybrid systems—where LLMs orchestrate deterministic solvers like CVXPY and explicit compliance gates—are far more reliable than asking language models to compute weights directly.",
    stack: ["LangGraph", "CVXPY", "KMeans", "Ridge Regression", "SQLAlchemy", "React"],
    githubUrl: "https://github.com/Varshith0105/WealthPilot-AI",
    liveUrl: "https://wealth-pilot-ai-six.vercel.app/",
    pipelineSteps: [
      {
        step: "01",
        label: "Market Regime Detection",
        detail: "KMeans clustering classifies current macro and volatility regimes from historical series.",
      },
      {
        step: "02",
        label: "Return Forecasting",
        detail: "Ridge Regression generates regularised expected return estimates per asset.",
      },
      {
        step: "03",
        label: "Convex Optimisation",
        detail: "CVXPY computes optimal portfolio weights subject to client-specific risk and sector bounds.",
      },
      {
        step: "04",
        label: "Compliance Execution Gate",
        detail: "Deterministic compliance agent audits exposure limits and mandates before execution.",
      },
      {
        step: "05",
        label: "Audit Persistence",
        detail: "SQLAlchemy persists allocations and rebalancing logs across 50 simulated accounts over 24 months.",
      },
    ],
  },
  {
    slug: "agentforge-workspace",
    title: "AgentForge — Local-First AI Engineering Co-Pilot",
    status: "Published",
    domain: "Developer Tools · Multi-Agent Systems",
    objective:
      "Create a local-first AI developer workspace combining repository exploration, Monaco editing, terminal execution, and specialized engineering agents.",
    problem:
      "Engineering workflows break down when repository context, code editing, terminal diagnostics, and AI reasoning live in disconnected tools.",
    approach:
      "Built a FastAPI + React 19/TypeScript workspace embedding Monaco Editor, terminal access, and specialized agents for planning, architecture, security, performance, and testing with local Ollama and cloud LLM routing.",
    lessons:
      "Giving agents scoped repository structure and deterministic tool outputs dramatically reduces hallucinated file paths and edits.",
    stack: ["Python", "FastAPI", "React 19", "TypeScript", "Monaco", "Ollama", "Multi-Agent Systems"],
    githubUrl: "https://github.com/Varshith0105/AgentForge",
  },
  {
    slug: "mailmind-q-learning",
    title: "MailMind AI — 8-Agent & Q-Learning Inbox",
    status: "Published",
    domain: "Agentic AI · Reinforcement Learning",
    objective:
      "Unite an 8-agent orchestration pipeline with lightweight Q-learning personalisation for privacy-first Gmail triage.",
    problem:
      "Static email rules fail to adapt as a user's priorities shift across projects, senders, and deadlines.",
    approach:
      "Paired multi-agent ML classification, automation rules, and multi-provider LLMs (Gemini, Groq, Ollama) with a Q-learning policy updated by user feedback.",
    lessons:
      "Explicit human-in-the-loop approval before sending or archiving builds trust while generating clean, unambiguous reward signals.",
    stack: ["Python", "8-Agent Pipeline", "Q-Learning", "Gmail API", "Gemini", "Groq", "Ollama"],
    githubUrl: "https://github.com/Varshith0105/MailMind-AI",
  },
  {
    slug: "semantic-search-fuzzy-cache",
    title: "Semantic Search with Fuzzy Clustering & Cache",
    status: "Published",
    domain: "Information Retrieval · Vector Search",
    objective:
      "Accelerate semantic retrieval by pairing dense vector embeddings with fuzzy clustering and a semantic query cache.",
    problem:
      "Re-running full vector similarity scans for semantically equivalent user queries wastes compute and adds latency.",
    approach:
      "Partitioned embedding space via fuzzy clustering and introduced a semantic cache layer that resolves meaning-equivalent queries before hitting the full index.",
    lessons:
      "Fuzzy cluster membership handles multi-topic documents far better than rigid hard-clustering boundaries.",
    stack: ["Python", "Embeddings", "Fuzzy Clustering", "Semantic Cache", "Jupyter Notebook"],
    githubUrl: "https://github.com/Varshith0105/semantic-search-system",
  },
  {
    slug: "drug-discovery-hybrid",
    title: "Drug Discovery AI — SMILES CNN + Protein Transformer",
    status: "Published",
    domain: "Deep Learning · Bioinformatics",
    objective:
      "Evaluate hybrid sequence-plus-boosting architectures for computational drug–target interaction prediction.",
    problem:
      "Single-modality models miss either local chemical substructures in ligands or long-range context in protein sequences.",
    approach:
      "Encoded SMILES strings via 1D CNN and protein targets via transformer representations, fusing features into a CatBoost prediction layer on ADTI/EGFR datasets.",
    lessons:
      "Representation quality and dataset split hygiene dominate downstream model gains in computational biology.",
    stack: ["PyTorch", "CNN", "Transformer", "CatBoost", "SMILES", "Explainable AI"],
    githubUrl: "https://github.com/Varshith0105/Drug_Discovery_AI_CNN-Based",
  },
  {
    slug: "local-llm-systems",
    title: "Local LLM Inference & Prompt Evaluation Bench",
    status: "Active",
    domain: "Local LLMs · Model Evaluation",
    objective:
      "Benchmark quantized open-weight models via Ollama against cloud APIs for structured JSON output, prompt-injection defense, and tool calling.",
    problem:
      "Cloud APIs introduce latency, cost, and privacy constraints for personal developer workflows, while smaller local models can drift on complex schemas.",
    approach:
      "Building reproducible golden-dataset evaluation suites and Pydantic schema validators to measure latency-accuracy trade-offs across providers.",
    lessons:
      "Smaller local models perform reliably when paired with tight output schemas, explicit prompt contracts, and focused single-step tool calls.",
    stack: ["Ollama", "Python", "Pydantic", "Pytest", "Structured Outputs"],
    githubUrl: "https://github.com/Varshith0105/genai-work",
  },
  {
    slug: "rl-personalisation-notes",
    title: "Reinforcement Learning for Adaptive Interfaces",
    status: "Research",
    domain: "Reinforcement Learning",
    objective:
      "Investigate lightweight contextual bandits and tabular Q-learning for personalising developer tools and inbox workflows.",
    problem:
      "Full deep RL is overkill and sample-inefficient for sparse user feedback in everyday software.",
    approach:
      "Exploring simple reward shaping and exploration-exploitation schedules inspired by MailMind AI's triage feedback loop.",
    lessons:
      "Simple, interpretable update rules are easier to debug, audit, and safer to deploy than opaque policy networks.",
    stack: ["Python", "Q-Learning", "Contextual Bandits"],
  },
];

export const LAB_INTERESTS = [
  "Multi-agent AI systems",
  "LangGraph",
  "Retrieval-Augmented Generation",
  "Local LLMs (Ollama)",
  "Semantic Caching",
  "AI orchestration",
  "Reinforcement Learning",
  "Computer Vision",
  "Prompt Evaluation",
];
