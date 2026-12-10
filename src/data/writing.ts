export type WritingCategory =
  | "All"
  | "AI & Machine Learning"
  | "Generative AI"
  | "Agentic AI"
  | "Software Engineering"
  | "Research"
  | "Tutorials"
  | "Personal Reflections";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  code?: {
    language: string;
    snippet: string;
  };
}

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: Exclude<WritingCategory, "All">;
  date: string;
  readingTime: string;
  tags: string[];
  published: boolean;
  repoUrl?: string;
  sections: ArticleSection[];
}

export const WRITING_CATEGORIES: WritingCategory[] = [
  "All",
  "AI & Machine Learning",
  "Generative AI",
  "Agentic AI",
  "Software Engineering",
  "Research",
  "Tutorials",
  "Personal Reflections",
];

export const ARTICLES: Article[] = [
  {
    slug: "llm-inference-engineering-tokens-providers-and-structured-vision",
    title:
      "LLM Inference Engineering: Tokens, Multi-Provider Abstraction, Local Models & Structured Vision",
    subtitle:
      "Practical engineering notes on making measurable LLM requests, budgeting tokens and context, routing across cloud and Ollama, and validating multimodal outputs.",
    description:
      "How to treat LLM calls as reliable software primitives—reasoning about token economics, provider-agnostic interfaces, local inference with Ollama, and Pydantic-validated structured vision outputs.",
    category: "Generative AI",
    date: "Engineering Note",
    readingTime: "8 min read",
    tags: ["LLMs", "Tokens", "Ollama", "Pydantic", "Multimodal", "Embeddings"],
    published: true,
    repoUrl: "https://github.com/Varshith0105/genai-work",
    sections: [
      {
        id: "measurable-requests",
        heading: "1. Making Safe, Measurable LLM Requests",
        paragraphs: [
          "Working with language models in production starts with treating every inference call like a measurable network boundary rather than magic. A single request carries explicit parameters: model identifier, temperature, max output tokens, streaming configuration, and timeout handling.",
          "Streaming responses improve perceived latency for user-facing interfaces, while non-streaming calls with explicit token caps keep batch pipelines predictable. Tracking prompt tokens, completion tokens, and wall-clock latency per call makes cost and performance regressions immediately visible.",
        ],
      },
      {
        id: "tokens-and-context",
        heading: "2. Tokens, Cost, Context Windows & Embeddings",
        paragraphs: [
          "Models do not read characters or words—they operate on subword tokens. Understanding tokenisation directly impacts both cost and reliability: verbose system instructions, unpruned conversation history, and raw JSON payloads quickly consume context budgets.",
          "Choosing the right model for a task means matching capability against latency and token pricing. Lightweight models handle classification, extraction, and routing well, while frontier reasoning models are best reserved for complex synthesis. Alongside text generation, dense vector embeddings convert unstructured text into fixed-length numerical representations for semantic similarity and retrieval.",
        ],
      },
      {
        id: "provider-abstraction",
        heading: "3. Multi-Provider Abstraction & Local Models with Ollama",
        paragraphs: [
          "Hardcoding a single proprietary SDK across an entire codebase creates unnecessary lock-in. A thin provider-abstraction layer—normalising message roles, model names, and error handling—lets an application switch cleanly between OpenAI, Gemini, Groq, and local open-weight models.",
          "Running local models via Ollama shifts the trade-off toward privacy, zero per-token API cost, and offline availability. The key constraint is hardware memory and quantisation: smaller quantized models perform reliably when given focused, single-step prompts and strict output schemas.",
        ],
        code: {
          language: "python",
          snippet: `from pydantic import BaseModel, Field

class ExtractionResult(BaseModel):
    summary: str = Field(description="Concise 1-2 sentence summary")
    entities: list[str] = Field(default_factory=list)
    confidence: float = Field(ge=0.0, le=1.0)`,
        },
      },
      {
        id: "structured-vision",
        heading: "4. Multimodal Vision & Schema-Validated Outputs",
        paragraphs: [
          "When passing images into vision-capable models, free-form prose responses are fragile to parse downstream. Combining multimodal inputs with Pydantic schema validation forces the model to return typed fields, lists, and bounded numeric scores.",
          "Validating every response at the boundary turns probabilistic model output into deterministic data structures that downstream UI components and databases can safely consume.",
        ],
      },
    ],
  },
  {
    slug: "prompt-engineering-as-software-interfaces",
    title:
      "Prompt Engineering as Software Interfaces: Contracts, Reasoning, Evaluation & Injection Defense",
    subtitle:
      "Designing prompts as versioned, testable interfaces backed by golden datasets, rubric-based evaluation, and defensive boundaries.",
    description:
      "Moving beyond ad-hoc prompt tweaking: structuring system/user contracts, reasoning strategies, Jinja templates, automated golden-set evaluation, and prompt-injection defense.",
    category: "AI & Machine Learning",
    date: "Engineering Note",
    readingTime: "7 min read",
    tags: ["Prompt Engineering", "Evaluation", "Security", "Jinja", "Testing"],
    published: true,
    repoUrl: "https://github.com/Varshith0105/genai-work",
    sections: [
      {
        id: "prompt-anatomy",
        heading: "1. Prompt Anatomy & Explicit Contracts",
        paragraphs: [
          "A reliable prompt behaves like an API contract. Separating system instructions (persona, rules, constraints, refusal boundaries) from user inputs and few-shot examples prevents instructions from drifting as inputs vary.",
          "Specifying exact output formats—whether strict JSON schemas, XML-style delimiter tags, or Markdown sections—eliminates ambiguity and reduces post-processing failures.",
        ],
      },
      {
        id: "reasoning-and-templates",
        heading: "2. Reasoning Strategies & Versioned Templates",
        paragraphs: [
          "Complex analytical tasks benefit from structured reasoning steps: decomposing a problem, checking constraints, and only then emitting the final answer. Rather than concatenating raw strings inside application logic, storing prompts as versioned templates (using Jinja2 and explicit delimiter tags) keeps prompt changes reviewable in Git.",
        ],
        code: {
          language: "python",
          snippet: `PROMPT_TEMPLATE = """
<role>You are a strict technical evaluator.</role>
<rubric>{{ rubric }}</rubric>
<input>{{ user_submission }}</input>
Return valid JSON matching EvaluationSchema.
"""`,
        },
      },
      {
        id: "golden-evaluation",
        heading: "3. Evaluating Prompts with Golden Datasets & Rubrics",
        paragraphs: [
          "You cannot improve what you only eyeball. Building a small golden dataset of representative inputs—including edge cases and known failure modes—allows automated regression testing whenever a prompt or model version changes.",
          "Pairing deterministic checks (valid JSON, required keys, length bounds) with LLM-as-a-judge rubric scoring surfaces subtle quality regressions before they reach users.",
        ],
      },
      {
        id: "defensive-prompting",
        heading: "4. Defending Against Prompt Injection",
        paragraphs: [
          "Untrusted user text or retrieved documents can contain adversarial instructions attempting to override system rules or exfiltrate hidden context. Defensive prompting treats untrusted content as data inside explicit delimiters, reinforces instruction hierarchy, and pairs prompt boundaries with output validation and least-privilege tool permissions.",
        ],
      },
    ],
  },
  {
    slug: "stateful-llm-applications-memory-tools-and-agentic-abstractions",
    title:
      "Stateful LLM Applications: Conversation Memory, Tool-Calling Lifecycles & Agentic Abstractions",
    subtitle:
      "Managing conversation state without blowing context budgets, executing deterministic tool loops, and understanding what agent frameworks abstract.",
    description:
      "An architectural breakdown of conversation memory strategies, tool-calling execution loops, and how LangChain and LangGraph map onto raw model protocols.",
    category: "Agentic AI",
    date: "Engineering Note",
    readingTime: "7 min read",
    tags: ["Agentic AI", "Memory", "Tool Calling", "LangChain", "LangGraph"],
    published: true,
    repoUrl: "https://github.com/Varshith0105/genai-agents-course",
    sections: [
      {
        id: "conversation-memory",
        heading: "1. Conversation State, Sliding Windows & Summarisation",
        paragraphs: [
          "LLMs are stateless across HTTP calls—every turn must re-supply relevant history. Sending the entire transcript indefinitely hits context limits and degrades attention over earlier instructions.",
          "Practical memory management combines a sliding window of recent turns with periodic rolling summarisation of older context, preserving key user constraints and decisions while keeping token usage bounded.",
        ],
      },
      {
        id: "tool-calling-lifecycle",
        heading: "2. The Tool-Calling Lifecycle",
        paragraphs: [
          "Tool calling turns a language model from a text generator into an orchestrator. The model never executes code directly; instead, it emits a structured tool-call request (function name + JSON arguments). The host application validates the arguments, executes the deterministic function, and feeds the observation back into the model's message history.",
          "Bounding maximum iterations, handling tool errors gracefully, and enforcing human-in-the-loop approval for high-impact actions keeps autonomous loops safe and predictable.",
        ],
        code: {
          language: "python",
          snippet: `while step < max_steps:
    response = model.invoke(messages, tools=registered_tools)
    if not response.tool_calls:
        return response.content
    for call in response.tool_calls:
        observation = execute_validated_tool(call.name, call.args)
        messages.append(tool_message(call.id, observation))
    step += 1`,
        },
      },
      {
        id: "framework-abstractions",
        heading: "3. Understanding Framework Abstractions Without Losing the Protocol",
        paragraphs: [
          "Frameworks like LangChain and LangGraph accelerate development by standardising runnables, prompt templates, tool bindings, and stateful agent graphs. However, debugging production failures requires understanding the underlying wire protocol: message arrays, tool schemas, state transitions, and token accounting.",
          "When you treat agentic workflows as explicit state machines—with typed state, clear transition rules, and deterministic validation gates—frameworks become clean leverage rather than opaque black boxes.",
        ],
      },
    ],
  },
];

export const PUBLISHED_ARTICLES = ARTICLES.filter((a) => a.published);
