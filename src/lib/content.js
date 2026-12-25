export const EMAIL = "prashamsa35np@gmail.com";

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/frecklehead" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/prashamsa-aryal-07840224b/" },
  { label: "YouTube", href: "https://www.youtube.com/@afreck" },
  { label: "Medium", href: "https://medium.com/@prashamsaaryal" },
  { label: "X", href: "https://x.com/aryal_prashamsa" },
];

export const NAV = [
  { label: "Research", href: "#research" },
  { label: "AI", href: "#ai" },
  { label: "Projects", href: "#projects" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Writing", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const LATELY = [
  { title: "ANAIS scholarship", text: "Received a scholarship to the Annual Nepal AI School, run by NAAMII.", fill: "bg-pistachio" },
  { title: "AWS Certified Solutions Architect, Associate", text: "Certified in July 2026.", href: "/aws-solutions-architect-associate.pdf", link: "View certificate", fill: "bg-matcha" },
];

export const SIDE_LINKS = [
  { label: "prashade.art", href: "https://prashade.art", text: "a paint mixer" },
  { label: "espressyo.online", href: "https://espressyo.online", text: "a barista game" },
];

export const RESEARCH = [
  { picture: "speech", field: "Speech processing", title: "Target Speaker Extraction", text: "Isolating one person's voice from background noise and overlapping speech.", status: "In progress" },
  { picture: "video", field: "Media verification", title: "Evidence-Grounded Detection of Old Videos Reposted as New", text: "Tracing reposted footage back to its older source, with matching frames as evidence.", status: "In progress" },
  { picture: "network", field: "Network security", title: "Detecting Man-in-the-Middle Attacks in SDN with CNN+LSTM", text: "Scoring network flows with deep learning to spot and block an attacker.", status: "Accepted at IEEE TENCON", code: "https://github.com/frecklehead/model_dl" },
];

export const AI_PATH = [
  { label: "Foundations", title: "Built the algorithms by hand", text: "Regression, neural networks and clustering in pure Python and NumPy, to understand the maths underneath.", href: "https://github.com/frecklehead/ML-from-scratch", link: "ML from Scratch" },
  { label: "Training", title: "Samsung Innovation Campus", text: "Graduated from the Python and AI programme. My capstone, Sambridha Kisan, recommends crops and tracks market prices for farmers.", href: "https://github.com/frecklehead/SIC-AI-Project", link: "Sambridha Kisan" },
  { label: "Hackathons", title: "First place with LabSathi", text: "Retrieval-augmented AI agents guide students through simulated science experiments. It won Locus Hack-a-Week 2025.", href: "https://github.com/frecklehead/labsathi", link: "LabSathi" },
  { label: "Community", title: "Chairing IEEE Women in Engineering", text: "I lead the Pulchowk affinity group, running women-led outreach on AI and security." },
  { label: "Research", title: "Speech, video and networks", text: "Isolating voices, tracing reposted videos and detecting network attacks, with a paper accepted at IEEE TENCON.", href: "#research", link: "See the research" },
];

export const FEATURED = [
  {
    title: "LabSathi",
    kind: "Winner, Locus Hack-a-Week 2025",
    description:
      "Simulated Chemistry, Physics and Biology experiments for students without school labs. Retrieval-augmented AI agents give grounded feedback in real time as they work.",
    source: "https://github.com/frecklehead/labsathi",
    video: "kCKpnImUdPs",
    tags: ["Next.js", "RAG", "AI agents"],
    fill: "bg-forest text-cream",
  },
  {
    title: "Rakshya-Kawach",
    kind: "AI for women's safety",
    description:
      "Real-time self-defence feedback from pose estimation and LSTM motion recognition, shown in 3D. Includes SOS alerts, live location tracking and a therapist chatbot.",
    source: "https://github.com/frecklehead/rk",
    video: "AOAALfqe9D8",
    tags: ["TensorFlow.js", "PoseNet", "Three.js"],
    fill: "bg-blush text-ink",
  },
  {
    title: "EduPerks",
    kind: "Student discounts, verified by AI",
    description:
      "Students prove they're enrolled with a document scan and unlock discounts made for them. Businesses manage their offers from a partner dashboard.",
    source: "https://github.com/frecklehead/MBMC",
    video: "PxKP77-Op5g",
    tags: ["Next.js", "Tesseract.js", "Prisma", "PostgreSQL"],
    fill: "bg-pistachio text-ink",
  },
  {
    title: "Ambulance Booking",
    kind: "The nearest ambulance, on a map",
    description:
      "Find and book the closest available ambulance in an emergency, with hospital details, distance and estimated arrival time on an interactive map.",
    source: "https://github.com/frecklehead/Ambulance-booking-App",
    video: "xUPruoKC2LE",
    tags: ["Next.js", "Clerk", "Leaflet.js", "TypeScript"],
    fill: "bg-sage text-ink",
  },
];

export const MORE = [
  { title: "eSewa × WWF Hackathon", description: "A real-time AI system built and shipped over one weekend", source: "https://github.com/nocriteriaforaevaaaaa/EsewaXWWF", tags: "Flutter, Python, Docker" },
  { title: "Prepify", description: "An AI interview coach with speech, sentiment and voice-tone feedback", source: "https://github.com/frecklehead/Interview_master", video: "W_kAuqjCuyA", tags: "Firebase, Gemini API" },
  { title: "Sambridha Kisan", description: "Crop recommendations and market prices for farmers", source: "https://github.com/frecklehead/SIC-AI-Project", tags: "Django, machine learning" },
  { title: "ML from Scratch", description: "Regression, neural networks and clustering in plain Python", source: "https://github.com/frecklehead/ML-from-scratch", tags: "Python, NumPy" },
  { title: "Digit Recognizer", description: "Draw a number, and a model trained on MNIST guesses it", source: "https://github.com/frecklehead/Digit-Predictor-MNIST-", video: "hNLDad_hzcs", tags: "Django, machine learning" },
  { title: "Hamro Dokaan", description: "Online shops for small businesses, with direct messaging", source: "https://github.com/frecklehead/Online-Marketplace", video: "VtPlaFJdzNE", tags: "Django, real-time chat" },
  { title: "Eclipses", description: "A 3D flipbook that teaches kids about eclipses, for NASA Space Apps", source: "https://github.com/frecklehead/SpaceApps", tags: "Three.js, animation" },
  { title: "Movie Recommender", description: "What to watch next, picked from 10,000 movies", link: "https://x.com/aryal_prashamsa/status/1808559331392245829", tags: "Streamlit, Python" },
];

export const SKILLS = [
  { title: "AI & ML", hex: "#D9EE9B", dark: false, items: ["TensorFlow, Keras", "TensorFlow.js", "CNN, LSTM", "NLP", "RAG, LLM agents"] },
  { title: "Languages", hex: "#E3EDCB", dark: false, items: ["Python", "C, C++", "TypeScript", "JavaScript"] },
  { title: "Frontend", hex: "#BBD6A3", dark: false, items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Shadcn UI"] },
  { title: "Backend", hex: "#94BD9B", dark: false, items: ["Django", "FastAPI", "Node.js", "Express", "REST APIs"] },
  { title: "Data", hex: "#3F7A5A", dark: true, items: ["PostgreSQL", "MongoDB", "Firebase", "Prisma ORM", "Redis, MySQL"] },
  { title: "Systems", hex: "#17301F", dark: true, items: ["Mininet", "Ryu (SDN)", "Docker", "Git, Linux", "GCP"] },
];

export const WORK = [
  { when: "2025 to now", title: "Full-Stack Developer Intern", org: "Saubhagya Group" },
  { when: "2025 to now", title: "Chairperson", org: "IEEE Women in Engineering, Pulchowk" },
  { when: "2024 to 2025", title: "Webmaster", org: "IEEE Women in Engineering, Pulchowk", href: "https://edu.ieee.org/np-iep-wie/" },
  { when: "2022 to now", title: "Open source contributor", org: "15+ repositories", href: "https://github.com/frecklehead" },
];

export const MERGED = [
  { repo: "mozilla/neqo", text: "Made datagram sizes non-zero by type in Mozilla's Rust QUIC transport.", href: "https://github.com/mozilla/neqo/pull/4480" },
  { repo: "mealie-recipes/mealie", text: "Fixed the cookbook editor so it sorts cookbooks by their saved positions.", href: "https://github.com/mealie-recipes/mealie/pull/9398" },
];

export const CREDENTIALS = [
  "AWS Certified Solutions Architect, Associate",
  "Internet Engineering Fellow, APNIC Academy",
  "Python and AI Graduate, Samsung Innovation Campus",
];

export const WINS = [
  { year: "2026", title: "Paper accepted at IEEE TENCON", text: "Detecting man-in-the-middle attacks with deep learning." },
  { year: "2025", title: "Winner, Locus Hack-a-Week", text: "First place overall for LabSathi, our AI-powered virtual lab." },
  { year: "2024", title: "Rank 579 in the world, IEEEXtreme", text: "A 24-hour global programming competition." },
  { year: "2019", title: "Winner, Tokha Municipality Debate", text: "First place in the Democracy Day competition." },
];
