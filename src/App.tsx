import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
  Play,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Mascot, { MASCOT_LOOKS, type MascotLook } from "./components/Mascot";
import MyArtPage from "./components/MyArtPage";
import PaintBrushTransition from "./components/PaintBrushTransition";
import {
  ABOUT_CHAPTERS,
  ACHIEVEMENTS,
  BLOG_POSTS,
  CREDENTIALS,
  PROFILE,
  PROJECTS,
  SKILL_DOMAINS,
  VOLUNTEERING,
  type Project,
} from "./data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const SCENE_LINES: Record<string, string[]> = {
  hero: ["Hi, I'm Pra. That's me in the video.", "Scroll down — there is a lot to see."],
  about: ["The human behind the terminal.", "Still loyal to #00FF00."],
  work: ["I show up for the community.", "IEEE WIE, open source, and lots of workshops."],
  projects: ["These are my favourite builds.", "Tap through to GitHub or a demo video."],
  skills: ["My toolbox.", "Systems, ML, and full-stack on one page."],
  writing: ["I write to learn out loud.", "Medium posts are linked below."],
  wins: ["Some wins I am proud of.", "And some people who made them possible."],
  art: ["Off the clock.", "Trails, photographs, and good light."],
  contact: ["Got a project or role? Let's talk.", "Click my email to copy it."],
  "sdn-mitm-detector": [
    "My 10Con research paper.",
    "25 per-flow features scored by CNN+LSTM.",
    "Attacks are blocked inline.",
  ],
  labsathi: ["This one won Locus Hack-a-Week 2025.", "RAG agents coach students through each lab."],
  "rakshya-kawach": [
    "Real-time PoseNet + LSTM safety coach.",
    "Now with 3D feedback and SOS alerts.",
  ],
  eduperks: ["Student discounts, without the fakes.", "OCR plus AI document checks."],
  prepify: ["This one interviews you.", "Speech, sentiment and tone feedback."],
  "esewa-wwf": ["Built in one hackathon weekend.", "Flutter + a containerised Python service."],
  "sambridha-kisan": ["Crop advice for farmers.", "Django, ML, and market price tracking."],
  more: ["Plenty more where those came from."],
};

type ProjectColumn =
  | { kind: "single"; project: Project }
  | { kind: "pair"; items: Project[] };

const SMALL_BOX_COLORS = [
  "bg-coral text-ink",
  "bg-gold text-ink",
  "bg-pink text-ink",
  "bg-lime text-ink",
  "bg-lav text-ink",
  "bg-butter text-ink",
];

function buildProjectColumns(projects: Project[]): ProjectColumn[] {
  const withVideo = projects.filter((p) => Boolean(p.videoId));
  const withoutVideo = projects.filter((p) => !p.videoId && p.id !== "sdn-mitm-detector");

  const pairs: ProjectColumn[] = [];
  for (let i = 0; i < withoutVideo.length; i += 2) {
    pairs.push({ kind: "pair", items: withoutVideo.slice(i, i + 2) });
  }

  const columns: ProjectColumn[] = [];
  let pairIdx = 0;
  withVideo.forEach((project, idx) => {
    columns.push({ kind: "single", project });
    if ((idx + 1) % 2 === 0 && pairIdx < pairs.length) {
      columns.push(pairs[pairIdx++]);
    }
  });
  while (pairIdx < pairs.length) {
    columns.push(pairs[pairIdx++]);
  }
  return columns;
}

const PROJECT_COLUMNS = buildProjectColumns(PROJECTS);

const SKILL_ORDER = ["ai-ml", "languages", "frontend", "backend", "databases", "systems"] as const;

const SKILL_VIDEOS: Record<string, string> = {
  "ai-ml": "/videos/skills/ai-ml.mp4",
  languages: "/videos/skills/languages.mp4",
  frontend: "/videos/skills/frontend.mp4",
  backend: "/videos/skills/backend.mp4",
  databases: "/videos/skills/data.mp4",
  systems: "/videos/skills/system.mp4",
};

const ART_FRAMES = [
  {
    src: ABOUT_CHAPTERS[0].image,
    alt: ABOUT_CHAPTERS[0].imageCaption,
    label: "Self-portrait study",
    color: "bg-pink",
  },
  {
    src: ABOUT_CHAPTERS[1].image,
    alt: ABOUT_CHAPTERS[1].imageCaption,
    label: "Journey notes",
    color: "bg-lime",
  },
  {
    src: ABOUT_CHAPTERS[2].image,
    alt: ABOUT_CHAPTERS[2].imageCaption,
    label: "High-altitude light",
    color: "bg-gold",
  },
  {
    src: ABOUT_CHAPTERS[3].image,
    alt: ABOUT_CHAPTERS[3].imageCaption,
    label: "A quieter frame",
    color: "bg-butter",
  },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: PROFILE.github },
  { label: "LinkedIn", href: PROFILE.linkedin },
  { label: "YouTube", href: PROFILE.youtube },
  { label: "Medium", href: PROFILE.medium },
  { label: "X / Twitter", href: PROFILE.twitter },
];

function findProject(id: string) {
  return PROJECTS.find((project) => project.id === id);
}

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<number | null>(null);

  const [scene, setScene] = useState("hero");
  const [lineIdx, setLineIdx] = useState(0);
  const [tempLine, setTempLine] = useState<string | null>(null);
  const [spin, setSpin] = useState(false);
  const [dressOpen, setDressOpen] = useState(false);
  const [look, setLook] = useState<MascotLook>(MASCOT_LOOKS[0]);
  const [copied, setCopied] = useState(false);
  const [route, setRoute] = useState<"/" | "/my-art">(() =>
    typeof window !== "undefined" && window.location.pathname === "/my-art" ? "/my-art" : "/",
  );
  const [pendingRoute, setPendingRoute] = useState<"/" | "/my-art" | null>(null);
  const [brushActive, setBrushActive] = useState(false);
  const [activeVideo, setActiveVideo] = useState<{ title: string; videoId: string } | null>(null);
  const projectsScrollRef = useRef<HTMLDivElement>(null);
  const projectsPausedRef = useRef(false);
  const videoDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(window.location.pathname === "/my-art" ? "/my-art" : "/");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateWithBrush = (target: "/" | "/my-art") => {
    if (brushActive || route === target) return;
    setPendingRoute(target);
    setBrushActive(true);
  };

  const handleBrushCovered = () => {
    if (!pendingRoute) return;
    window.history.pushState({}, "", pendingRoute);
    setRoute(pendingRoute);
    window.scrollTo(0, 0);
  };

  const handleBrushComplete = () => {
    setBrushActive(false);
    setPendingRoute(null);
  };

  const say = (text: string, ms = 2600) => {
    setTempLine(text);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setTempLine(null), ms);
  };

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        const nextScene = visible?.target.getAttribute("data-scene");
        if (nextScene) setScene(nextScene);
      },
      { threshold: 0.3 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setLineIdx(0);
    const id = window.setInterval(() => setLineIdx((index) => index + 1), 3800);
    return () => window.clearInterval(id);
  }, [scene]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const startVideo = () => {
      void video.play().catch(() => {
        // Autoplay can be blocked by browser policy; the poster stays visible.
      });
    };

    startVideo();
    video.addEventListener("canplay", startVideo, { once: true });
    return () => video.removeEventListener("canplay", startVideo);
  }, []);

  useEffect(() => {
    const dialog = videoDialogRef.current;
    if (!dialog) return;
    if (activeVideo) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeVideo]);

  useEffect(() => {
    if (route !== "/") return;
    const scroller = projectsScrollRef.current;
    if (!scroller) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;

      if (!projectsPausedRef.current && !activeVideo) {
        const half = scroller.scrollWidth / 2;
        if (half > 0) {
          scroller.scrollLeft += dt * 0.055;
          if (scroller.scrollLeft >= half) {
            scroller.scrollLeft -= half;
          }
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [route, activeVideo]);

  useEffect(() => {
    if (route !== "/") return;
    const root = rootRef.current;
    if (!root) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReducedMotion = (prefersReduced: boolean) => {
      if (!prefersReduced) return;
      for (const el of root.querySelectorAll<HTMLVideoElement>("video[autoplay]")) {
        el.removeAttribute("autoplay");
        el.pause();
      }
    };

    syncReducedMotion(query.matches);
    const onChange = (event: MediaQueryListEvent) => syncReducedMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const dialog = videoDialogRef.current;
    if (!dialog) return;
    if (activeVideo) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeVideo]);

  useEffect(() => {
    if (route !== "/") return;
    const scroller = projectsScrollRef.current;
    if (!scroller) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 48);
      lastTime = now;

      if (!projectsPausedRef.current && !activeVideo) {
        const half = scroller.scrollWidth / 2;
        if (half > 0) {
          scroller.scrollLeft += dt * 0.055;
          if (scroller.scrollLeft >= half) {
            scroller.scrollLeft -= half;
          }
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [route, activeVideo]);

  useEffect(() => {
    if (route !== "/") return;
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-rise]", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.1,
      });

      gsap.from("[data-hero-media]", {
        y: 24,
        opacity: 0,
        scale: 0.96,
        rotate: -1.5,
        duration: 1.05,
        ease: "power3.out",
      });

      gsap.to("[data-hero-media]", {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 40,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(Array.from(group.children), {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: group,
            start: "top 84%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-art-supply]").forEach((item) => {
        const fromX = Number(item.dataset.fromX ?? 0);
        const fromY = Number(item.dataset.fromY ?? 0);
        const fromRotate = Number(item.dataset.rotate ?? 0);

        gsap.from(item, {
          x: fromX,
          y: fromY,
          rotation: fromRotate,
          scale: 0.82,
          opacity: 0,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#art-footer",
            start: "top 82%",
            once: true,
          },
        });
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [route]);

  const lines = SCENE_LINES[scene] ?? SCENE_LINES.hero;
  const activeLine = tempLine ?? lines[lineIdx % lines.length];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      say("Copied! Talk soon.", 2400);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const doTrick = () => {
    setSpin(true);
    say("Wheeeee!", 1400);
    window.setTimeout(() => setSpin(false), 900);
  };

  const orderedSkills = SKILL_ORDER.map((id) =>
    SKILL_DOMAINS.find((domain) => domain.id === id),
  ).filter((domain): domain is NonNullable<typeof domain> => Boolean(domain));

  const currentRole = CREDENTIALS[0];
  const sdnProject = findProject("sdn-mitm-detector");
  const about = ABOUT_CHAPTERS[0];

  if (route === "/my-art") {
    return (
      <>
        <PaintBrushTransition
          active={brushActive}
          onCovered={handleBrushCovered}
          onComplete={handleBrushComplete}
        />
        <MyArtPage onBack={() => navigateWithBrush("/")} />
      </>
    );
  }

  return (
    <div
      ref={rootRef}
      className="min-h-screen overflow-x-clip bg-cream font-sans text-ink selection:bg-maroon selection:text-lime"
    >
      <PaintBrushTransition
        active={brushActive}
        onCovered={handleBrushCovered}
        onComplete={handleBrushComplete}
      />
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-lime"
      >
        Skip to main content
      </a>

      <header
        id="home"
        data-scene="hero"
        className="scroll-mt-6 bg-[#b9e300] px-6 pb-16 pt-6 sm:px-8 sm:pb-20"
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-bold sm:justify-end sm:gap-x-7 sm:gap-y-2 sm:text-[15px]"
        >
          <a
            className="py-3 hover:underline hover:decoration-2 hover:underline-offset-4"
            href="#home"
          >
            Home
          </a>
          <a
            className="py-3 hover:underline hover:decoration-2 hover:underline-offset-4"
            href="#about"
          >
            About
          </a>
          <a
            className="py-3 hover:underline hover:decoration-2 hover:underline-offset-4"
            href="#work"
          >
            Work
          </a>
          <a
            className="py-3 hover:underline hover:decoration-2 hover:underline-offset-4"
            href="#projects"
          >
            Projects
          </a>
          <a
            className="py-3 hover:underline hover:decoration-2 hover:underline-offset-4"
            href="#skills"
          >
            Skills
          </a>
          <a
            className="py-3 hover:underline hover:decoration-2 hover:underline-offset-4"
            href="#writing"
          >
            Writing
          </a>
          <a
            href="#contact"
            className="rounded-full bg-ink px-5 py-2.5 text-cream transition-transform hover:-translate-y-0.5"
          >
            Contact →
          </a>
        </nav>

        <div className="mx-auto mt-6 grid max-w-[1260px] items-center gap-8 lg:grid-cols-1">
          <div
            data-hero-media
            className="relative w-full lg:col-start-1 lg:row-start-1 lg:w-[70%] lg:justify-self-start"
          >
            <div className="relative">
              <video
                ref={videoRef}
                width={1584}
                height={1122}
                className="aspect-[1584/1122] h-auto w-full bg-transparent object-contain"
                src="/videos/hero-portrait.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Hero animation by Prashamsa Aryal"
              />
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-6 lg:col-start-1 lg:row-start-1 lg:w-[54%] lg:justify-self-end">
            <span
              data-hero-rise
              className="font-code text-xs font-bold uppercase tracking-[0.16em] text-ink/70"
            >
              {PROFILE.status} · {PROFILE.location}
            </span>

            <h1
              data-hero-rise
              className="font-oswald text-[clamp(52px,8vw,108px)] font-semibold uppercase leading-[0.98] tracking-[-0.02em]"
            >
              Prashamsa Aryal
            </h1>

            <div
              data-hero-rise
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-code text-base font-bold sm:text-lg"
            >
              <span>Software Engineer · AI/ML Enthusiast</span>
              <span className="caret-blink" aria-hidden="true">
                |
              </span>
              <span className="text-forest" aria-hidden="true">
                ✦
              </span>
            </div>

            <p data-hero-rise className="max-w-[560px] text-[18px] leading-[1.65] sm:text-[21px]">
              Building useful software, exploring intelligent systems, and turning ideas into
              products people can actually use.
            </p>

            <div data-hero-rise className="flex flex-wrap items-center gap-3 font-bold">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-maroon px-6 py-3.5 text-cream transition-transform hover:-translate-y-0.5"
              >
                View my work
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink px-6 py-3 text-ink transition-colors hover:bg-ink hover:text-lime"
              >
                Let&apos;s connect
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center rounded-xl bg-ink px-4 py-3 text-lime transition-transform hover:-translate-y-0.5"
              >
                GitHub
              </a>
              <a
                href={PROFILE.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center rounded-xl bg-ink px-4 py-3 text-lime transition-transform hover:-translate-y-0.5"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section
          id="about"
          data-scene="about"
          className="scroll-mt-6 bg-gold px-6 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto flex max-w-[1120px] flex-col gap-10">
            <div data-reveal>
              <h2 className="font-wide text-[clamp(52px,7vw,84px)] font-black leading-none text-red-deep">
                About
              </h2>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
              <div
                data-reveal
                className="ink-shadow-sm mx-auto w-full max-w-[360px] overflow-hidden rounded-[24px] border-2 border-ink bg-paper"
              >
                <img
                  src="/images/whoami.png"
                  alt="Prashamsa Aryal"
                  width={360}
                  height={450}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              <div data-reveal className="max-w-[640px]">
                <div className="space-y-5 text-[18px] leading-[1.7] sm:text-[20px]">
                  {about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 grid gap-2 sm:grid-cols-2">
                  {CREDENTIALS.map((credential) => (
                    <div
                      key={credential.role}
                      className="rounded-2xl border-2 border-ink/20 bg-white/35 px-4 py-3"
                    >
                      <p className="font-code text-[10px] font-bold uppercase tracking-[0.12em] text-red-deep/80">
                        {credential.org}
                      </p>
                      <p className="mt-1 text-sm font-bold">{credential.role}</p>
                      <p className="mt-0.5 text-xs leading-snug text-ink/70">{credential.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="work"
          data-scene="work"
          className="scroll-mt-6 bg-[#ffb8d5] px-6 py-16 text-ink sm:px-8 sm:py-20"
        >
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <clipPath id="clover-clip" clipPathUnits="objectBoundingBox">
                <circle cx="0.33" cy="0.33" r="0.31" />
                <circle cx="0.67" cy="0.33" r="0.31" />
                <circle cx="0.33" cy="0.67" r="0.31" />
                <circle cx="0.67" cy="0.67" r="0.31" />
              </clipPath>
            </defs>
          </svg>

          <div className="mx-auto max-w-[1040px]">
            <div data-reveal>
              <h2 className="font-young text-[clamp(36px,5vw,56px)] leading-[1.1]">
                Work Experience <span aria-hidden="true">☺</span>
              </h2>
              <p className="mt-2 font-code text-xs font-bold uppercase tracking-[0.14em] text-ink/75">
                Where I show up &amp; build with the community
              </p>
            </div>

            <div className="mt-10 grid items-center gap-10 md:grid-cols-[290px_1fr] lg:grid-cols-[340px_1fr] lg:gap-16">
              <div data-reveal className="mx-auto w-[260px] sm:w-[300px] lg:w-[330px]">
                <img
                  src="/images/IMG_2578.JPG"
                  alt="Prashamsa Aryal"
                  width={330}
                  height={330}
                  style={{ clipPath: "url(#clover-clip)" }}
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div data-stagger className="divide-y-2 divide-dashed divide-ink/40 border-y-2 border-dashed border-ink/40">
                {[
                  {
                    title: "Saubhagya Group",
                    subtitle: `${currentRole.role} · 2025–present`,
                    href: PROFILE.linkedin,
                  },
                  ...VOLUNTEERING.map((role) => ({
                    title: `${role.organization} — ${role.title}`,
                    subtitle: `${role.duration} · ${role.impact}`,
                    href: role.link ?? PROFILE.linkedin,
                  })),
                ].map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-5 text-ink transition-transform hover:translate-x-1"
                  >
                    <div>
                      <h3 className="font-young text-[clamp(20px,2.6vw,26px)] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-ink/75">{item.subtitle}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xl transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          data-scene="projects"
          className="scroll-mt-6 bg-cream py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
            <div data-reveal className="relative flex items-center justify-center">
              <h2 className="w-full max-w-[560px] border-b border-ink/50 pb-3 text-center font-sans text-xs font-medium uppercase tracking-[0.26em] text-ink/85 sm:text-sm">
                See My Work
              </h2>

              <div className="hidden items-center gap-2 sm:absolute sm:right-0 sm:flex">
                <button
                  type="button"
                  aria-label="Scroll projects left"
                  onClick={() => {
                    projectsScrollRef.current?.scrollBy({ left: -360, behavior: "smooth" });
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/30 bg-paper text-ink transition-colors hover:bg-ink hover:text-cream"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll projects right"
                  onClick={() => {
                    projectsScrollRef.current?.scrollBy({ left: 360, behavior: "smooth" });
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/30 bg-paper text-ink transition-colors hover:bg-ink hover:text-cream"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={projectsScrollRef}
            onMouseEnter={() => {
              projectsPausedRef.current = true;
            }}
            onMouseLeave={() => {
              projectsPausedRef.current = false;
            }}
            onFocus={() => {
              projectsPausedRef.current = true;
            }}
            onBlur={() => {
              projectsPausedRef.current = false;
            }}
            className="mt-10 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex w-max gap-5 px-6 sm:px-8">
              {[...PROJECT_COLUMNS, ...PROJECT_COLUMNS].map((col, colIdx) => {
                if (col.kind === "single") {
                  const { project } = col;
                  return (
                    <article
                      key={`${project.id}-${colIdx}`}
                      data-scene={colIdx < PROJECT_COLUMNS.length ? project.id : undefined}
                      className="flex h-[440px] w-[300px] shrink-0 flex-col overflow-hidden rounded-[20px] border-2 border-ink bg-paper sm:w-[340px]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          project.videoId &&
                          setActiveVideo({ title: project.title, videoId: project.videoId })
                        }
                        aria-label={`Play demo video for ${project.title}`}
                        className="group relative h-[240px] w-full shrink-0 overflow-hidden bg-ink text-left"
                      >
                        <img
                          src={`https://img.youtube.com/vi/${project.videoId}/hqdefault.jpg`}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center bg-ink/15 transition-colors group-hover:bg-ink/25"
                        >
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink/80 text-paper shadow-lg transition-transform group-hover:scale-110">
                            <Play className="ml-0.5 h-5 w-5 fill-current" />
                          </span>
                        </span>
                        <span className="absolute left-3 top-3 rounded-full bg-lime px-2.5 py-1 font-code text-[10px] font-bold uppercase tracking-[0.08em] text-ink">
                          {project.badge ?? project.category}
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="line-clamp-1 font-young text-xl leading-tight">
                          {project.title.split(/\s+[–—]\s+/)[0]}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ink/75">
                          {project.description}
                        </p>
                        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                          <div className="flex flex-wrap gap-1">
                            {project.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-ink/25 px-2 py-0.5 text-[10px] font-bold text-ink/80"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            {project.sourceUrl && (
                              <a
                                href={project.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-cream hover:bg-maroon"
                              >
                                Code
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                            <a
                              href={`https://youtu.be/${project.videoId}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-ink px-3 py-1.5 text-xs font-bold text-ink hover:bg-lime"
                            >
                              YouTube
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <div
                    key={`pair-${colIdx}`}
                    className="flex h-[440px] w-[280px] shrink-0 flex-col gap-5 sm:w-[300px]"
                  >
                    {col.items.map((project, itemIdx) => (
                      <article
                        key={`${project.id}-${colIdx}`}
                        className={`flex flex-1 flex-col justify-between overflow-hidden rounded-[20px] border-2 border-ink p-5 ${
                          SMALL_BOX_COLORS[(colIdx + itemIdx) % SMALL_BOX_COLORS.length]
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-code text-[10px] font-bold uppercase tracking-[0.1em] opacity-75">
                              {project.category}
                            </span>
                            {(project.sourceUrl || project.liveUrl) && (
                              <a
                                href={project.sourceUrl ?? project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Open ${project.title}`}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink/30 hover:bg-ink hover:text-cream"
                              >
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                          <h3 className="mt-2 line-clamp-1 font-young text-lg leading-snug">
                            {project.title.split(/\s+[–—]\s+/)[0]}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed opacity-85">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1 pt-2">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-ink/30 px-2 py-0.5 text-[10px] font-bold"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="skills"
          data-scene="skills"
          className="scroll-mt-6 bg-lime px-6 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-[1120px]">
            <h2
              data-reveal
              className="max-w-[760px] font-young text-[clamp(40px,6vw,64px)] leading-[1.15]"
            >
              What I am
              <br />
              potentially good at <span aria-hidden="true">☺</span>
            </h2>

            <div data-stagger className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {orderedSkills.map((domain) => (
                <div key={domain.id} className="text-center">
                  <div className="ink-shadow-sm mx-auto mb-5 w-36 overflow-hidden rounded-[24px] border-2 border-ink bg-white sm:w-40">
                    <video
                      src={SKILL_VIDEOS[domain.id]}
                      width={792}
                      height={1122}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      {...({ loading: "lazy" } as Record<string, string>)}
                      aria-hidden="true"
                      className="block h-auto w-full object-cover"
                    />
                  </div>
                  <h3 className="rounded-full border-2 border-dashed border-ink bg-lav px-4 py-2.5 text-lg font-bold">
                    {domain.id === "ai-ml"
                      ? "AI & ML"
                      : domain.id === "systems"
                        ? "Systems & DevOps"
                        : domain.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed">{domain.skills.join(", ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-scene="sdn-mitm-detector" className="bg-paper px-6 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-[1120px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div data-reveal>
              <span className="inline-flex rounded-full border border-ink px-4 py-1.5 font-code text-[10px] font-bold uppercase tracking-[0.12em]">
                Research spotlight
              </span>
              <h2 className="mt-5 font-editorial text-[clamp(36px,5vw,56px)] leading-[1.08]">
                Detecting Man-in-the-Middle Attacks in SDN with CNN+LSTM
              </h2>

              <h3 className="mt-8 font-young text-2xl">01 &nbsp;Background</h3>
              <p className="mt-2 leading-[1.7]">
                ARP poisoning, SSL stripping, session hijacking, and DNS hijacking threaten
                software-defined networks.
              </p>

              <h3 className="mt-7 font-young text-2xl">02 &nbsp;Solution</h3>
              <p className="mt-2 max-w-[620px] leading-[1.7]">
                {sdnProject?.explanation ??
                  "A Ryu controller extracts 25 per-flow features, scores them with a CNN+LSTM and blocks the attacker inline."}
              </p>

              {sdnProject?.sourceUrl && (
                <a
                  href={sdnProject.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-bold text-cream transition-transform hover:-translate-y-0.5"
                >
                  View the code
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>

            <div data-reveal className="flex justify-center">
              <div className="ink-shadow-sm w-full max-w-[320px] rounded-[44px] border-[10px] border-ink bg-coral px-5 py-9 text-center font-bold">
                <div className="rounded-2xl bg-white p-4">Network flow</div>
                <div className="py-2 text-xl" aria-hidden="true">
                  ↓
                </div>
                <div className="rounded-2xl bg-white p-4">25 features (Ryu)</div>
                <div className="py-2 text-xl" aria-hidden="true">
                  ↓
                </div>
                <div className="rounded-2xl bg-white p-4">CNN + LSTM score</div>
                <div className="py-2 text-xl" aria-hidden="true">
                  ↓
                </div>
                <div className="rounded-2xl bg-ink p-4 text-lime">Attacker blocked</div>
                <p className="pt-4 text-sm">Live Mininet attacks flagged in 5–20 s</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="wins"
          data-scene="wins"
          className="scroll-mt-6 bg-[#fdb44f] px-6 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-[1120px]">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <h2 data-reveal className="font-editorial text-[clamp(52px,7vw,76px)] leading-none">
                Little Wins
              </h2>

              <video
                src="/videos/wins.mp4"
                width={1584}
                height={1122}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                {...({ loading: "lazy" } as Record<string, string>)}
                aria-hidden="true"
                className="aspect-[1584/1122] w-48 shrink-0 object-contain sm:w-60"
              />
            </div>

            <div data-stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ACHIEVEMENTS.map((achievement) => (
                <article key={achievement.id} className="rounded-[24px] bg-paper p-7">
                  <p className="font-oswald text-4xl leading-none">{achievement.date}</p>
                  <h3 className="mt-3 text-lg font-bold leading-snug">{achievement.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">
                    {achievement.description}
                  </p>
                  <p className="mt-4 font-code text-[10px] font-bold uppercase tracking-[0.12em] text-red-deep/80">
                    {achievement.highlight}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="writing"
          data-scene="writing"
          className="scroll-mt-6 bg-paper px-6 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-[1120px]">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-editorial text-[clamp(44px,6vw,64px)] leading-none">
                  Field notes
                </h2>
              </div>
              <a
                href={PROFILE.medium}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold underline decoration-2 underline-offset-4"
              >
                All posts on Medium
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div data-stagger className="mt-8 grid gap-5 md:grid-cols-3">
              {BLOG_POSTS.map((post, index) => (
                <a
                  key={post.id}
                  href={post.link}
                  target="_blank"
                  rel="noreferrer"
                  className="card-lift flex flex-col rounded-[24px] border-2 border-ink bg-cream p-6 text-ink no-underline"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-code text-[10px] font-bold uppercase tracking-[0.12em] text-ink/60">
                      Medium / {String(index + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 text-lg font-bold leading-snug">{post.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{post.excerpt}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-ink/30 px-2.5 py-1 text-[10px] font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section
          id="art"
          data-scene="art"
          className="scroll-mt-6 bg-paper px-6 pb-20 pt-4 sm:px-8 sm:pb-24"
        >
          <div className="mx-auto max-w-[1120px]">
            <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-editorial text-[clamp(44px,6vw,64px)] leading-none">
                  My art &amp; adventures ↓
                </h2>
              </div>
              <p className="max-w-[360px] text-sm leading-relaxed text-ink/65">
                A few frames from outside the terminal — trails, people, and places that keep my
                perspective sharp.
              </p>
            </div>

            <div data-stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {ART_FRAMES.map((frame) => (
                <figure
                  key={frame.label}
                  className={`group relative overflow-hidden rounded-[24px] border-2 border-ink ${frame.color}`}
                >
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-10 text-xs font-bold text-cream">
                    {frame.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-scene="contact" className="flex scroll-mt-6 flex-wrap bg-berry">
          <div className="min-w-[320px] flex-1 px-6 py-20 text-sun sm:px-10 sm:py-24">
            <h2 className="font-wide text-[clamp(44px,6vw,68px)] font-black leading-none text-pink">
              Talk to me
            </h2>

            <button
              type="button"
              onClick={copyEmail}
              className="mt-9 inline-flex max-w-full items-center gap-3 border-0 border-b-2 border-pink/50 bg-transparent pb-1 text-left text-[clamp(20px,3vw,32px)] font-bold text-sun transition-colors hover:text-pink"
            >
              <span className="break-all">{PROFILE.email}</span>
              {copied ? (
                <Check className="h-6 w-6 shrink-0 text-lime" aria-hidden="true" />
              ) : (
                <Copy className="h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
              )}
            </button>
            <span className="ml-1 font-code text-xs text-pink/70" aria-live="polite">
              {copied ? "Copied to clipboard" : ""}
            </span>

            <div className="mt-8 space-y-1.5 font-code text-[15px] font-bold leading-relaxed sm:text-[17px]">
              <p>
                <a
                  className="hover:text-pink"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/frecklehead
                </a>
              </p>
              <p>
                <a
                  className="hover:text-pink"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn · Prashamsa Aryal
                </a>
              </p>
              <p>
                <a
                  className="hover:text-pink"
                  href={PROFILE.youtube}
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube · @afreck
                </a>
              </p>
              <p>
                <a className="hover:text-pink" href={PROFILE.phoneHref}>
                  {PROFILE.phone}
                </a>
              </p>
              <p className="text-pink/70">{PROFILE.location}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 font-code text-xs font-bold text-pink/80">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-1 underline-offset-4 hover:text-lime"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="flex min-h-[380px] min-w-[320px] flex-1 items-center justify-end gap-2 bg-forest px-8"
          >
            {Array.from({ length: 9 }).map((_, index) => (
              <span
                key={index}
                className="block bg-pink"
                style={{
                  width: `${4 + index * 4}px`,
                  height: `${92 - index * 7}%`,
                }}
              />
            ))}
          </div>
        </section>
      </main>

      <footer
        id="art-footer"
        className="relative flex justify-center overflow-hidden bg-butter px-6 py-24 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-[1360px] select-none"
        >
          <img
            data-art-supply
            data-from-x="-180"
            data-from-y="-140"
            data-rotate="-18"
            src="/images/art-supplies/pencil.png"
            alt=""
            width={415}
            height={224}
            loading="lazy"
            className="absolute -left-12 -top-4 w-52 sm:-left-4 sm:top-0 sm:w-72 lg:left-0 lg:w-96"
          />
          <img
            data-art-supply
            data-from-x="-60"
            data-from-y="-170"
            data-rotate="-12"
            src="/images/art-supplies/ink.png"
            alt=""
            width={95}
            height={116}
            loading="lazy"
            className="absolute left-[22%] top-4 hidden w-20 sm:block sm:w-28 lg:left-[24%] lg:w-32"
          />
          <img
            data-art-supply
            data-from-x="-210"
            data-from-y="0"
            data-rotate="14"
            src="/images/art-supplies/eraser.png"
            alt=""
            width={169}
            height={132}
            loading="lazy"
            className="absolute -left-8 top-[38%] w-32 sm:left-0 sm:w-44 lg:left-6 lg:w-52"
          />
          <img
            data-art-supply
            data-from-x="-180"
            data-from-y="150"
            data-rotate="-16"
            src="/images/art-supplies/scissor.png"
            alt=""
            width={263}
            height={311}
            loading="lazy"
            className="absolute bottom-[8%] -left-6 w-36 sm:left-2 sm:w-48 lg:left-[6%] lg:w-60"
          />
          <img
            data-art-supply
            data-from-x="-70"
            data-from-y="180"
            data-rotate="12"
            src="/images/art-supplies/ruler.png"
            alt=""
            width={262}
            height={262}
            loading="lazy"
            className="absolute -bottom-8 left-[14%] w-40 sm:left-[18%] sm:w-56 lg:left-[20%] lg:w-64"
          />
          <img
            data-art-supply
            data-from-x="180"
            data-from-y="-140"
            data-rotate="18"
            src="/images/art-supplies/palette.png"
            alt=""
            width={251}
            height={240}
            loading="lazy"
            className="absolute -right-8 -top-6 w-44 sm:right-2 sm:-top-2 sm:w-60 lg:right-[8%] lg:w-72"
          />
          <img
            data-art-supply
            data-from-x="200"
            data-from-y="15"
            data-rotate="-12"
            src="/images/art-supplies/paint-jar.png"
            alt=""
            width={93}
            height={115}
            loading="lazy"
            className="absolute right-0 top-[36%] w-24 sm:right-6 sm:w-32 lg:right-[11%] lg:w-36"
          />
          <img
            data-art-supply
            data-from-x="160"
            data-from-y="150"
            data-rotate="15"
            src="/images/art-supplies/ink.png"
            alt=""
            width={95}
            height={116}
            loading="lazy"
            className="absolute bottom-4 right-[12%] hidden w-24 sm:block sm:w-28 lg:right-[16%] lg:w-32"
          />
        </div>

        <div className="relative z-10 flex w-full max-w-[540px] flex-col items-center gap-5 rounded-full bg-white px-8 py-12 text-center sm:aspect-square sm:justify-center sm:px-12">
          <video
            src="/videos/artist.mp4"
            width={1920}
            height={1080}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            {...({ loading: "lazy" } as Record<string, string>)}
            aria-hidden="true"
            className="aspect-video w-44 shrink-0 object-contain sm:w-56"
          />

          <p className="font-young text-[clamp(22px,3vw,29px)] leading-[1.35] text-[#0b4f6c]">
            I love painting when I&apos;m not in front of the computer
          </p>

          <a
            href="/my-art"
            onClick={(event) => {
              event.preventDefault();
              navigateWithBrush("/my-art");
            }}
            className="rounded-full bg-[#ffa51f] px-8 py-3.5 font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            See my art
          </a>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={doTrick}
              className="min-h-11 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-lime transition-transform hover:-translate-y-0.5"
            >
              Do a trick
            </button>
            <button
              type="button"
              onClick={() => setDressOpen((open) => !open)}
              aria-expanded={dressOpen}
              className="min-h-11 rounded-full border-2 border-ink bg-paper px-4 py-2.5 text-sm font-bold transition-colors hover:bg-lime"
            >
              Dress me up
            </button>
            {dressOpen &&
              MASCOT_LOOKS.map((mascotLook) => (
                <button
                  key={mascotLook.name}
                  type="button"
                  onClick={() => {
                    setLook(mascotLook);
                    say(`Fresh ${mascotLook.name.toLowerCase()} look!`, 2000);
                  }}
                  className={`min-h-10 rounded-full border-2 px-3.5 py-2 text-xs font-bold transition-colors ${
                    look.name === mascotLook.name
                      ? "border-ink bg-lime text-ink"
                      : "border-ink/40 text-ink/70 hover:bg-lime/50"
                  }`}
                >
                  {mascotLook.name}
                </button>
              ))}
          </div>

          <p className="font-code text-[10px] font-bold uppercase tracking-[0.12em] text-ink/55">
            © 2026 {PROFILE.name} · made with too many terminal tabs
          </p>
        </div>
      </footer>

      <Mascot line={activeLine} spin={spin} look={look} scene={scene} onSay={say} />

      <dialog
        ref={videoDialogRef}
        onClose={() => setActiveVideo(null)}
        onClick={(event) => {
          if (event.target === videoDialogRef.current) setActiveVideo(null);
        }}
        className="m-auto w-[min(92vw,860px)] overflow-hidden rounded-2xl border-2 border-ink bg-ink p-0 text-cream shadow-2xl backdrop:bg-ink/75 backdrop:backdrop-blur-xs"
      >
        {activeVideo && (
          <div>
            <div className="flex items-center justify-between border-b border-cream/15 px-5 py-3.5">
              <h3 className="font-young text-lg">{activeVideo.title}</h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video demo"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 text-cream hover:bg-cream hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                title={`${activeVideo.title} demo video`}
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
