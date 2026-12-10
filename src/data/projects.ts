export type ProjectCategory =
  | "Case studies"
  | "All projects"
  | "AI & Agents"
  | "Machine Learning"
  | "Generative AI"
  | "Engineering"
  | "Open Source & Contributions";

export interface CaseStudySection {
  title: string;
  content: string;
  bullets?: string[];
}

export interface Project {
  slug: string;
  name: string;
  year: string;
  tagline: string;
  summary: string;
  category: Exclude<ProjectCategory, "Case studies" | "All projects">;
  visibility?: "Public" | "Private" | "Fork / Contribution";
  isCaseStudy: boolean;
  featured: boolean;
  metricBadge: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  highlights: string[];
  caseStudySections: CaseStudySection[];
}

export const PROJECTS: Project[] = [
  {
    slug: "wealthpilot-ai",
    name: "WealthPilot AI",
    year: "2026",
    tagline: "Autonomous Multi-Agent Wealth Management Platform",
    summary:
      "Autonomous multi-agent portfolio management platform built with LangGraph, CVXPY convex optimization, Ridge forecasting, KMeans market regime detection, and a deterministic compliance execution gate simulating 50 client accounts over 24 months.",
    category: "AI & Agents",
    visibility: "Public",
    isCaseStudy: true,
    featured: true,
    metricBadge: "6 Agents · CVXPY · 50 Accounts",
    stack: [
      "Python",
      "LangGraph",
      "CVXPY",
      "SQLAlchemy",
      "KMeans",
      "Ridge Regression",
      "React",
    ],
    githubUrl: "https://github.com/Varshith0105/WealthPilot-AI",
    liveUrl: "https://wealth-pilot-ai-six.vercel.app/",
    highlights: [
      "Six-agent LangGraph state graph separating market regime analysis, forecasting, optimization, and compliance",
      "Convex portfolio optimization via CVXPY enforcing strict client-specific risk and sector constraints",
      "Market regime detection using KMeans clustering paired with Ridge Regression return estimation",
      "Simulated across 50 client accounts over a 24-month horizon with full SQLAlchemy audit persistence",
    ],
    caseStudySections: [
      {
        title: "01. Problem & Architecture",
        content:
          "Quantitative wealth management requires balancing shifting market regimes, mathematical portfolio optimization, individual client mandates, and strict compliance rules—all areas where unguided LLM calls alone are unreliable.",
      },
      {
        title: "02. Six-Agent LangGraph Orchestration",
        content:
          "Six specialized agents coordinate through a shared LangGraph state: KMeans regime detection, Ridge Regression forecasting, CVXPY convex optimization, constraint verification, deterministic compliance execution gate, and client reporting.",
        bullets: [
          "Regime Detection Agent: Clusters volatility and macro indicators with KMeans",
          "Optimization Agent: Solves constrained mean-variance weights deterministically in CVXPY",
          "Compliance Gate: Audits exposure limits and client rules before persisting any allocation",
        ],
      },
    ],
  },
  {
    slug: "kshetraiq",
    name: "KshetraIQ",
    year: "2026",
    tagline: "Autonomous Agricultural Intelligence Platform",
    summary:
      "AI-powered smart agriculture platform integrating 8 specialized ML models, multi-model plant disease detection, Sentinel-2 satellite vegetation analysis, RAG, and a LangGraph multi-agent advisory system with bilingual English and Telugu support.",
    category: "AI & Agents",
    visibility: "Public",
    isCaseStudy: true,
    featured: true,
    metricBadge: "8 ML Models · LangGraph · Bilingual",
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "React",
      "PyTorch",
      "ResNet50",
      "SAM",
      "LIME",
      "BLIP",
      "Google Earth Engine",
      "Sentinel-2",
      "LightGBM",
      "LangGraph",
    ],
    githubUrl: "https://github.com/Varshith0105/KshetraIQ",
    highlights: [
      "Eight coordinated ML models across computer vision, tabular, and geospatial telemetry",
      "Crop disease detection with SAM segmentation, ResNet50 classification, BLIP captioning, and LIME explainability",
      "Satellite vegetation analysis powered by Google Earth Engine and Sentinel-2 imagery scored with LightGBM",
      "Bilingual English and Telugu advisory responses orchestrated through LangGraph agents and RAG",
    ],
    caseStudySections: [
      {
        title: "01. Problem Statement",
        content:
          "Farmers face challenges making data-driven agricultural decisions due to fragmented information across soil health, crop diseases, weather conditions, irrigation, and market prices.",
      },
      {
        title: "02. Multi-Model & Agentic Pipeline",
        content:
          "Built on a FastAPI inference backend and a Next.js/React frontend, KshetraIQ unifies eight specialized models. Leaf imagery passes through SAM for segmentation, ResNet50 for disease classification, BLIP for visual context, and LIME for local explainability, while field coordinates pull Sentinel-2 vegetation indices via Google Earth Engine into LightGBM.",
        bullets: [
          "Vision Pipeline: SAM segmentation + ResNet50 disease classifier + BLIP + LIME explainability",
          "Geospatial Pipeline: Google Earth Engine Sentinel-2 vegetation indices + LightGBM scoring",
          "Bilingual Agent Layer: LangGraph + RAG synthesising English and Telugu agronomic guidance",
        ],
      },
    ],
  },
  {
    slug: "agentforge",
    name: "AgentForge",
    year: "2026",
    tagline: "Local-First Autonomous AI Software Engineering Workspace",
    summary:
      "Local-first AI developer workspace combining repository exploration, Monaco editing, integrated terminal access, multi-agent engineering roles (planning, architecture, security, performance, testing), and local/cloud LLM routing.",
    category: "AI & Agents",
    visibility: "Public",
    isCaseStudy: true,
    featured: true,
    metricBadge: "Monaco · Terminal · Multi-Agent",
    stack: [
      "Python",
      "FastAPI",
      "React 19",
      "TypeScript",
      "Monaco Editor",
      "Ollama",
      "Multi-Agent Systems",
      "REST APIs",
    ],
    githubUrl: "https://github.com/Varshith0105/AgentForge",
    highlights: [
      "Local-first engineering workspace unifying repository exploration, Monaco editor, and terminal access",
      "Specialized AI agent roles for planning, system architecture, security review, performance, and testing",
      "Flexible model provider routing supporting local Ollama models alongside cloud LLM APIs",
    ],
    caseStudySections: [
      {
        title: "01. Problem & Motivation",
        content:
          "Developers constantly context-switch between code editors, terminals, repository trees, and disconnected AI chat windows. AgentForge brings repository context, editing, execution, and specialized engineering agents into one cohesive workspace.",
      },
      {
        title: "02. Workspace & Local Routing Architecture",
        content:
          "Powered by a FastAPI backend and React 19 + TypeScript frontend with Monaco integration, supporting private local inference via Ollama as well as cloud provider routing.",
        bullets: [
          "Workspace Surface: Integrated file explorer, Monaco code editor, and terminal execution",
          "Role-Based Agents: Dedicated agents for planning, architecture, security, performance, and testing",
          "Model Routing: Seamless switching between local Ollama models and external LLM providers",
        ],
      },
    ],
  },
  {
    slug: "mailmind-ai",
    name: "MailMind AI",
    year: "2026",
    tagline: "Privacy-First Local AI Email Assistant",
    summary:
      "Privacy-first, local AI email assistant for Gmail uniting an 8-agent orchestration pipeline, Q-learning personalization, ML classification, automation rules, and multi-provider LLMs (Gemini, Groq, Ollama).",
    category: "AI & Agents",
    visibility: "Public",
    isCaseStudy: true,
    featured: true,
    metricBadge: "8-Agent Pipeline · Q-Learning",
    stack: ["Python", "Multi-Agent Systems", "Q-Learning", "Gmail API", "Gemini", "Groq", "Ollama"],
    githubUrl: "https://github.com/Varshith0105/MailMind-AI",
    highlights: [
      "Eight-agent orchestration pipeline covering triage, classification, summarisation, and draft generation",
      "Q-learning personalization loop adapting priority weights from user actions",
      "Supports local Ollama inference alongside Gemini and Groq with explicit automation rules",
    ],
    caseStudySections: [
      {
        title: "01. Privacy-First Inbox Intelligence",
        content:
          "High-volume inboxes mix critical threads with routine notifications. MailMind AI combines an 8-agent orchestration pipeline, ML classification, and Q-learning personalization while keeping sensitive inbox processing local-first.",
      },
      {
        title: "02. Orchestration & Reinforcement Learning",
        content:
          "Incoming emails pass through specialized triage, classification, and drafting agents while a Q-learning policy adapts priority scoring based on explicit user actions.",
        bullets: [
          "8-Agent Pipeline: Ingestion, classification, priority scoring, summarisation, drafting, and rule checks",
          "Q-Learning Personalisation: Updates state-action preferences from archive, reply, and star signals",
          "Hybrid LLM Support: Routes tasks across Ollama (local), Groq, and Gemini",
        ],
      },
    ],
  },
  {
    slug: "mailmind-ai-agensi-skill",
    name: "MailMind AI Agensi Skill",
    year: "2026",
    tagline: "Modular Agent Skill Packaging for MailMind",
    summary:
      "Dedicated agent skill extension packaging MailMind AI's email classification, triage, and workflow automation capabilities into a reusable skill interface.",
    category: "AI & Agents",
    visibility: "Private",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Agent Skill · Python",
    stack: ["Python", "Agent Skills", "LLMs", "Automation"],
    githubUrl: "https://github.com/Varshith0105/MailMind-AI-Agensi-Skill",
    highlights: [
      "Modularises MailMind AI workflows into composable agent-callable skills",
      "Exposes deterministic classification and inbox triage interfaces",
      "Designed for clean reuse across multi-agent runtimes",
    ],
    caseStudySections: [
      {
        title: "01. Problem & Motivation",
        content:
          "Monolithic assistant codebases make it difficult for external orchestrators to invoke individual email triage or classification capabilities cleanly.",
      },
      {
        title: "02. Skill Interface & Packaging",
        content:
          "Extracts MailMind AI's core classification, summarisation, and inbox automation primitives into a standalone Python skill package with typed inputs and outputs.",
        bullets: [
          "Skill Abstraction: Separates email classification and drafting into callable skill entrypoints",
          "Runtime Portability: Packaged so agent frameworks can discover and invoke inbox tools cleanly",
        ],
      },
    ],
  },
  {
    slug: "drug-discovery-ai",
    name: "Drug Discovery AI (CNN-Based)",
    year: "2025",
    tagline: "Deep Learning Drug–Target Interaction (DTI) Platform",
    summary:
      "End-to-end drug–target interaction prediction platform processing biological and molecular data through a SMILES-based CNN architecture, protein transformer representations, and CatBoost prediction layer.",
    category: "Machine Learning",
    visibility: "Public",
    isCaseStudy: true,
    featured: true,
    metricBadge: "CNN + Transformer + CatBoost",
    stack: ["Python", "TypeScript", "PyTorch", "CNN", "Hugging Face", "CatBoost", "Explainable AI"],
    githubUrl: "https://github.com/Varshith0105/Drug_Discovery_AI_CNN-Based",
    highlights: [
      "SMILES sequence encoding via 1D Convolutional Neural Networks for molecular substructures",
      "Protein target sequence representation using transformer embeddings",
      "CatBoost gradient-boosted prediction layer evaluated on ADTI/EGFR datasets",
    ],
    caseStudySections: [
      {
        title: "01. Research Motivation",
        content:
          "Identifying potential drug–target interactions experimentally is expensive and slow. This platform provides computational screening using hybrid molecular and protein representations.",
      },
      {
        title: "02. Hybrid Deep Learning Architecture",
        content:
          "Ligands are encoded from SMILES strings via a 1D CNN while target proteins are embedded via transformer representations, fusing both into a CatBoost prediction layer.",
        bullets: [
          "Molecular Encoder: SMILES-based CNN capturing local chemical motifs",
          "Protein Encoder: Transformer sequence embeddings for target proteins",
          "Prediction & Explainability: CatBoost scoring layer evaluated on ADTI/EGFR datasets",
        ],
      },
    ],
  },
  {
    slug: "ai-resume-screener",
    name: "AI Resume Screener",
    year: "2025",
    tagline: "Semantic Multi-Resume Ranking Platform",
    summary:
      "AI-powered resume screening platform using Google Gemini to semantically match multiple resumes against job descriptions, rank candidates, and recommend shortlisted applicants.",
    category: "Generative AI",
    visibility: "Public",
    isCaseStudy: true,
    featured: true,
    metricBadge: "Gemini · Java · React",
    stack: ["Java", "Spring Boot", "React", "Google Gemini", "REST APIs"],
    githubUrl: "https://github.com/Varshith0105/AI-RESUME-SCREENER",
    liveUrl: "https://ai-resume-screener-xog4.onrender.com/",
    highlights: [
      "Semantic matching of multiple candidate resumes against job descriptions using Google Gemini",
      "Automated candidate ranking and structured shortlist recommendations",
      "Full-stack Java Spring Boot backend paired with an interactive React dashboard",
    ],
    caseStudySections: [
      {
        title: "01. Problem Statement",
        content:
          "Keyword-only applicant tracking filters miss qualified candidates who describe equivalent experience using different phrasing, while manual screening across dozens of resumes is time-consuming.",
      },
      {
        title: "02. Full-Stack Semantic Screening Architecture",
        content:
          "Built with a Java Spring Boot REST backend and React frontend, integrating Google Gemini to compare candidate profiles against job requirements and generate ranked recommendations.",
        bullets: [
          "Batch Ingestion: Parses multiple candidate resumes against a single target job description",
          "Semantic Scoring: Uses Gemini reasoning to evaluate skill alignment beyond exact keywords",
          "Shortlist Output: Ranks applicants with clear match rationale in the React UI",
        ],
      },
    ],
  },
  {
    slug: "semantic-search-system",
    name: "Semantic Search System",
    year: "2026",
    tagline: "Fuzzy Clustering & Semantic Cache Retrieval Engine",
    summary:
      "Semantic search system featuring dense vector embeddings, fuzzy clustering for topic-aware partitioning, and a semantic cache to accelerate recurring meaning-equivalent queries.",
    category: "Generative AI",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Fuzzy Clustering · Semantic Cache",
    stack: ["Python", "Jupyter Notebook", "Embeddings", "Vector Search", "Fuzzy Clustering"],
    githubUrl: "https://github.com/Varshith0105/semantic-search-system",
    highlights: [
      "Dense embedding retrieval paired with fuzzy clustering",
      "Semantic cache layer reducing redundant similarity lookups",
      "Handles multi-topic documents without rigid hard-cluster boundaries",
    ],
    caseStudySections: [
      {
        title: "01. Problem & Retrieval Bottleneck",
        content:
          "Standard vector search re-runs full index scans even when incoming queries are semantically identical to recent searches, while hard clustering misclassifies documents spanning multiple topics.",
      },
      {
        title: "02. Fuzzy Clustering & Semantic Cache",
        content:
          "Documents are embedded into dense vectors and partitioned using fuzzy clustering, fronted by a semantic cache that resolves meaning-equivalent queries before hitting the full index.",
        bullets: [
          "Fuzzy Partitioning: Assigns soft membership weights across overlapping semantic topics",
          "Semantic Cache: Matches incoming query embeddings against cached query-result pairs",
        ],
      },
    ],
  },
  {
    slug: "trademarkia",
    name: "Trademarkia",
    year: "2026",
    tagline: "Semantic Search & Caching Exploration",
    summary:
      "Applied semantic search implementation combining fuzzy clustering and semantic caching for fast domain-specific query resolution.",
    category: "Generative AI",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Semantic Search · Caching",
    stack: ["Python", "Embeddings", "Fuzzy Clustering", "Semantic Cache"],
    githubUrl: "https://github.com/Varshith0105/Trademarkia",
    highlights: [
      "Meaning-based retrieval with cluster-guided search and caching",
      "Reduces latency on repeated domain-specific semantic queries",
      "Benchmarked similarity thresholds for cache hit precision",
    ],
    caseStudySections: [
      {
        title: "01. Problem & Scope",
        content:
          "Domain-specific search workloads require high precision on paraphrased queries while keeping repeated lookup latency low.",
      },
      {
        title: "02. Architecture & Caching Strategy",
        content:
          "Combines dense vector embeddings with fuzzy cluster routing and a threshold-tuned semantic cache layer.",
        bullets: [
          "Cluster-Guided Search: Narrows candidate space using fuzzy topic membership",
          "Cache Hit Policy: Tunes cosine similarity thresholds to balance speed and recall",
        ],
      },
    ],
  },
  {
    slug: "genai-work",
    name: "GenAI & Agentic AI Engineering Notes",
    year: "2026",
    tagline: "Hands-On LLM, Prompt Engineering & Agentic Architecture Lab",
    summary:
      "Comprehensive engineering workspace documenting LLM fundamentals, multi-provider inference, Ollama local models, prompt evaluation, injection defense, conversation memory, and tool-calling lifecycles.",
    category: "Generative AI",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "LLMs · Prompting · Tool Calling",
    stack: ["Python", "Jupyter Notebook", "OpenAI API", "Ollama", "LangChain", "Pytest"],
    githubUrl: "https://github.com/Varshith0105/genai-work",
    highlights: [
      "End-to-end notebooks covering token economics, provider abstraction, and structured vision outputs",
      "Golden-set prompt evaluation, defensive prompting, and stateful tool-calling tests",
      "Automated Pytest suite validating helper utilities and execution invariants",
    ],
    caseStudySections: [
      {
        title: "01. Engineering Purpose",
        content:
          "Serves as a structured, verifiable engineering record of Generative AI and Agentic AI patterns—bridging raw API protocols, prompt contracts, and framework abstractions.",
      },
      {
        title: "02. Core Systems Covered",
        content:
          "Organised around measurable LLM inference, versioned prompt engineering, and stateful tool-using applications with automated test coverage.",
        bullets: [
          "Inference & Providers: Token accounting, multi-provider routing, local Ollama, Pydantic vision",
          "Prompt Engineering: Golden-dataset evaluation, LLM-as-a-judge rubrics, injection defense",
          "Stateful Apps: Conversation memory windows, tool-calling loops, and LangChain internals",
        ],
      },
    ],
  },
  {
    slug: "genai-agents-course",
    name: "GenAI & Agentic AI Course Workspace",
    year: "2026",
    tagline: "Agentic AI & Multi-Provider LLM Foundations",
    summary:
      "Structured experimentation repository exploring LLM APIs, prompt contracts, reasoning strategies, and agentic tool-use patterns.",
    category: "Generative AI",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Agentic AI · Notebooks",
    stack: ["Python", "Jupyter Notebook", "LLMs", "Prompt Engineering"],
    githubUrl: "https://github.com/Varshith0105/genai-agents-course",
    highlights: [
      "Hands-on notebooks and verification tests for LLM and agentic workflows",
      "Covers model selection matrices, streaming, and provider compatibility",
      "Managed with reproducible uv + pyproject.toml Python environments",
    ],
    caseStudySections: [
      {
        title: "01. Overview",
        content:
          "Foundational notebook suite exploring LLM messaging, token accounting, multi-provider calls, and agentic tool-calling patterns.",
      },
      {
        title: "02. Technical Focus",
        content:
          "Establishes reproducible Python tooling and test-verified helpers for model discovery, token budgeting, and structured generation.",
        bullets: [
          "Environment Hygiene: Reproducible uv lockfiles and automated test suites",
          "Model Discovery: Scripts for inspecting available models and provider capabilities",
        ],
      },
    ],
  },
  {
    slug: "agriverse-ai",
    name: "Agriverse AI",
    year: "2026",
    tagline: "Agricultural AI Research & Prototyping",
    summary:
      "Early-stage Python agricultural intelligence prototype exploring crop analytics and automated agronomic recommendations.",
    category: "AI & Agents",
    visibility: "Private",
    isCaseStudy: false,
    featured: false,
    metricBadge: "AgriTech · Python",
    stack: ["Python", "Machine Learning", "AgriTech"],
    githubUrl: "https://github.com/Varshith0105/Agriverse-AI",
    highlights: [
      "Foundational agricultural AI exploration preceding KshetraIQ",
      "Prototyped crop health analysis and advisory data pipelines",
      "Informed the multi-model architecture later unified in KshetraIQ",
    ],
    caseStudySections: [
      {
        title: "01. Problem & Exploration",
        content:
          "Explored how machine learning models and structured agronomic rules can assist farmers with crop monitoring and decision support.",
      },
      {
        title: "02. Prototype & Evolution",
        content:
          "Validated early data ingestion and prediction workflows in Python, establishing the foundation for KshetraIQ's full 8-model and LangGraph platform.",
        bullets: [
          "Data Exploration: Tested crop condition inputs and recommendation templates",
          "Path to KshetraIQ: Insights carried directly into KshetraIQ's vision and satellite pipelines",
        ],
      },
    ],
  },
  {
    slug: "stock-predictor-pro",
    name: "Stock Predictor Pro",
    year: "2025",
    tagline: "ML Time-Series Forecasting & Market Analysis",
    summary:
      "Machine learning stock price prediction web application combining historical market data, technical feature engineering, and time-series forecasting.",
    category: "Machine Learning",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Time-Series · TypeScript · ML",
    stack: ["TypeScript", "Python", "LSTM", "Scikit-learn", "Pandas"],
    githubUrl: "https://github.com/Varshith0105/stock-predictor-pro",
    liveUrl: "https://stockpredectionai.vercel.app/",
    highlights: [
      "Historical market data ingestion and technical indicator feature engineering",
      "Comparative time-series trend forecasting with LSTM and ML baselines",
      "Deployed live on Vercel with an interactive TypeScript interface",
    ],
    caseStudySections: [
      {
        title: "01. Problem & Scope",
        content:
          "Financial time series are noisy and non-stationary, making naive train/test splits misleading. This project explores rolling-window validation and technical feature engineering.",
      },
      {
        title: "02. Forecasting Pipeline & Deployment",
        content:
          "Computes moving averages, momentum indicators, and lagged series features to evaluate short-horizon trend predictions in a live Vercel web app.",
        bullets: [
          "Feature Engineering: Rolling statistics and technical indicators over equity histories",
          "Interactive UI: Visualises historical trends alongside predicted trajectories",
        ],
      },
    ],
  },
  {
    slug: "drugdiscovery-model",
    name: "DrugDiscovery Model",
    year: "2025",
    tagline: "Experimental DTI Modeling Notebooks",
    summary:
      "Jupyter Notebook experimentation repository for molecular feature extraction, SMILES preprocessing, and DTI model benchmarking.",
    category: "Machine Learning",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Bioinformatics · Notebooks",
    stack: ["Python", "Jupyter Notebook", "PyTorch", "Pandas"],
    githubUrl: "https://github.com/Varshith0105/DrugDiscovery_Model",
    highlights: [
      "Model training and dataset ablation experiments for DTI prediction",
      "SMILES tokenisation and molecular descriptor preprocessing pipelines",
      "Benchmarked embeddings used in the Drug Discovery AI platform",
    ],
    caseStudySections: [
      {
        title: "01. Research Objective",
        content:
          "Isolated experimentation workspace for iterating on molecular representations and training hyper-parameters prior to productionising the Drug Discovery AI web platform.",
      },
      {
        title: "02. Preprocessing & Benchmarking",
        content:
          "Evaluates SMILES sequence encoding, protein feature alignment, and validation split strategies across biological interaction datasets.",
        bullets: [
          "Data Hygiene: Cleans and standardises ligand-protein pairs before model training",
          "Ablation Notebooks: Compares CNN and boosting layers on benchmark metrics",
        ],
      },
    ],
  },
  {
    slug: "plant-disease-cnn",
    name: "Plant Disease Detection using CNN",
    year: "2025",
    tagline: "Convolutional Neural Network Leaf Classifier",
    summary:
      "Deep learning computer vision model trained on plant leaf datasets to detect and classify crop diseases using CNNs.",
    category: "Machine Learning",
    visibility: "Private",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Computer Vision · CNN",
    stack: ["Python", "Jupyter Notebook", "CNN", "Deep Learning"],
    githubUrl: "https://github.com/Varshith0105/Plant-Disease-detection-using-CNN",
    highlights: [
      "Leaf disease image classification feeding into later agricultural AI work",
      "Image augmentation and convolutional feature extraction pipeline",
      "Multi-class plant pathology evaluation across crop species",
    ],
    caseStudySections: [
      {
        title: "01. Problem Statement",
        content:
          "Early visual identification of leaf pathology helps prevent widespread crop loss, especially when expert agronomists are not immediately available.",
      },
      {
        title: "02. CNN Training Pipeline",
        content:
          "Applies image normalisation, data augmentation, and convolutional neural network layers to classify healthy versus diseased leaf imagery.",
        bullets: [
          "Augmentation: Handles lighting and orientation variance in field leaf photos",
          "Foundation: Directly informed the ResNet50 + SAM vision pipeline in KshetraIQ",
        ],
      },
    ],
  },
  {
    slug: "smartskinai",
    name: "SmartSkinAI",
    year: "2025",
    tagline: "Computer Vision Skin Disease Classification",
    summary:
      "Deep learning medical imaging project classifying dermatological conditions using convolutional neural networks and transfer learning.",
    category: "Machine Learning",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Computer Vision · CNN",
    stack: ["Python", "PyTorch", "TensorFlow", "CNN", "Transfer Learning"],
    githubUrl: "https://github.com/Varshith0105/SmartSkinAI",
    highlights: [
      "Transfer-learning-based image classification over dermatology datasets",
      "Structured preprocessing and model evaluation pipeline",
      "Explores class-imbalance handling in medical imaging",
    ],
    caseStudySections: [
      {
        title: "01. Motivation",
        content:
          "Medical image classification presents unique challenges including class imbalance, subtle visual lesion differences, and strict preprocessing requirements.",
      },
      {
        title: "02. Transfer Learning Approach",
        content:
          "Fine-tunes pretrained CNN backbones with tailored classification heads and evaluates per-class precision and recall.",
        bullets: [
          "Transfer Learning: Adapts pretrained visual backbones to dermatological features",
          "Evaluation: Tracks confusion matrices across skin condition categories",
        ],
      },
    ],
  },
  {
    slug: "skin-disease-prediction",
    name: "Skin Disease Prediction Web",
    year: "2025",
    tagline: "Frontend Interface for Skin Condition Screening",
    summary:
      "Web interface built for uploading dermatological imagery and presenting model classification outputs.",
    category: "Machine Learning",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "HTML · Medical CV UI",
    stack: ["HTML", "CSS", "JavaScript", "Computer Vision"],
    githubUrl: "https://github.com/Varshith0105/Skin-disease-Prediction",
    highlights: [
      "Lightweight web frontend for skin disease prediction demos",
      "Clean image upload and prediction display workflow",
      "Pairs directly with backend vision classification models",
    ],
    caseStudySections: [
      {
        title: "01. Purpose",
        content:
          "Provides an accessible browser interface so non-technical users can upload skin lesion images and inspect model predictions without running notebooks.",
      },
      {
        title: "02. Interface Design",
        content:
          "Built with semantic HTML, CSS, and vanilla JavaScript for fast loading and straightforward image previewing.",
        bullets: [
          "Upload Flow: Instant client-side image preview prior to inference",
          "Clear Output: Presents predicted condition and confidence cleanly",
        ],
      },
    ],
  },
  {
    slug: "cardiovascular-disease-prediction",
    name: "Cardiovascular Disease Prediction",
    year: "2025",
    tagline: "Clinical Risk Classification Pipeline",
    summary:
      "Predictive machine learning pipeline analysing patient clinical attributes to assess cardiovascular disease risk.",
    category: "Machine Learning",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Tabular ML · Healthcare",
    stack: ["Python", "Scikit-learn", "Pandas", "EDA", "Classification"],
    githubUrl: "https://github.com/Varshith0105/Cardiovascular_Disease_Predection",
    highlights: [
      "EDA, feature scaling, and classification benchmarking on clinical health data",
      "Compares tree-based ensembles against linear and margin classifiers",
      "Focuses on feature importance and clinical interpretability",
    ],
    caseStudySections: [
      {
        title: "01. Problem Statement",
        content:
          "Predicting cardiovascular risk from tabular clinical indicators requires careful outlier handling, feature scaling, and attention to false-negative rates.",
      },
      {
        title: "02. Tabular ML Pipeline",
        content:
          "Performs exploratory data analysis in Pandas, scales continuous vitals, and benchmarks multiple Scikit-learn classifiers.",
        bullets: [
          "Exploratory Analysis: Identifies correlations across age, blood pressure, and cholesterol",
          "Model Benchmarking: Evaluates accuracy, ROC-AUC, and recall across classifiers",
        ],
      },
    ],
  },
  {
    slug: "ai-resume-analyser",
    name: "AI Resume Analyser",
    year: "2025",
    tagline: "JavaScript Resume Feedback & Parsing Tool",
    summary:
      "Web application analysing candidate resumes for structure, key skills, and role readiness.",
    category: "Generative AI",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "JavaScript · Resume NLP",
    stack: ["JavaScript", "NLP", "Web App"],
    githubUrl: "https://github.com/Varshith0105/AI-RESUME-ANALYSER",
    highlights: [
      "Automated resume structure and skill-coverage analysis",
      "Actionable feedback highlighting missing role keywords and formatting gaps",
      "Lightweight JavaScript client architecture",
    ],
    caseStudySections: [
      {
        title: "01. Overview",
        content:
          "Built to give students and applicants fast, structured feedback on how well their resume communicates technical skills and project impact.",
      },
      {
        title: "02. Analysis Flow",
        content:
          "Parses resume sections and checks coverage against target role expectations in an interactive web interface.",
        bullets: [
          "Section Checks: Validates presence of projects, skills, and experience details",
          "Skill Gap Signals: Highlights missing technical competencies for target roles",
        ],
      },
    ],
  },
  {
    slug: "edusphere-lms",
    name: "EduSphere LMS",
    year: "2025",
    tagline: "Intelligent Learning Management System",
    summary:
      "TypeScript full-stack learning management platform designed to organise course workflows and support AI-assisted study.",
    category: "Engineering",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "TypeScript · EdTech",
    stack: ["TypeScript", "React", "Next.js", "LLMs"],
    githubUrl: "https://github.com/Varshith0105/EDUSPHERE-LMS",
    highlights: [
      "Structured course management with modern TypeScript frontend",
      "Organises modules, study resources, and learner progress cleanly",
      "Designed to integrate LLM-assisted concept explanations",
    ],
    caseStudySections: [
      {
        title: "01. Problem & Scope",
        content:
          "Students often juggle scattered PDFs, lecture slides, and disconnected study tools. EduSphere LMS centralises course materials in a clean TypeScript workspace.",
      },
      {
        title: "02. Application Architecture",
        content:
          "Built with TypeScript and React/Next.js components for modular course navigation, resource organisation, and AI study support.",
        bullets: [
          "Course Workspace: Structured views for lessons, assignments, and study notes",
          "Type-Safe UI: Strict TypeScript contracts across frontend state and views",
        ],
      },
    ],
  },
  {
    slug: "shopassist",
    name: "ShopAssist AI",
    year: "2026",
    tagline: "Conversational E-Commerce Assistant",
    summary:
      "Python-based conversational shopping assistant helping users discover and compare products through natural-language dialogue.",
    category: "Generative AI",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Python · Conversational AI",
    stack: ["Python", "LLMs", "Prompt Engineering"],
    githubUrl: "https://github.com/Varshith0105/shopassist--mp1",
    highlights: [
      "Natural-language constraint extraction and product matching",
      "Multi-turn dialogue state tracking user budget and feature preferences",
      "Grounded recommendation responses over structured product catalogs",
    ],
    caseStudySections: [
      {
        title: "01. Problem Statement",
        content:
          "Filter-heavy e-commerce search forces shoppers to translate intents like 'a lightweight laptop for ML coding under a budget' into rigid dropdown checkboxes.",
      },
      {
        title: "02. Conversational Matching Architecture",
        content:
          "Uses structured LLM prompting in Python to extract user constraints across turns and map them onto catalog attributes.",
        bullets: [
          "Intent Extraction: Converts free-form queries into structured spec filters",
          "Multi-Turn Refinement: Remembers prior preferences while narrowing down options",
        ],
      },
    ],
  },
  {
    slug: "your-personal-ai-chat",
    name: "Your Personal AI Chat",
    year: "2025",
    tagline: "Notebook-Based Personal Chat Assistant",
    summary:
      "Jupyter Notebook experimentation for building a custom personal conversational AI assistant.",
    category: "Generative AI",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Jupyter · Chat LLM",
    stack: ["Python", "Jupyter Notebook", "LLMs"],
    githubUrl: "https://github.com/Varshith0105/your-personal-ai-chat",
    highlights: [
      "Custom conversational prompting and memory experimentation",
      "Explores system-persona design and multi-turn context management",
      "Interactive notebook workflow for rapid prompt iteration",
    ],
    caseStudySections: [
      {
        title: "01. Overview",
        content:
          "Built as a hands-on Python notebook experiment to test custom system personas, conversation history management, and response formatting.",
      },
      {
        title: "02. Key Learnings",
        content:
          "Demonstrated how message-array structure and explicit system boundaries shape assistant consistency across multi-turn conversations.",
        bullets: [
          "Persona Control: Consistent tone and constraint adherence via system prompts",
          "History Loop: Clean turn-by-turn message appending and token awareness",
        ],
      },
    ],
  },
  {
    slug: "chat-companion",
    name: "Chat Companion",
    year: "2025",
    tagline: "Conversational Companion Prototype",
    summary:
      "Private Jupyter Notebook prototype exploring conversational tone, context retention, and dialogue flow.",
    category: "Generative AI",
    visibility: "Private",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Jupyter · Dialogue",
    stack: ["Python", "Jupyter Notebook", "LLMs"],
    githubUrl: "https://github.com/Varshith0105/chat-companion",
    highlights: [
      "Dialogue flow and context retention experiments",
      "Evaluated conversational naturalness and follow-up coherence",
      "Early exploration of stateful chat memory",
    ],
    caseStudySections: [
      {
        title: "01. Exploration Goal",
        content:
          "Investigated how lightweight context retention and prompt framing affect conversational continuity in a personal companion assistant.",
      },
      {
        title: "02. Prototype Design",
        content:
          "Implemented in Jupyter Notebooks to iterate rapidly on prompt templates, memory windows, and response tone.",
        bullets: [
          "Context Retention: Preserves key user facts across conversational turns",
          "Tone Calibration: Balances conciseness with natural dialogue flow",
        ],
      },
    ],
  },
  {
    slug: "exotic-gems-shop",
    name: "Exotic Gems Shop",
    year: "2025",
    tagline: "TypeScript E-Commerce Storefront",
    summary:
      "Full-stack TypeScript e-commerce storefront featuring catalog browsing, product detail views, and cart state management.",
    category: "Engineering",
    visibility: "Private",
    isCaseStudy: false,
    featured: false,
    metricBadge: "TypeScript · E-Commerce",
    stack: ["TypeScript", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/Varshith0105/exotic-gems-shop",
    highlights: [
      "Responsive storefront and interactive cart architecture",
      "Product detail views with category filtering and state persistence",
      "Clean TypeScript component and data modeling",
    ],
    caseStudySections: [
      {
        title: "01. Overview",
        content:
          "Designed and built a modern e-commerce web storefront in TypeScript focusing on product presentation, responsive grids, and smooth cart interactions.",
      },
      {
        title: "02. Frontend Architecture",
        content:
          "Structures product catalogs, cart state updates, and responsive UI components using React and Tailwind CSS.",
        bullets: [
          "Catalog & Filtering: Clean browsing across product categories",
          "Cart Management: Predictable add/remove/quantity state updates",
        ],
      },
    ],
  },
  {
    slug: "echo-portfolio",
    name: "ECHO Portfolio",
    year: "2025",
    tagline: "Earlier TypeScript Portfolio Experiment",
    summary:
      "Earlier personal portfolio build exploring TypeScript component architecture and interactive layout ideas.",
    category: "Engineering",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "TypeScript · Web",
    stack: ["TypeScript", "React", "CSS"],
    githubUrl: "https://github.com/Varshith0105/ECHO-PORTFOLIO",
    highlights: [
      "Early portfolio design & layout iteration",
      "Modular React + TypeScript component experiments",
      "Paved the way for the current editorial portfolio architecture",
    ],
    caseStudySections: [
      {
        title: "01. Context",
        content:
          "An earlier iteration of my personal developer portfolio exploring component composition, project cards, and responsive styling in TypeScript.",
      },
      {
        title: "02. Evolution",
        content:
          "Lessons from ECHO Portfolio around visual restraint, typography hierarchy, and multi-page clarity directly informed the current editorial portfolio.",
        bullets: [
          "Component Reuse: Tested modular section and project card abstractions",
          "Visual Iteration: Refined toward minimalist editorial typography",
        ],
      },
    ],
  },
  {
    slug: "varshith-portfolio",
    name: "Varshith Portfolio",
    year: "2026",
    tagline: "Minimalist Editorial Portfolio (This Site)",
    summary:
      "Six-page minimalist editorial portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion.",
    category: "Engineering",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Next.js 15 · Framer Motion",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/Varshith0105/Varshith-Portfolio",
    highlights: [
      "Editorial typography, command palette (⌘K), and custom route transitions",
      "64+ statically generated routes with full SEO, sitemap, and Resend contact API",
      "Warm paper aesthetic (#f5f1ea) with sliding hero interactions and masonry photo journal",
    ],
    caseStudySections: [
      {
        title: "01. Design Philosophy",
        content:
          "Built around a restrained warm editorial aesthetic—prioritising typography, generous whitespace, sharp hairline borders, and purposeful motion over generic developer templates.",
      },
      {
        title: "02. Technical Implementation",
        content:
          "Engineered with Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Zod-validated API routes.",
        bullets: [
          "Navigation & Search: Sticky header with live IST clock and keyboard-accessible ⌘K command palette",
          "Content & Media: 32+ project case studies, Lab pipeline walkthroughs, Writing articles, and Life photo journal",
          "Contact Backend: Next.js Route Handler integrated with Resend and Zod validation",
        ],
      },
    ],
  },
  {
    slug: "varshith0105-profile",
    name: "Varshith0105 Profile",
    year: "2026",
    tagline: "GitHub Profile & Showcase Page",
    summary:
      "Custom HTML/CSS GitHub profile and developer landing page repository.",
    category: "Engineering",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "HTML · Profile",
    stack: ["HTML", "CSS"],
    githubUrl: "https://github.com/Varshith0105/Varshith0105",
    highlights: [
      "GitHub profile README & static showcase",
      "Summarises core AI/ML focus areas, stack, and featured repositories",
      "Clean, fast-loading markup",
    ],
    caseStudySections: [
      {
        title: "01. Overview",
        content:
          "Special GitHub profile repository powering my GitHub landing page, highlighting current AI/ML projects, technical stack, and contact links.",
      },
      {
        title: "02. Structure",
        content:
          "Maintains concise, scannable markdown and HTML blocks so visitors can immediately jump to flagship repositories.",
        bullets: [
          "Profile Entrypoint: Serves as the first impression on github.com/Varshith0105",
          "Direct Links: Connects to KshetraIQ, WealthPilot AI, AgentForge, and MailMind AI",
        ],
      },
    ],
  },
  {
    slug: "deepskilling-java-fse",
    name: "Deepskilling Java FSE",
    year: "2025",
    tagline: "Java Full-Stack Engineering Modules",
    summary:
      "Comprehensive full-stack engineering repository covering Core Java, OOP, Spring Boot, SQL, and web integration.",
    category: "Engineering",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Java · Spring · SQL",
    stack: ["Java", "Spring Boot", "SQL", "OOP"],
    githubUrl: "https://github.com/Varshith0105/Deepskilling-java-fse",
    highlights: [
      "Hands-on Java backend and database engineering exercises",
      "Covers OOP design patterns, Spring REST services, and SQL persistence",
      "Strengthened enterprise backend fundamentals used in Spring Boot builds",
    ],
    caseStudySections: [
      {
        title: "01. Engineering Scope",
        content:
          "Structured full-stack Java engineering repository strengthening backend architecture, object-oriented design, and relational database skills.",
      },
      {
        title: "02. Topics & Patterns Implemented",
        content:
          "Progresses from core Java data structures and design patterns to Spring Boot REST APIs and SQL integration.",
        bullets: [
          "Core Java & OOP: Clean class hierarchies, exception handling, and collections",
          "Backend & Data: Spring Boot service layers paired with relational SQL schemas",
        ],
      },
    ],
  },
  {
    slug: "forage-midas",
    name: "JPMorgan Midas Core Simulation",
    year: "2025",
    tagline: "Enterprise Financial Backend Integration",
    summary:
      "Backend software engineering implementation for the JPMorgan Chase & Co. Midas Core virtual job simulation.",
    category: "Engineering",
    visibility: "Public",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Java · Spring Boot · Forage",
    stack: ["Java", "Spring Boot", "REST APIs", "SQL"],
    githubUrl: "https://github.com/Varshith0105/forage-midas",
    highlights: [
      "Transaction ingestion, validation, and REST endpoint integration",
      "Completed as part of the JPMorgan Chase & Co. Software Engineering Job Simulation",
      "Verified with automated integration and unit test suites",
    ],
    caseStudySections: [
      {
        title: "01. Simulation Context",
        content:
          "Part of the JPMorgan Chase & Co. Software Engineering virtual experience, focused on integrating and validating financial transaction processing inside the Midas Core backend.",
      },
      {
        title: "02. Backend Implementation",
        content:
          "Implemented transaction handling, database persistence, and REST endpoints in Java and Spring Boot while passing verification checks.",
        bullets: [
          "Transaction Flow: Processes incoming financial records with strict validation",
          "API & Persistence: Exposes clean REST endpoints backed by relational storage",
        ],
      },
    ],
  },
  {
    slug: "langchain-fork",
    name: "LangChain (Fork & Study)",
    year: "2025",
    tagline: "The Agent Engineering Platform",
    summary:
      "Fork of langchain-ai/langchain used to study agent orchestration internals, runnable interfaces, and tool-calling abstractions.",
    category: "Open Source & Contributions",
    visibility: "Fork / Contribution",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Open Source · Python",
    stack: ["Python", "LangChain", "Agent Engineering"],
    githubUrl: "https://github.com/Varshith0105/langchain",
    highlights: [
      "Studying and experimenting with LangChain core agent abstractions",
      "Explores Runnable composition, message schemas, and tool bindings",
      "Directly supports architectural work in KshetraIQ and WealthPilot AI",
    ],
    caseStudySections: [
      {
        title: "01. Purpose of Fork",
        content:
          "Forked from langchain-ai/langchain to inspect production agent framework internals rather than treating orchestration libraries as black boxes.",
      },
      {
        title: "02. Architectural Insights",
        content:
          "Reading the source clarified how runnables, callbacks, retry policies, and tool schemas are composed under the hood.",
        bullets: [
          "Runnable Protocol: How streaming, batching, and async invocation compose uniformly",
          "Tool Schemas: How Python type hints translate into model-callable JSON schemas",
        ],
      },
    ],
  },
  {
    slug: "bitchat-android",
    name: "BitChat Android (Fork)",
    year: "2025",
    tagline: "Bluetooth Mesh Chat with IRC Vibes",
    summary:
      "Fork of dheerajn328/bitchat-android exploring peer-to-peer Bluetooth mesh messaging on Android in Kotlin.",
    category: "Open Source & Contributions",
    visibility: "Fork / Contribution",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Open Source · Kotlin",
    stack: ["Kotlin", "Android", "Bluetooth Mesh"],
    githubUrl: "https://github.com/Varshith0105/bitchat-android",
    highlights: [
      "Decentralised Bluetooth mesh chat exploration",
      "Studies offline peer-to-peer packet relay without central servers",
      "Written in Kotlin under GPL v3.0",
    ],
    caseStudySections: [
      {
        title: "01. Overview",
        content:
          "Forked from dheerajn328/bitchat-android to explore how decentralised mobile messaging works over Bluetooth Low Energy mesh networks without internet connectivity.",
      },
      {
        title: "02. Technical Interest",
        content:
          "Examines peer discovery, message hopping, and lightweight IRC-style channel UX in an Android Kotlin codebase.",
        bullets: [
          "Offline Mesh: Peer-to-peer message relay independent of cellular or Wi-Fi",
          "Android Kotlin: Clean mobile networking and permission handling patterns",
        ],
      },
    ],
  },
  {
    slug: "bnc-networks",
    name: "BNC Networks (Fork)",
    year: "2026",
    tagline: "Collaborative TypeScript Network Project",
    summary:
      "Forked from chandramoulibandaru02/bnc-networks to collaborate on TypeScript web architecture.",
    category: "Open Source & Contributions",
    visibility: "Fork / Contribution",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Contribution · TypeScript",
    stack: ["TypeScript", "Web Engineering"],
    githubUrl: "https://github.com/Varshith0105/bnc-networks",
    highlights: [
      "Collaborative TypeScript codebase contribution",
      "Practised multi-contributor Git branching and code review",
      "Clean frontend component and layout integration",
    ],
    caseStudySections: [
      {
        title: "01. Collaboration Context",
        content:
          "Forked from chandramoulibandaru02/bnc-networks to contribute and collaborate on a shared TypeScript web project.",
      },
      {
        title: "02. Engineering Workflow",
        content:
          "Applied clean feature branching, pull request reviews, and TypeScript component patterns across a shared repository.",
        bullets: [
          "Team Git Flow: Upstream syncing, clean diffs, and collaborative PRs",
          "TypeScript UI: Consistent component structure across pages",
        ],
      },
    ],
  },
  {
    slug: "first-contributions",
    name: "First Contributions",
    year: "2026",
    tagline: "Open Source Pull Request Workflow",
    summary:
      "Fork of firstcontributions/first-contributions practising standard open-source branching, commits, and pull request workflows.",
    category: "Open Source & Contributions",
    visibility: "Fork / Contribution",
    isCaseStudy: false,
    featured: false,
    metricBadge: "Open Source · Git",
    stack: ["Git", "GitHub", "Open Source"],
    githubUrl: "https://github.com/Varshith0105/first-contributions",
    highlights: [
      "Standard open-source PR contribution workflow",
      "Fork, branch, commit, and upstream pull request lifecycle",
      "Foundation for collaborative open-source development",
    ],
    caseStudySections: [
      {
        title: "01. Overview",
        content:
          "Forked from firstcontributions/first-contributions as part of practising clean, standard open-source Git and GitHub contribution workflows.",
      },
      {
        title: "02. Workflow Practised",
        content:
          "Covers repository forking, isolated feature branching, descriptive commit messages, and upstream pull request submission.",
        bullets: [
          "Git Discipline: Isolated branch changes without polluting main",
          "Upstream PRs: Standard open-source review and merge etiquette",
        ],
      },
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
