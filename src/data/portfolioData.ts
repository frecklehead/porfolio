export interface Project {
  id: string;
  title: string;
  shortTitle?: string;
  description: string;
  explanation?: string;
  category: "AI & ML" | "Security & Systems" | "Full-Stack";
  featured?: boolean;
  badge?: string;
  metric?: string;
  sourceUrl?: string;
  liveUrl?: string;
  videoId?: string;
  schematicType?: "sdn" | "flutter-ai" | "agritech" | "ml-scratch" | "eclipses" | "recommender";
  tags: string[];
}

export interface SkillDomain {
  id: string;
  title: string;
  code: string;
  summary: string;
  skills: string[];
}

export interface Achievement {
  id: string;
  category: "Competitions" | "Research" | "Speaking";
  title: string;
  description: string;
  date: string;
  highlight: string;
}

export interface VolunteeringRole {
  id: string;
  title: string;
  organization: string;
  duration: string;
  location: string;
  description: string;
  impact: string;
  link?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  link: string;
  pubDate: string;
  readTime: string;
  tags: string[];
  image?: string;
  diagramType: "transformer" | "tuning" | "pipeline";
}

export interface AboutChapter {
  id: string;
  index: string;
  subtitle: string;
  title: string;
  command: string;
  image: string;
  imageCaption: string;
  isCircularPortrait?: boolean;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
}

export const PROFILE = {
  name: "Prashamsa Aryal",
  firstName: "Prashamsa",
  role: "AI & Full-Stack Engineer",
  status: "Final-year ECE · Open to Work",
  campus: "Pulchowk Campus",
  location: "Kathmandu, Nepal",
  coordinates: "27.7172° N, 85.3240° E",
  email: "prashamsa35np@gmail.com",
  phone: "+977-984739007",
  phoneHref: "tel:+977984739007",
  github: "https://github.com/frecklehead",
  githubHandle: "frecklehead",
  linkedin: "https://www.linkedin.com/in/prashamsa-aryal-07840224b/",
  youtube: "https://www.youtube.com/@afreck",
  medium: "https://medium.com/@prashamsaaryal",
  kaggle: "https://kaggle.com/prashamsaaryal",
  leetcode: "https://www.leetcode.com/frecklehead",
  twitter: "https://twitter.com/aryal_prashamsa",
  heroSummary:
    "Final-year Electronics & Communication Engineering student at Pulchowk Campus. I build and evaluate AI systems: network-security ML, retrieval-augmented learning tools, and real-time pose understanding · alongside full-stack web products.",
};

export const PROJECTS: Project[] = [
  {
    id: "sdn-mitm-detector",
    title: "Detecting Man-in-the-Middle Attacks in SDN with CNN+LSTM",
    shortTitle: "SDN MITM Detector (CNN+LSTM)",
    description:
      "Controller-level detector for ARP poisoning, SSL stripping, session hijacking and DNS hijacking in software-defined networks. A Ryu controller extracts 25 per-flow features and scores them with a CNN+LSTM, then blocks the attacker inline. Accepted at IEEE TENCON; live Mininet attacks were flagged within 5–20 seconds.",
    explanation:
      "How it works: a Ryu controller mirrors live OpenFlow statistics into a 25-feature flow vector, a trained CNN+LSTM scores the sequence for attack behaviour, and a mitigation rule is pushed back to Open vSwitch before the session is hijacked. I evaluated it on a Mininet testbed with four attack families and measured detection latency, false positives, and inline recovery.",
    category: "Security & Systems",
    featured: true,
    badge: "Accepted at IEEE TENCON",
    metric: "5–20s Inline Mitigation",
    sourceUrl: "https://github.com/frecklehead/model_dl",
    schematicType: "sdn",
    tags: ["Python", "Ryu", "Mininet", "Open vSwitch", "Keras", "CNN+LSTM", "Network Security"],
  },
  {
    id: "labsathi",
    title: "LabSathi – Virtual Science Labs with RAG Agents",
    description:
      "Winner, Locus Hack-a-Week 2025. Curriculum-aligned simulated Chemistry, Physics and Biology experiments for students without school labs. Retrieval-augmented AI agents give real-time, retrieval-grounded feedback during experiments and support self-paced learning.",
    explanation:
      "The lab workspace pairs interactive experiment simulations with a retrieval layer built from the school curriculum. When a student mixes the wrong chemical or misses a step, the agent retrieves the relevant concept, explains the mistake in context, and suggests the next safe action instead of simply revealing the answer.",
    category: "AI & ML",
    featured: true,
    badge: "1st Place · Locus Hack-a-Week 2025",
    metric: "RAG-Grounded Lab Tutor",
    sourceUrl: "https://github.com/frecklehead/labsathi",
    videoId: "kCKpnImUdPs",
    tags: ["Next.js", "RAG", "AI Agents", "Python", "EdTech", "Simulation"],
  },
  {
    id: "rakshya-kawach",
    title: "Rakshya-Kawach · AI for Women’s Safety",
    description:
      "PoseNet pose estimation plus LSTM motion recognition give real-time self-defense feedback, visualised in 3D with Three.js. Includes SOS alerts, live location tracking and an NLP therapist chatbot.",
    explanation:
      "The web app streams webcam keypoints from PoseNet into an LSTM that classifies defensive movements, then mirrors the predicted stance on a 3D avatar. Safety features sit around that core: one-tap SOS alerts, live location sharing, and a Gemini-powered therapist chatbot for post-incident support.",
    category: "AI & ML",
    featured: true,
    badge: "3D Pose + Motion AI",
    metric: "Real-Time PoseNet + LSTM",
    sourceUrl: "https://github.com/frecklehead/rk",
    videoId: "AOAALfqe9D8",
    tags: ["TensorFlow.js", "Three.js", "PoseNet", "LSTM", "NLP", "Gemini API"],
  },
  {
    id: "eduperks",
    title: "EduPerks – Student Discount Platform with OCR Verification",
    description:
      "EduPerks is a student-only benefits platform that verifies enrolled students using OCR and AI-powered document validation. Built with Next.js, Tesseract.js, Prisma, and PostgreSQL, it enables secure access to exclusive discounts while allowing businesses to confidently offer student-only deals through a partner dashboard.",
    explanation:
      "Students upload a college ID, Tesseract.js extracts the text, and a validation layer checks the document against expected institution and enrolment patterns before a partner can issue a discount. The partner dashboard tracks offers and redemptions, while Prisma and PostgreSQL keep verification records auditable.",
    category: "Full-Stack",
    badge: "AI Document Verification",
    sourceUrl: "https://github.com/frecklehead/MBMC",
    videoId: "PxKP77-Op5g",
    tags: [
      "Next.js",
      "Tesseract.js",
      "OCR",
      "Prisma ORM",
      "PostgreSQL",
      "AI Verification",
      "Student Platform",
    ],
  },
  {
    id: "esewa-wwf",
    title: "eSewa × WWF Hackathon · Real-Time AI System",
    description:
      "Built a real-time AI system for eSewa in a hackathon: a cross-platform Flutter app backed by a containerized Python service, shipped over a single weekend.",
    explanation:
      "The Flutter client sends a compact request to a Dockerised Python inference service, which returns a result in real time while keeping the mobile app responsive. We designed the API boundary, containerised the model service, and demoed the full flow at the end of the 48-hour build.",
    category: "AI & ML",
    badge: "48h Hackathon Build",
    sourceUrl: "https://github.com/nocriteriaforaevaaaaa/EsewaXWWF",
    schematicType: "flutter-ai",
    tags: ["Flutter", "Python", "Docker", "AI", "Hackathon"],
  },
  {
    id: "prepify",
    title: "Prepify · AI Interview Coach",
    description:
      "Gemini-powered interview coach with speech, sentiment and voice-tone feedback. It generates role-specific questions from a job description and scores each answer instantly.",
    explanation:
      "Prepify takes a job description, generates a role-specific question set, and captures spoken answers through the browser. Speech transcription, sentiment, and tone signals are combined into instant feedback, so the user can rehearse the next answer without waiting for a human interviewer.",
    category: "AI & ML",
    badge: "Speech & Sentiment AI",
    sourceUrl: "https://github.com/frecklehead/Interview_master",
    videoId: "W_kAuqjCuyA",
    tags: ["Firebase", "Gemini API", "Speech Recognition", "Sentiment Analysis", "AI"],
  },
  {
    id: "sambridha-kisan",
    title: "Sambridha Kisan – Crop Recommendation & Price Tracker",
    description:
      "Django platform that recommends crops and tracks market prices for farmers. Built through the Samsung Innovation Campus AI programme.",
    explanation:
      "The recommendation flow combines soil, season, and location inputs with a trained crop model, then pairs the result with market-price views so a farmer can compare expected yield against current demand. It was built end-to-end in Django during Samsung Innovation Campus.",
    category: "AI & ML",
    badge: "Samsung Innovation Campus",
    sourceUrl: "https://github.com/frecklehead/SIC-AI-Project",
    schematicType: "agritech",
    tags: ["Django", "Python", "Machine Learning", "AgriTech"],
  },
  {
    id: "ambulance-booking",
    title: "Ambulance Booking System",
    description:
      "A real-time ambulance booking and tracking system that connects patients with nearby ambulances during emergencies. Features include live location tracking, shortest route calculation, and priority-based dispatch system.",
    category: "Full-Stack",
    badge: "Emergency Geo-Dispatch",
    sourceUrl: "https://github.com/frecklehead/Ambulance-booking-App",
    videoId: "xUPruoKC2LE",
    tags: ["Next.js", "Clerk", "Leaflet.js", "Shadcn", "TypeScript"],
  },
  {
    id: "ml-from-scratch",
    title: "ML from Scratch",
    description:
      "Created core algorithms from scratch including Linear Regression, Logistic Regression, Neural Networks, and clustering algorithms. Implemented with pure Python and NumPy to deeply understand the mathematical foundations of machine learning.",
    category: "AI & ML",
    badge: "Pure NumPy Foundations",
    sourceUrl: "https://github.com/frecklehead/ML-from-scratch",
    schematicType: "ml-scratch",
    tags: ["Machine Learning", "Algorithms", "Python", "NumPy"],
  },
  {
    id: "digit-recognizer",
    title: "Digit-Recognizer",
    description:
      "This Django project provides an interactive web application that allows users to draw digits on a canvas and receive an instant prediction powered by a machine learning model trained on the MNIST dataset.",
    category: "AI & ML",
    liveUrl: "https://x.com/aryal_prashamsa/status/1801974728418050056",
    sourceUrl: "https://github.com/frecklehead/Digit-Predictor-MNIST-",
    videoId: "hNLDad_hzcs",
    tags: ["Django", "Machine Learning", "Canvas API"],
  },
  {
    id: "hamro-dokaan",
    title: "Hamro Dokaan",
    description:
      "A Django-based web application enabling small business owners to launch their own e-commerce storefront with direct customer communication via real-time messaging.",
    category: "Full-Stack",
    sourceUrl: "https://github.com/frecklehead/Online-Marketplace",
    videoId: "VtPlaFJdzNE",
    tags: ["Django", "E-commerce", "Real-time Chat"],
  },
  {
    id: "eclipses",
    title: "Eclipses · 3D Interactive Astronomy App",
    description:
      "A Three.js web app with interactive 3D animations explaining eclipses for young learners, where I engineered the frontend experience and custom flipbook animation system.",
    category: "Full-Stack",
    badge: "NASA Space Apps",
    sourceUrl: "https://github.com/frecklehead/SpaceApps",
    schematicType: "eclipses",
    tags: ["Three.js", "Animation", "Educational"],
  },
  {
    id: "movie-recommender",
    title: "Movie Recommender App",
    description:
      "Recommends what to watch next across a 10,000-movie dataset using Streamlit. Features collaborative filtering and content-based recommendation pipelines with an intuitive interface.",
    category: "AI & ML",
    liveUrl: "https://x.com/aryal_prashamsa/status/1808559331392245829",
    schematicType: "recommender",
    tags: ["Streamlit", "Recommendation System", "Data Science", "Python"],
  },
  {
    id: "phone-base",
    title: "Phone Base · A Small Utility for Everyday Life",
    description:
      "A mobile-first product experiment shaped around quick actions, clear information, and the tiny details that make a useful tool feel calm to use.",
    category: "Full-Stack",
    badge: "Mobile Product",
    metric: "Designed for real people",
    tags: ["React", "Mobile UX", "TypeScript", "Product Design"],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: "languages",
    title: "Languages",
    code: "SYS.01",
    summary: "Core systems, scientific computing, and strongly typed web development.",
    skills: ["Python", "C/C++", "TypeScript", "JavaScript"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    code: "SYS.02",
    summary: "Sequence models, real-time pose estimation, OCR, and retrieval-grounded agents.",
    skills: [
      "TensorFlow",
      "Keras",
      "TensorFlow.js",
      "CNN/LSTM",
      "NLP",
      "RAG & LLM agents (Gemini)",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    code: "SYS.03",
    summary: "Responsive interfaces, 3D web visualization, and purposeful motion architecture.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Shadcn UI"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    code: "SYS.04",
    summary: "Containerized Python inference services, REST architectures, and auth workflows.",
    skills: ["Django", "FastAPI", "Node.js", "Express", "REST APIs", "Authentication"],
  },
  {
    id: "databases",
    title: "Data & Persistence",
    code: "SYS.05",
    summary: "Relational modeling, type-safe ORMs, real-time sync, and low-latency caching.",
    skills: ["PostgreSQL", "MongoDB", "Firebase", "Prisma ORM", "Redis", "MySQL"],
  },
  {
    id: "systems",
    title: "Systems, SDN & DevOps",
    code: "SYS.06",
    summary: "Software-defined networking testbeds, packet-flow inspection, and cloud delivery.",
    skills: ["Mininet", "Ryu (SDN)", "Docker", "Git", "GCP", "Linux"],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "locus-2025",
    category: "Competitions",
    title: "Winner · Locus Hack-a-Week 2025",
    description:
      "First place for LabSathi, an AI-powered virtual laboratory that brings guided science experiments to rural students.",
    date: "2025",
    highlight: "1st Place Overall",
  },
  {
    id: "tencon-2026",
    category: "Research",
    title: "Paper Accepted at IEEE TENCON",
    description:
      "“Detecting Man-in-the-Middle Attacks in SDN with CNN+LSTM” · a controller-level detector that also blocks the attacker inline.",
    date: "2026",
    highlight: "Peer-Reviewed Publication",
  },
  {
    id: "ieeextreme-2024",
    category: "Competitions",
    title: "IEEE Xtreme 24-Hour Programming Competition",
    description: "Ranked 579 globally in the IEEE Xtreme 24-hour programming challenge.",
    date: "2024",
    highlight: "Global Rank #579",
  },
  {
    id: "debate-2019",
    category: "Speaking",
    title: "Tokha Municipality Debate Competition Winner",
    description: "Won the debate competition organised by Tokha Municipality on Democracy Day.",
    date: "2019",
    highlight: "1st Place Speaker",
  },
];

export const VOLUNTEERING: VolunteeringRole[] = [
  {
    id: "wie-chair",
    title: "Chairperson",
    organization: "IEEE Women in Engineering, Pulchowk Affinity Group",
    duration: "2025 – Present",
    location: "Pulchowk Campus, Nepal",
    description:
      "Lead women-led outreach programmes on AI systems and cybersecurity, plus workshops and technical events for the chapter.",
    impact: "Women-led AI & security outreach",
  },
  {
    id: "wie-webmaster",
    title: "Webmaster",
    organization: "IEEE Women in Engineering, Pulchowk Affinity Group",
    duration: "June 2024 – 2025",
    location: "Pulchowk Campus, Nepal",
    description:
      "Built and maintained the chapter website and contributed to CYBERSHIKSHIT, a security-literacy programme for middle schoolers.",
    impact: "CYBERSHIKSHIT",
    link: "https://edu.ieee.org/np-iep-wie/",
  },
  {
    id: "open-source",
    title: "Open Source Contributor",
    organization: "Open Source Community",
    duration: "2022 – Present",
    location: "Remote",
    description:
      "Contributing to open-source repositories across web and Python ecosystems · shipping bug fixes, feature enhancements, and documentation improvements.",
    impact: "15+ repositories contributed",
    link: "https://github.com/frecklehead",
  },
];

export const OPEN_SOURCE_CONTRIBUTIONS = [
  {
    repository: "mealie-recipes/mealie",
    description: "Fixed the cookbook editor so it sorts cookbooks by their saved positions.",
    number: 9398,
    url: "https://github.com/mealie-recipes/mealie/pull/9398",
  },
  {
    repository: "mozilla/neqo",
    description: "Made datagram sizes non-zero by type in Mozilla’s Rust QUIC transport. Zero-length datagrams now return an error instead of panicking.",
    number: 4480,
    url: "https://github.com/mozilla/neqo/pull/4480",
  },
];

export const CREDENTIALS = [
  {
    role: "Full-Stack Developer Intern",
    org: "Saubhagya Group",
    detail: "6-month industry engineering internship",
  },
  {
    role: "B.E. Electronics & Communication",
    org: "IOE, Pulchowk Campus",
    detail: "Final-year undergraduate researcher",
  },
  {
    role: "Python & AI Graduate",
    org: "Samsung Innovation Campus",
    detail: "Applied ML & AgriTech capstone",
  },
  {
    role: "Internet Engineering Fellow",
    org: "APNIC Academy",
    detail: "Asia Pacific network & routing systems",
  },
  {
    role: "Student Ambassador",
    org: "Technology Community",
    detail: "Representing student builders through events and outreach",
  },
  {
    role: "AWS Certified Solutions Architect – Associate",
    org: "Amazon Web Services",
    detail: "Cloud architecture, security, and resilient systems",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "understanding-transformers",
    title: "Understanding Transformers: Attention, Positional Encoding & Multi-Head Mechanics",
    excerpt:
      "Breaking down “Attention Is All You Need” step by step · why parallel token processing replaced recurrence, how sinusoidal positional vectors preserve word order, and implementing Multi-Head Attention in PyTorch.",
    link: "https://medium.com/@prashamsaaryal/understanding-transformers-d52b4a68abec",
    pubDate: "Jan 2, 2026",
    readTime: "7 min read",
    tags: ["Deep Learning", "Transformers", "PyTorch", "AI"],
    image: "https://cdn-images-1.medium.com/max/963/0*dTSwSyvmvnV4CGYj.png",
    diagramType: "transformer",
  },
  {
    id: "hyperparameter-tuning",
    title: "Hyperparameter Tuning: Controlling How Machine Learning Models Learn",
    excerpt:
      "An engineering walkthrough on tuning learning rates, estimator counts, and regularization bounds to systematically improve generalization accuracy without overfitting.",
    link: "https://medium.com/@prashamsaaryal/hyperparameter-tuning-38346c406af2",
    pubDate: "Dec 5, 2025",
    readTime: "5 min read",
    tags: ["Machine Learning", "Optimization", "Model Evaluation"],
    image: "https://cdn-images-1.medium.com/max/1024/1*Smqg25Z1S1YyMabrTvHNxw.png",
    diagramType: "tuning",
  },
  {
    id: "learning-ml-foundations",
    title: "Field Notes on Machine Learning: Data Collection, Kaggle Pipelines & Standardization",
    excerpt:
      "Documenting early ML foundations · automating dataset ingestion via the Kaggle API, imputing missing values, and standardizing feature distributions in Python.",
    link: "https://medium.com/@prashamsaaryal/well-i-have-learning-machine-learning-these-days-77fbcccc937e",
    pubDate: "May 24, 2024",
    readTime: "4 min read",
    tags: ["Python", "Data Pipelines", "Machine Learning"],
    diagramType: "pipeline",
  },
];

export const ABOUT_CHAPTERS: AboutChapter[] = [
  {
    id: "whoami",
    index: "01",
    subtitle: "Get to know me",
    title: "Who Am I?",
    command: "Debug.green(whoAmI)",
    image: "/images/whoami.png",
    imageCaption: "Prashamsa Aryal · Kathmandu, Nepal",
    isCircularPortrait: true,
    paragraphs: [
      "I'm Prashamsa · a final-year Electronics & Communication Engineering student at Pulchowk Campus who builds and evaluates AI systems.",
      "My work sits between machine learning and full-stack engineering: network-security ML, retrieval-augmented learning tools, and real-time pose understanding.",
    ],
    highlights: [
      { label: "Focus", value: "Applied AI & Network Security" },
    ],
  },
  {
    id: "journey",
    index: "02",
    subtitle: "My Story",
    title: "The Journey",
    command: 'trace_route(origin="web_dev", target="sdn_ml")',
    image: "/images/o.jpeg",
    imageCaption: "From full-stack apps to inline SDN attack mitigation",
    paragraphs: [
      "I started in web development · weather apps and e-commerce storefronts · then got pulled into machine learning by a question I couldn't shake: how do you know when a network is lying to you?",
      "That became my research focus: a CNN+LSTM detector for man-in-the-middle attacks in software-defined networks, accepted at IEEE TENCON. Around the same time, LabSathi won Locus Hack-a-Week 2025, and I've been building AI tools with real users since.",
      "I've also interned for six months as a full-stack developer at Saubhagya Group, and completed Samsung Innovation Campus (Python & AI) and APNIC Academy's Asia Pacific Internet Engineering programme.",
      "These days I oscillate between research notebooks, Django and Next.js codebases, and far too many terminal tabs.",
    ],
    highlights: [
      { label: "Industry", value: "6-Mo Full-Stack Intern @ Saubhagya" },
      { label: "Fellowships", value: "Samsung SIC & APNIC Academy" },
    ],
  },
  {
    id: "beyond-tech",
    index: "03",
    subtitle: "Interests & Passions",
    title: "Beyond Tech",
    command: 'altitude.sample(region="Himalayas")',
    image: "/images/IMG_2578.JPG",
    imageCaption: "High-altitude trail exploration in Nepal",
    paragraphs: [
      "When I'm not wrestling with model weights or packet flows, you'll find me wandering mountain trails across Nepal.",
      "A lifelong generalist off the clock · bouncing between basketball courts and impromptu karaoke sessions, curious about everything and energized by good company.",
      "While shipping resilient code is at the core of what I do, stepping outdoors keeps my perspective sharp and grounded.",
    ],
    highlights: [
      { label: "Off-Screen", value: "Himalayan Trails & Basketball" },
      { label: "Home Base", value: "Kathmandu Valley, Nepal" },
    ],
  },
  {
    id: "vision",
    index: "04",
    subtitle: "Looking Ahead",
    title: "My Vision",
    command: 'roadmap.compile(horizon="next")',
    image: "/images/v.jpeg",
    imageCaption: "Building inspectable, accessible AI systems",
    paragraphs: [
      "I want to build AI systems that are useful, inspectable, and accessible · especially for students and communities who are usually the last to receive new learning and safety tools.",
      "That means continuing research in network security and applied ML, shipping full-stack products people genuinely rely on, and mentoring the next generation of women in engineering through IEEE WIE.",
    ],
    highlights: [
      { label: "North Star", value: "Inspectable & Accessible AI" },
      { label: "Availability", value: "Open to Engineering & Research Roles" },
    ],
  },
];
