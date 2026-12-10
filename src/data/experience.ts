export interface CareerEntry {
  id: string;
  number: string;
  title: string;
  organisation: string;
  type: "Education" | "Leadership & Hackathons" | "Virtual Simulation" | "Certifications";
  period: string;
  location: string;
  summary: string;
  details: string[];
  tags: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: "Cloud & Architecture" | "Generative AI & ML" | "Enterprise" | "Simulation";
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const CAREER_CHAPTERS: CareerEntry[] = [
  {
    id: "vit-ap",
    number: "01",
    title: "B.Tech in Computer Science & Engineering (AI & ML)",
    organisation: "Vellore Institute Of Technology – AP",
    type: "Education",
    period: "Sep 2023 – Expected May 2027",
    location: "Amaravati, Andhra Pradesh",
    summary:
      "Undergraduate degree focused on Artificial Intelligence, Machine Learning, Deep Learning, and core Computer Science foundations.",
    details: [
      "Core CS coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Software Engineering.",
      "AI/ML specialisation covering Machine Learning, Deep Learning, NLP, CNNs, LSTMs, Transformers, Transfer Learning, and Model Evaluation.",
      "Built end-to-end applied AI systems across agriculture, quantitative wealth management, drug discovery, and developer tooling.",
    ],
    tags: ["B.Tech CSE", "AI & ML", "VIT-AP"],
  },
  {
    id: "leadership",
    number: "02",
    title: "Technical Clubs & National Hackathons",
    organisation: "IEI · GeeksforGeeks · Photon Club · Adobe · Amazon",
    type: "Leadership & Hackathons",
    period: "2023 – Present",
    location: "VIT-AP & National Initiatives",
    summary:
      "Active contributor and organiser across university technical chapters while competing in national engineering and AI programmes.",
    details: [
      "Held positions in university clubs including Institution of Engineers (India), GeeksforGeeks, and Photon Club.",
      "Contributed to technical workshops, peer mentoring, and campus coding competitions.",
      "Participated in Adobe Hackathon, Amazon ML Summer School, and UIDAI technology initiatives.",
    ],
    tags: ["IEI", "GeeksforGeeks", "Photon Club", "Adobe Hackathon", "Amazon Summer School"],
  },
  {
    id: "jpmorgan",
    number: "03",
    title: "Software Engineering Job Simulation",
    organisation: "JPMorgan Chase & Co. (Forage)",
    type: "Virtual Simulation",
    period: "Virtual Simulation",
    location: "Remote",
    summary:
      "Hands-on software engineering simulation working with financial data feeds, backend integration, and structured system debugging.",
    details: [
      "Completed Midas Core backend integration tasks, REST API workflows, and automated verification checks.",
      "Applied Java, Spring Boot, and clean software engineering practices to financial transaction pipelines.",
    ],
    tags: ["Software Engineering", "Java", "Spring Boot", "JPMorgan Simulation"],
  },
  {
    id: "tcs-genai",
    number: "04",
    title: "GenAI-Powered Data Analytics Job Simulation",
    organisation: "Tata Consultancy Services (TCS)",
    type: "Virtual Simulation",
    period: "January 2026",
    location: "Remote",
    summary:
      "Virtual experience applying Generative AI to exploratory data analysis, risk profiling, and decision-ready analytical reporting.",
    details: [
      "Conducted structured data exploration and predictive risk assessment on financial datasets.",
      "Designed GenAI-assisted analytical summaries translating model outputs into clear business recommendations.",
    ],
    tags: ["Generative AI", "Data Analytics", "Risk Profiling", "TCS Simulation"],
  },
  {
    id: "certifications",
    number: "05",
    title: "Cloud, Enterprise & AI Certifications",
    organisation: "AWS · ServiceNow · Oracle Cloud Infrastructure",
    type: "Certifications",
    period: "Verified Credentials",
    location: "Global",
    summary:
      "Industry-recognised certifications validating cloud architecture, enterprise platform administration, and generative AI engineering.",
    details: [
      "AWS Certified Solutions Architect – Associate (Amazon Web Services).",
      "ServiceNow Certified System Administrator (ServiceNow).",
      "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional (Oracle).",
      "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate (Oracle).",
    ],
    tags: ["AWS SAA", "ServiceNow CSA", "Oracle GenAI Pro", "Oracle AI Foundations"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    category: "Cloud & Architecture",
  },
  {
    title: "ServiceNow Certified System Administrator",
    issuer: "ServiceNow",
    category: "Enterprise",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    category: "Generative AI & ML",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    category: "Generative AI & ML",
  },
  {
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co.",
    category: "Simulation",
  },
  {
    title: "GenAI-Powered Data Analytics Job Simulation",
    issuer: "Tata Consultancy Services (TCS)",
    category: "Simulation",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "AI & Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "CNN",
      "LSTM",
      "Transformers",
      "Transfer Learning",
      "Model Evaluation",
    ],
  },
  {
    category: "Generative & Agentic AI",
    items: [
      "Generative AI",
      "LLMs",
      "Prompt Engineering",
      "RAG",
      "AI Agents",
      "Agentic AI",
      "LangChain",
      "LangGraph",
      "Hugging Face",
      "OpenAI API",
    ],
  },
  {
    category: "Programming & Databases",
    items: ["Python", "Java", "SQL", "TypeScript", "JavaScript", "Vector DB", "Chroma DB"],
  },
  {
    category: "Data Science",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "EDA",
      "Feature Engineering",
      "Statistical Analysis",
      "Predictive Modeling",
      "Data Visualization",
    ],
  },
  {
    category: "Frameworks & Deployment",
    items: ["PyTorch", "TensorFlow", "Keras", "FastAPI", "Flask", "Spring Boot", "Next.js", "React", "REST APIs", "Docker"],
  },
  {
    category: "Cloud, Tools & Core CS",
    items: ["AWS", "Git", "GitHub", "CI/CD", "Ollama", "DSA", "OOP", "DBMS", "Operating Systems", "Software Engineering"],
  },
];

export const CORE_PILLARS = [
  {
    title: "AI & Machine Learning",
    description:
      "Building and evaluating vision, tabular, and sequence models with PyTorch, Scikit-learn, CNNs, LSTMs, and LightGBM.",
  },
  {
    title: "Generative AI",
    description:
      "Designing grounded LLM applications, semantic search, RAG pipelines, and structured prompting workflows.",
  },
  {
    title: "Agentic AI",
    description:
      "Orchestrating stateful multi-agent graphs in LangGraph with deterministic constraints and tool-calling.",
  },
  {
    title: "Full-Stack Engineering",
    description:
      "Shipping end-to-end products with FastAPI and Spring Boot backends, Next.js/React interfaces, and clean APIs.",
  },
];
