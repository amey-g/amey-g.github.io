// The "model": a keyword router over the portfolio data. Every answer is written by hand, so nothing is made up.

import { experience, interests, places, profile, projects, type Entry } from "../data/content";

export type Project = (typeof projects)[number];
export type Interest = (typeof interests)[number];

export type Tool = { action: "Read" | "Searched"; target: string };

export type Block =
  | { type: "profile" }
  | { type: "timeline"; entries: Entry[] }
  | { type: "experience"; entry: Entry }
  | { type: "projects"; items: Project[] }
  | { type: "education" }
  | { type: "skills" }
  | { type: "interests"; items: Interest[] }
  | { type: "places"; highlight?: string }
  | { type: "contact" }
  | { type: "resume" };

export type Answer = { tools: Tool[]; text: string[]; blocks: Block[]; followUps: string[] };

const read = (file: string): Tool => ({ action: "Read", target: `data/${file}.ts` });
const searched = (query: string): Tool => ({ action: "Searched", target: `"${query}"` });

const job = (org: string) => experience.find((e) => e.org === org)!;
const project = (name: string) => projects.find((p) => p.name === name)!;
const interest = (name: string) => interests.find((i) => i.name === name)!;
const email = profile.socials.find((s) => s.label === "Email")!;

export const suggestions = [
  "What is Amey working on?",
  "Work history",
  "Shipped projects",
  "Tech stack",
  "Why hire Amey?",
  "Off the clock",
];

const answers = {
  about: (): Answer => ({
    tools: [read("profile"), read("experience")],
    text: [
      "Amey Gupta is a software engineer doing his **Master of Software Engineering** (Scalable Systems) at Carnegie Mellon, graduating in December 2026. He's currently building an ultrasonic-inspection platform with **Siemens Energy** for his capstone, after a summer at **Alstom** building AI-assisted diagnostics for autonomous trains.",
      "Before CMU he spent two years on fintech backends: **Amazon Pay** at Amazon in Bangalore, and the merchant analytics platform at **OneCard** in Pune.",
    ],
    blocks: [{ type: "profile" }],
    followUps: ["What is he working on now?", "Show me his projects", "Why hire Amey?"],
  }),

  now: (): Answer => ({
    tools: [read("experience"), searched("Present")],
    text: [
      "Right now Amey is in his final semester at **Carnegie Mellon** (graduating December 2026) and leading his capstone with **Siemens Energy**: an enterprise application that turns raw phased-array ultrasonic scans of turbine rotors into prioritized findings for engineers to review, with an ML anomaly-detection service behind it.",
    ],
    blocks: [{ type: "experience", entry: job("Siemens Energy") }],
    followUps: ["What did he do at Alstom?", "Tell me about Amazon", "What's he built on the side?"],
  }),

  experience: (): Answer => ({
    tools: [read("experience")],
    text: [
      "Amey has worked across energy, rail, payments and fintech. The short version: a capstone with **Siemens Energy** and an internship at **Alstom** during his Master's, and before that **Amazon** and **OneCard** as a full-time engineer. Tap any role for the details.",
    ],
    blocks: [{ type: "timeline", entries: experience }],
    followUps: ["Tell me about Amazon", "What did he do at Alstom?", "What's the Siemens capstone?"],
  }),

  projects: (): Answer => ({
    tools: [read("projects")],
    text: [
      "Here's what Amey has built, from LLM tooling and a chaos-tested microservices platform at CMU to a prize-winning Ethereum hackathon project.",
    ],
    blocks: [{ type: "projects", items: projects }],
    followUps: ["Tell me about Tartan Tickets", "What won at ETHIndia?", "What's his tech stack?"],
  }),

  education: (): Answer => ({
    tools: [read("education")],
    text: [
      "Amey is doing his **Master of Software Engineering** (Scalable Systems) at Carnegie Mellon's School of Computer Science, with a **4.1 GPA**, graduating in December 2026. Before that he earned a B.E. (Hons.) in Electronics & Instrumentation from **BITS Pilani**.",
    ],
    blocks: [{ type: "education" }],
    followUps: ["What is he working on now?", "Where has he lived?", "What's his tech stack?"],
  }),

  skills: (): Answer => ({
    tools: [read("skills")],
    text: [
      "Amey's core is backend and distributed systems in **Java**, **Python** and **Go**, plus the cloud, observability and testing tools to run them in production. Lately he's been going deep on AI tooling like RAG and LLM context management. Here's the full toolbox:",
    ],
    blocks: [{ type: "skills" }],
    followUps: ["How does he use AI?", "Tell me about his backend work", "Show me his projects"],
  }),

  ai: (): Answer => ({
    tools: [read("experience"), read("projects"), searched("LLM OR RAG OR PyTorch")],
    text: [
      "AI has been a big part of Amey's recent work. At **Alstom** he built a RAG pipeline with LangChain that correlates train-control shutdown logs with source code, cutting debugging effort by **74%**. At **Siemens Energy** he's integrating a PyTorch anomaly-detection service into the inspection platform.",
      "On the side, his **Context & Token Budget Manager** compresses and prunes LLM prompts to fit a token budget, improving response time by 20% on large-context prompts.",
    ],
    blocks: [
      { type: "timeline", entries: [job("Siemens Energy"), job("Alstom")] },
      { type: "projects", items: [project("Context & Token Budget Manager")] },
    ],
    followUps: ["What did he do at Alstom?", "Tell me about his backend work", "What's his tech stack?"],
  }),

  backend: (): Answer => ({
    tools: [read("experience"), read("projects"), searched("distributed systems")],
    text: [
      "Backend and distributed systems are Amey's home turf. At **Amazon** he kept Amazon Pay's payment services fast and fault-tolerant at **1M+ transactions a day**. At **OneCard** he built the ClickHouse analytics backend behind the merchant dashboard and cut worst-case latency by **87%**.",
      "At CMU he built **Tartan Tickets**, a microservices platform with full observability, hardened with chaos experiments and load tests.",
    ],
    blocks: [
      { type: "timeline", entries: [job("Amazon"), job("OneCard")] },
      { type: "projects", items: [project("Tartan Tickets")] },
    ],
    followUps: ["Tell me about Amazon", "Tell me about OneCard", "How does he use AI?"],
  }),

  hire: (): Answer => ({
    tools: [read("experience"), read("projects"), searched("impact")],
    text: [
      "A few reasons, straight from his track record:",
      "**He ships at scale.** Amazon Pay services handling 1M+ transactions a day, 27% faster after his work.",
      "**He moves the numbers.** 87% lower query latency at OneCard, 74% less debugging effort at Alstom, half the manual tickets at Amazon.",
      "**He bridges systems and AI.** RAG pipelines, anomaly detection and LLM context management, on top of solid distributed-systems fundamentals.",
      "**He owns things end to end.** From architecture specs and security docs to 9 on-call rotations for payment services.",
    ],
    blocks: [{ type: "profile" }, { type: "contact" }],
    followUps: ["Can I see his resume?", "Work history", "Show me his projects"],
  }),

  contact: (): Answer => ({
    tools: [read("contact")],
    text: [
      `The fastest way to reach Amey is email at [${email.href.replace("mailto:", "")}](${email.href}). He's also on LinkedIn and GitHub, and happy to chat about roles, projects, or anything on this site.`,
    ],
    blocks: [{ type: "contact" }],
    followUps: ["Can I see his resume?", "Why hire Amey?", "Off the clock"],
  }),

  availability: (): Answer => ({
    tools: [read("profile"), read("contact")],
    text: [
      "Amey graduates from Carnegie Mellon in December 2026. For roles, timelines and anything logistics, it's best to ask him directly: he reads every email.",
    ],
    blocks: [{ type: "contact" }],
    followUps: ["Can I see his resume?", "Why hire Amey?", "Work history"],
  }),

  resume: (): Answer => ({
    tools: [read("profile")],
    text: ["Here's Amey's latest resume. It covers his Master's at CMU, Siemens Energy, Alstom, Amazon and OneCard."],
    blocks: [{ type: "resume" }],
    followUps: ["Work history", "How do I reach him?", "Why hire Amey?"],
  }),

  interests: (): Answer => ({
    tools: [read("interests")],
    text: [
      "Off the clock, Amey quizzes (a lot), speedcubes, sketches, takes photos, and never says no to football or cricket. The fuel: chai, momos, and Sunday chole bhature.",
    ],
    blocks: [{ type: "interests", items: interests }],
    followUps: ["Where has he lived?", "What is he working on?", "How do I reach him?"],
  }),

  food: (): Answer => ({
    tools: [read("interests"), searched("food")],
    text: [
      "Amey hasn't gone on record about that one. What he will vouch for: momos, Sunday chole bhature, and a steady supply of chai.",
    ],
    blocks: [{ type: "interests", items: [interest("Food"), interest("Chai")] }],
    followUps: ["What else does he do for fun?", "Where has he lived?", "Show me his projects"],
  }),

  places: (): Answer => ({
    tools: [read("places")],
    text: [
      "Amey grew up in **New Delhi**, studied in the desert at **BITS Pilani**, worked in **Pune** and **Bangalore**, and now lives in **Pittsburgh**.",
    ],
    blocks: [{ type: "places" }],
    followUps: ["What did he study?", "Work history", "Off the clock"],
  }),

  greeting: (): Answer => ({
    tools: [],
    text: [
      "Hey! I'm AmeyGPT, a scripted guide to Amey's work. Ask me about his experience, projects, skills, or what he does for fun.",
    ],
    blocks: [],
    followUps: suggestions.slice(0, 3),
  }),

  thanks: (): Answer => ({
    tools: [],
    text: ["Anytime! Anything else you'd like to know about Amey?"],
    blocks: [],
    followUps: ["How do I reach him?", "Can I see his resume?", "Off the clock"],
  }),

  fallback: (): Answer => ({
    tools: [read("profile"), read("experience")],
    text: [
      "I'm scripted from Amey's portfolio, so I can only talk about his work, projects and life, and I don't have an answer for that one. Here's the short version instead:",
      "Amey is a software engineer finishing his **Master of Software Engineering** at Carnegie Mellon. He's building a capstone with **Siemens Energy**, interned at **Alstom**, and before that built payment and analytics backends at **Amazon** and **OneCard**.",
    ],
    blocks: [{ type: "profile" }],
    followUps: suggestions.slice(0, 3),
  }),
};

const companyBlurbs: Record<string, string> = {
  "Siemens Energy":
    "For his CMU capstone, Amey is building an enterprise platform with **Siemens Energy** that turns raw phased-array ultrasonic scans of turbine rotors into prioritized findings for engineers to review, with an ML anomaly-detection service behind it.",
  Alstom:
    "Over summer 2026, Amey interned at **Alstom** in Pittsburgh, building AI-assisted diagnostics for autonomous train control. His RAG pipeline cut engineering debugging effort by **74%**.",
  Amazon:
    "Amey spent over a year as an SDE at **Amazon** in Bangalore, working on **Amazon Pay**: high-throughput payment systems handling 1M+ transactions a day, where he cut latency by **27%**.",
  OneCard:
    "Amey's first full-time role was at **OneCard** in Pune, where he architected the analytics backend for the OneMerchant dashboard and cut worst-case query latency by **87%**.",
  "William O'Neil India":
    "In early 2023 Amey interned as a quantitative trader at **William O'Neil** in Bangalore, building and backtesting Python trading strategies.",
  Microsoft:
    "In summer 2022 Amey interned at **Microsoft** in Hyderabad with the Bing Travel Destinations team, building data pipelines over 50,000+ destinations.",
  "CSIR-CEERI":
    "In summer 2021 Amey was a research intern at **CSIR-CEERI**'s Embedded Vision & ML Lab, working on neural networks for texture classification.",
};

function companyAnswer(entry: Entry): Answer {
  return {
    tools: [searched(entry.org), read("experience")],
    text: [companyBlurbs[entry.org] ?? `Amey was a ${entry.role} at **${entry.org}**.`],
    blocks: [{ type: "experience", entry }],
    followUps: experience
      .filter((e) => e !== entry)
      .slice(0, 2)
      .map((e) => `Tell me about ${e.org}`)
      .concat("Why hire Amey?"),
  };
}

function projectAnswer(item: Project): Answer {
  return {
    tools: [searched(item.name), read("projects")],
    text: [`**${item.name}**: ${item.blurb}`],
    blocks: [{ type: "projects", items: [item] }],
    followUps: ["Show me all his projects", "What's his tech stack?", "Work history"],
  };
}

function placeAnswer(place: (typeof places)[number]): Answer {
  return {
    tools: [read("places"), searched(place.name)],
    text: [`**${place.name}**: ${place.caption}.`, answers.places().text[0]],
    blocks: [{ type: "places", highlight: place.id }],
    followUps: ["Work history", "What did he study?", "Off the clock"],
  };
}

type Topic = { terms: string[]; weight: number; answer: () => Answer };

const companyTerms: Record<string, string[]> = {
  "Siemens Energy": ["siemens", "capstone", "ultrasonic", "turbine"],
  Alstom: ["alstom", "train", "trains", "ratp", "railway"],
  Amazon: ["amazon", "amazon pay"],
  OneCard: ["onecard", "one card", "fpl", "onemerchant"],
  "William O'Neil India": ["william", "oneil", "o neil", "quant", "trading", "trader"],
  Microsoft: ["microsoft", "bing"],
  "CSIR-CEERI": ["csir", "ceeri"],
};

const projectTerms: Record<string, string[]> = {
  "Context & Token Budget Manager": ["token", "tokens", "token budget", "context manager", "prompt compression"],
  "Tartan Tickets": ["tartan", "ticket", "tickets", "ticketing"],
  "D3-Mandates": ["d3", "mandates", "ethindia", "ethereum", "web3", "blockchain", "crypto", "hackathon"],
  "Texture Classification Review": ["texture", "paper", "research"],
  "Tasker API": ["tasker", "task manager"],
  Chatri: ["chatri", "chat app"],
  Weatherly: ["weatherly", "weather"],
};

const placeTerms: Record<string, string[]> = {
  pittsburgh: ["pittsburgh"],
  pune: ["pune"],
  bangalore: ["bangalore", "bengaluru"],
  pilani: ["pilani"],
  delhi: ["delhi"],
};

const topics: Topic[] = [
  ...Object.entries(companyTerms).map(([org, terms]) => ({ terms, weight: 3, answer: () => companyAnswer(job(org)) })),
  ...Object.entries(projectTerms).map(([name, terms]) => ({
    terms,
    weight: 3,
    answer: () => projectAnswer(project(name)),
  })),
  ...Object.entries(placeTerms).map(([id, terms]) => ({
    terms,
    weight: 2,
    answer: () => placeAnswer(places.find((p) => p.id === id)!),
  })),
  { terms: ["pineapple", "pizza", "food", "eat", "momos", "momo", "chole", "bhature", "chai", "tea", "coffee", "cuisine"], weight: 3, answer: answers.food },
  { terms: ["cmu", "carnegie", "bits", "masters", "master", "mse", "degree", "gpa", "cgpa"], weight: 3, answer: answers.education },
  { terms: ["education", "study", "studied", "studying", "school", "college", "university", "coursework", "courses", "graduate", "graduating", "graduation"], weight: 2, answer: answers.education },
  { terms: ["resume", "cv"], weight: 3, answer: answers.resume },
  { terms: ["looking", "available", "availability", "open to", "full time", "fulltime", "opportunities", "opportunity", "relocate", "visa", "sponsorship", "start date", "salary"], weight: 3, answer: answers.availability },
  { terms: ["hire", "hiring", "fit", "strengths", "strength", "good at", "best at", "stand out", "recruit"], weight: 2, answer: answers.hire },
  { terms: ["ai", "llm", "llms", "rag", "langchain", "machine learning", "ml", "pytorch", "genai", "gen ai", "agents"], weight: 2, answer: answers.ai },
  { terms: ["backend", "back end", "distributed", "scalable", "scale", "scalability", "microservices", "systems"], weight: 2, answer: answers.backend },
  { terms: ["contact", "reach", "email", "mail", "connect", "linkedin", "github", "instagram", "socials", "touch", "message"], weight: 2, answer: answers.contact },
  { terms: ["hobby", "hobbies", "fun", "free time", "off the clock", "interests", "quiz", "quizzing", "cricket", "football", "soccer", "sketch", "sketching", "cube", "speedcubing", "rubik", "photography", "photos", "camera"], weight: 2, answer: answers.interests },
  { terms: ["live", "lived", "lives", "grew up", "grow up", "hometown", "from", "cities", "city", "based", "where"], weight: 1, answer: answers.places },
  { terms: ["working on", "building", "currently", "right now", "now", "these days", "lately", "current"], weight: 2, answer: answers.now },
  { terms: ["experience", "work history", "worked", "work", "jobs", "job", "career", "companies", "company", "employer", "internship", "internships", "intern", "roles"], weight: 1, answer: answers.experience },
  { terms: ["project", "projects", "built", "side", "shipped", "portfolio", "made", "apps"], weight: 1, answer: answers.projects },
  { terms: ["skills", "skill", "stack", "tech", "languages", "language", "tools", "frameworks", "technologies", "proficient"], weight: 1, answer: answers.skills },
  { terms: ["who", "about", "yourself", "introduce", "summary", "background", "tldr", "overview"], weight: 1, answer: answers.about },
  { terms: ["why"], weight: 1, answer: answers.hire },
];

const normalize = (q: string) =>
  ` ${q
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9+#]+/g, " ")
    .trim()} `;

const includes = (q: string, term: string) => q.includes(` ${term} `);

export function respond(question: string): Answer {
  const q = normalize(question);
  const wordCount = q.trim().split(" ").filter(Boolean).length;

  if (wordCount <= 3 && /^ (hi|hello|hey|hiya|yo|sup|namaste|hola|howdy|good (morning|afternoon|evening))\b/.test(q))
    return answers.greeting();
  if (/^ (thanks|thank you|thx|ty|cool|nice|great|awesome|perfect|ok|okay)\b/.test(q) && wordCount <= 4)
    return answers.thanks();

  let best: Topic | undefined;
  let bestScore = 0;
  for (const topic of topics) {
    const score = topic.terms.reduce(
      (sum, term) => (includes(q, term) ? sum + topic.weight * term.split(" ").length : sum),
      0,
    );
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  return best ? best.answer() : answers.fallback();
}
