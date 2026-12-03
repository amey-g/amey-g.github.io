// All site copy lives here. Fields marked TODO need confirming.

export const profile = {
  name: "Amey Gupta",
  firstName: "Amey",
  tagline: "Software engineer, grad student, and occasional speedcuber",
  email: "ameygpta@gmail.com",
  resume: "/files/Resume_Amey_Gupta.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/amey-g" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ameygupta/" },
    // TODO: replace with your Instagram handle
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Email", href: "mailto:ameygpta@gmail.com" },
  ],
};

export const stats = [
  { label: "Years in industry", value: "2+" },
  { label: "Daily txns at Amazon Pay", value: "1M+" },
  { label: "CMU GPA", value: "4.1" },
];

export const services = [
  {
    icon: "server",
    title: "Distributed systems",
    text: "High-throughput, fault-tolerant backends, like the Amazon Pay services handling 1M+ transactions a day.",
  },
  {
    icon: "sparkles",
    title: "AI & LLM tooling",
    text: "RAG pipelines, anomaly detection and LLM context management that hold up in production.",
  },
  {
    icon: "database",
    title: "Data engineering",
    text: "Schemas, pipelines and analytical queries that turn raw data into fast answers.",
  },
  {
    icon: "app",
    title: "Full-stack products",
    text: "React frontends on well-tested APIs, observable and load-tested from day one.",
  },
];

export const highlights = [
  {
    value: "1M+",
    label: "daily transactions",
    org: "Amazon",
    detail:
      "Amey engineered and maintained the high-throughput, fault-tolerant systems behind Amazon Pay transaction processing, sustaining 1M+ daily transactions and cutting latency by 27% through concurrency, batching, and caching.",
  },
  {
    value: "87%",
    label: "lower worst-case latency",
    org: "OneCard",
    detail:
      "He architected the analytical backend for OneCard's OneMerchant dashboard with Java Micronaut and ClickHouse, designing schemas and aggregation queries that cut worst-case latency by 87%.",
  },
  {
    value: "74%",
    label: "less debugging effort",
    org: "Alstom",
    detail:
      "His Python diagnostics service for autonomous train control shutdown logs, backed by a LangChain RAG pipeline, automated root-cause analysis and cut engineering debugging effort by 74%.",
  },
  {
    value: "50%",
    label: "fewer manual tickets",
    org: "Amazon",
    detail:
      "He designed an event-driven failure detection and recovery microservice on AWS Step Functions that halved manual ticket volume and cut engineer intervention hours by 40%.",
  },
  {
    value: "4.1",
    label: "GPA at Carnegie Mellon",
    org: "CMU",
    detail:
      "Amey is doing his Master of Software Engineering (Scalable Systems) at Carnegie Mellon's School of Computer Science, graduating in December 2026.",
  },
];

// height is per logo so wordmarks of different shapes look the same visual size
export const workplaces = [
  { name: "Siemens Energy", logo: "/logos/siemens-energy.svg", height: 30 },
  { name: "Alstom", logo: "/logos/alstom.svg", height: 30 },
  { name: "Amazon", logo: "/logos/amazon.svg", height: 28 },
  { name: "OneCard", logo: "/logos/onecard.png", height: 38 },
  { name: "Microsoft", logo: "/logos/microsoft.svg", height: 24 },
  { name: "William O'Neil", logo: "/logos/william-oneil.png", height: 27 },
];

export const facts = [
  { label: "Name", value: "Amey Gupta" },
  { label: "School", value: "Carnegie Mellon University" },
  { label: "Program", value: "Master of Software Engineering, Scalable Systems" },
  { label: "Now", value: "Capstone with Siemens Energy" },
  { label: "Previously", value: "Alstom, Amazon, OneCard" },
  { label: "Based in", value: "Pittsburgh, PA" },
];

export const bio = [
  "Hi! I'm Amey, a software engineer doing my Master of Software Engineering (Scalable Systems) at Carnegie Mellon, graduating in December 2026. Right now I'm building an ultrasonic-inspection platform with Siemens Energy for my capstone, after a summer at Alstom building AI-assisted diagnostics for autonomous train control.",
  "Before CMU I spent two years shipping backend systems in fintech: at Amazon, on the high-throughput services behind Amazon Pay, and before that at OneCard, building the analytics backend for their merchant dashboard. I like systems that are fast, observable, and boring in the best way, and lately I've been spending a lot of time where distributed systems meet LLMs.",
  "I grew up in Delhi, studied in the desert at BITS Pilani, worked in Pune and Bangalore, and now call Pittsburgh home. Away from the keyboard I quiz, speedcube, sketch, take photos, and never say no to football or cricket.",
];

export type Entry = {
  org: string;
  role: string;
  period?: string;
  location?: string;
  href?: string;
  points?: string[];
  tags?: string[];
};

export const education: Entry[] = [
  {
    org: "Carnegie Mellon University",
    role: "Master of Software Engineering, Scalable Systems",
    period: "Aug 2025 – Dec 2026",
    location: "Pittsburgh, PA",
    href: "https://www.cmu.edu/",
    points: [
      "School of Computer Science. GPA 4.1/4.0.",
      "Coursework: Software Architecture, Data Intensive Systems, API Design, DevSecOps, Design Patterns, Agile Methods, Quality Assurance, Machine Learning.",
    ],
  },
  {
    org: "BITS Pilani",
    role: "B.E. (Hons.) Electronics & Instrumentation",
    period: "Jul 2019 – Jul 2023",
    location: "Pilani, Rajasthan",
    href: "https://www.bits-pilani.ac.in/",
    points: [
      "CGPA 8.18/10.",
      "Coursework: Data Structures & Algorithms, Object Oriented Programming, Operating Systems, Discrete Mathematics, Probability & Statistics, Linear Algebra, Combinatorial Mathematics, Microprocessors & Interfacing, Internet of Things.",
    ],
  },
];

export const experience: Entry[] = [
  {
    org: "Siemens Energy",
    role: "Software Engineer (Capstone)",
    period: "Aug 2026 – Present",
    location: "Pittsburgh, PA",
    points: [
      "Architecting an enterprise application that ingests raw phased-array ultrasonic data from Olympus/Evident systems, with processing pipelines, SQL schema design, and REST APIs serving prioritized turbine rotor findings to a review UI and reporting dashboards.",
      "Integrating an ML anomaly detection service (Python, PyTorch, signal processing), and owning the architecture specification, cybersecurity documentation, user guides, and deployment plan for handover to NDE operational teams.",
    ],
    tags: ["Python", "PyTorch", "SQL", "REST APIs", "Signal Processing"],
  },
  {
    org: "Alstom",
    role: "Software Engineering Intern",
    period: "May 2026 – Aug 2026",
    location: "Pittsburgh, PA",
    points: [
      "Architected a Python diagnostics service for autonomous train control shutdown logs, automating root-cause analysis and report generation and cutting engineering debugging effort by 74%.",
      "Built a modular RAG log-processing pipeline with LangChain and a vector-embedding index that correlates source-code context with runtime shutdown traces, surfacing probable failure paths in RATP train control workflows while strictly isolating proprietary code.",
      "Turned complex shutdown events into structured, actionable diagnostics with recommended fixes, reducing manual investigation and mean-time-to-resolution.",
    ],
    tags: ["Python", "LangChain", "RAG", "Vector Embeddings"],
  },
  {
    org: "Amazon",
    role: "Software Development Engineer",
    period: "Jun 2024 – Aug 2025",
    location: "Bangalore, India",
    points: [
      "Engineered and maintained high-throughput, fault-tolerant distributed systems for Amazon Pay transaction processing, sustaining 1M+ daily transactions and cutting latency 27% through concurrency, batching, and caching.",
      "Designed an event-driven failure detection and recovery microservice on AWS Step Functions with structured logging and alerting, halving manual ticket volume and cutting engineer intervention hours by 40%.",
      "Shipped a context-aware ranking service and its React storefront end-to-end for Amazon Pay store personalization, with offer-based scoring and geospatial filtering, increasing MAU by 15%.",
      "Resolved critical production incidents across 9 on-call rotations, driving root-cause analysis and code hardening across security- and compliance-sensitive payment microservices.",
    ],
    tags: ["AWS Step Functions", "Distributed Systems", "Microservices", "React"],
  },
  {
    org: "OneCard",
    role: "Backend Software Engineer",
    period: "Jun 2023 – May 2024",
    location: "Pune, India",
    points: [
      "Architected the analytical backend powering the OneMerchant dashboard with Java Micronaut and ClickHouse, designing schemas and aggregation queries that cut worst-case latency by 87%.",
      "Built RESTful microservices secured with JWT and OAuth2 (AWS Cognito) exposing low-latency merchant analytics endpoints, backed by precomputed aggregations and an automated test suite.",
      "Engineered the data processing and serving layer behind a predictive analytics engine (sales forecasting, K-means segmentation) over high-dimensional transaction data.",
    ],
    tags: ["Java", "Micronaut", "ClickHouse", "AWS Cognito", "OAuth2"],
  },
  {
    org: "William O'Neil India",
    role: "Quantitative Trader Intern",
    period: "Jan 2023 – Jun 2023",
    location: "Bangalore, India",
    points: [
      "Researched and built time-efficient Python algorithms for trading strategies based on RSI, Bollinger Bands, MACD, SMA, EMA and CCI.",
      "Wrote, backtested and deployed several index-beating strategies.",
    ],
    tags: ["Python", "Backtesting", "Quant"],
  },
  {
    org: "Microsoft",
    role: "Software Engineer Intern",
    period: "May 2022 – Jul 2022",
    location: "Hyderabad, India",
    points: [
      "Worked with the Bing Travel Destinations team, building HitApps on the UHRS crowdsourcing platform to gather data on 50,000+ destinations.",
      "Built data-processing pipelines to filter spam and low-quality responses, reaching 98.76% coverage with 100% precision for top destinations.",
    ],
    tags: ["Data Processing", "UHRS", "Crowdsourcing"],
  },
  {
    org: "CSIR-CEERI",
    role: "Research Intern",
    period: "May 2021 – Jul 2021",
    location: "Chennai, India",
    points: [
      "Researched neural networks with Gabor filters and wavelet transforms for texture classification at the Embedded Vision & ML Lab, improving state-of-the-art accuracy by ~1%.",
    ],
    tags: ["Deep Learning", "Computer Vision"],
  },
];

export const projects = [
  {
    name: "Context & Token Budget Manager",
    slug: "ctx-budget",
    category: "AI",
    blurb:
      "A prompt compression layer for LLMs that cuts input tokens without hurting quality, with a token-budget-aware context manager that ranks and prunes retrieved content by relevance. Improved response time by 20% on large-context prompts.",
    tags: ["LLMs", "RAG", "Python"],
    links: [],
  },
  {
    name: "Tartan Tickets",
    category: "Full-stack",
    blurb:
      "A full-stack event-ticketing platform on microservices: React/TypeScript frontend, Node auth, ticket and payment services behind an API gateway, and PostgreSQL. Hardened with Prometheus, Grafana, Loki and Tempo observability, SLO alerting, Toxiproxy chaos experiments and k6 load tests.",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "Grafana", "k6"],
    links: [],
  },
  {
    name: "D3-Mandates",
    category: "Web3",
    blurb:
      "An automation protocol for systematic investing on Ethereum: pick a basket of assets and schedule recurring transactions without signing each one. Won prizes from Arbitrum and Scroll zkEVM at ETHIndia'23.",
    tags: ["Solidity", "Next.js", "TypeScript", "Postgres", "Biconomy SDK"],
    links: [
      { label: "Code", href: "https://github.com/akashvana/d3-mandates" },
      { label: "Devfolio", href: "https://devfolio.co/projects/dmandates-17ff" },
    ],
    award: "ETHIndia'23 prize winner",
  },
  {
    name: "Texture Classification Review",
    slug: "texture-review",
    category: "Research",
    blurb:
      "Research paper comparing machine learning and deep learning techniques for texture classification, using a Gabor filter and discrete wavelet transform based feature extractor.",
    tags: ["Research", "Deep Learning", "Python"],
    links: [],
  },
  {
    name: "Tasker API",
    category: "Backend",
    blurb:
      "A REST API for a multi-user task manager with full CRUD, JWT-authenticated routes, file uploads and account management.",
    tags: ["Node.js", "Express", "MongoDB", "JWT"],
    links: [{ label: "Code", href: "https://github.com/amey-g/task-manager-api" }],
  },
  {
    name: "Chatri",
    category: "Full-stack",
    blurb:
      "A room-based anonymous chat app with live location sharing and a profanity filter that blocks abusive messages.",
    tags: ["Node.js", "Socket.IO", "Express"],
    links: [{ label: "Code", href: "https://github.com/amey-g/chat-app" }],
  },
  {
    name: "Weatherly",
    category: "Full-stack",
    blurb: "Type in any place and get a real-time weather report, powered by the Weatherstack API.",
    tags: ["Node.js", "Express", "Weatherstack API"],
    links: [{ label: "Code", href: "https://github.com/amey-g/weather-app" }],
  },
];

export const skills = [
  { group: "Languages", items: ["Java", "Python", "C++", "Go", "JavaScript", "TypeScript", "SQL"] },
  { group: "Backend & Web", items: ["Spring Boot", "Micronaut", "Flask", "Node.js", "React", "Socket.IO", "REST APIs"] },
  { group: "Data", items: ["PostgreSQL", "ClickHouse", "Redis", "MongoDB", "Apache Kafka"] },
  {
    group: "AI / ML",
    items: ["PyTorch", "scikit-learn", "NumPy", "Pandas", "LangChain", "RAG", "Vector Embeddings", "Anomaly Detection"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Ansible", "SonarQube"],
  },
  {
    group: "Observability & Testing",
    items: ["Prometheus", "Grafana", "Loki", "Tempo", "k6", "JUnit", "Vitest", "Playwright"],
  },
];

export const interests = [
  { name: "Speedcubing", image: "/scene/cube.webp", note: "Always one more solve." },
  { name: "Sketching", image: "/scene/sketchbook.webp", note: "Bridges, buildings, and doodled cubes." },
  { name: "Football", image: "/scene/football.webp", note: "Never says no to a kickabout." },
  { name: "Quizzing", image: "/scene/quiz-buzzer.webp", note: "Quick on the buzzer, quicker to pounce." },
  { name: "Cricket", image: "/scene/cricket-bat.webp", note: "Gully rules, one tip one hand." },
  { name: "Photography", image: "/scene/camera.webp", note: "Chasing light across three cities." },
  { name: "Food", image: "/scene/momos.webp", note: "Momos and Sunday chole bhature, no debate." },
  { name: "Chai", image: "/scene/mug.webp", note: "Fuel for every late-night debug." },
];

export const places = [
  { id: "pittsburgh", name: "Pittsburgh", caption: "Now: MSE at CMU", years: "2025 – now" },
  { id: "bangalore", name: "Bangalore", caption: "Amazon Pay at Amazon", years: "2024 – 2025" },
  { id: "pune", name: "Pune", caption: "Backend at OneCard", years: "2023 – 2024" },
  { id: "pilani", name: "Pilani", caption: "Four years at BITS", years: "2019 – 2023" },
  { id: "delhi", name: "New Delhi", caption: "Hometown", years: "Where I grew up" },
];
