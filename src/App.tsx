import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Play,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroName from "./components/HeroName";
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
} from "./data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const SCENE_LINES: Record<string, string[]> = {
  hero: ["Hi, I'm Pra. Welcome to my portfolio!", "Scroll down · there is a lot to see."],
  about: ["The human behind the terminal.", "Still loyal to #00FF00."],
  work: ["I show up for the community.", "IEEE WIE, open source, and lots of workshops."],
  projects: ["These are my favourite builds.", "Tap through to GitHub or a demo video."],
  skills: ["My toolbox.", "Systems, ML, and full-stack on one page."],
  writing: ["I write to learn out loud.", "Medium posts are linked below."],
  wins: ["Some wins I am proud of.", "And some people who made them possible."],
  art: ["Off the clock.", "Trails, photographs, and good light."],
  contact: ["Got a project or role? Let's talk.", "Click my email to copy it."],
  "sdn-mitm-detector": [
    "My IEEE TENCON research paper.",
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

const SKILL_ORDER = ["ai-ml", "languages", "frontend", "backend", "databases", "systems"] as const;
const WIDE_LAYOUT = "(min-width: 768px)";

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

function PortfolioLoader({
  contentRef,
  route,
  wide,
  onReady,
}: {
  contentRef: RefObject<HTMLDivElement | null>;
  route: "/" | "/my-art";
  wide: boolean;
  onReady: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const assets = contentRef.current?.querySelectorAll<HTMLImageElement | HTMLVideoElement>(
      "img[src], video[src]",
    );
    if (!assets?.length) {
      onReady();
      return;
    }

    const pending = new Set(assets);
    const listeners = new AbortController();
    const slowTimer = window.setTimeout(() => setSlow(true), 8000);

    for (const asset of assets) {
      const finish = () => {
        if (listeners.signal.aborted || !pending.delete(asset)) return;
        setProgress(Math.floor(((assets.length - pending.size) / assets.length) * 100));
        if (pending.size === 0) {
          window.clearTimeout(slowTimer);
          onReady();
        }
      };

      if (asset instanceof HTMLImageElement) {
        void asset.decode().then(finish, finish);
      } else if (asset.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA || asset.error) {
        finish();
      } else {
        const options = { once: true, signal: listeners.signal };
        asset.addEventListener("canplay", finish, options);
        asset.addEventListener("error", finish, options);
      }
    }

    return () => {
      window.clearTimeout(slowTimer);
      listeners.abort();
    };
  }, [contentRef, onReady, route, wide]);

  return (
    <div className="portfolio-loader">
      <div className="studio-intro">
        <p className="font-code text-xs uppercase tracking-widest">Kathmandu, Nepal</p>
        <h1 className="studio-name">Prashamsa<br />Aryal</h1>
        <svg className="studio-strokes" viewBox="0 0 540 340" aria-hidden="true">
          <defs>
            <filter id="pigment-edge" x="-8%" y="-10%" width="116%" height="120%">
              <feTurbulence baseFrequency=".018 .12" numOctaves="2" seed="5" result="grain" />
              <feDisplacementMap in="SourceGraphic" in2="grain" scale="9" />
            </filter>
          </defs>
          <g fill="none" filter="url(#pigment-edge)">
            <path pathLength="1" stroke="#c2f000" strokeWidth="52" d="M18 242 C75 232 434 14 472 46 S123 243 151 264 Q173 279 424 175" />
            <path pathLength="1" stroke="#efa18a" strokeWidth="15" d="M156 286 Q227 288 474 178" />
            <path pathLength="1" stroke="#fffbee" strokeWidth="3" d="M25 246 C90 225 425 21 466 50 S128 245 153 261" />
          </g>
        </svg>
        <div
          className="loader-progress"
          role="progressbar"
          aria-label={route === "/my-art" ? "Loading sketchbook media" : "Loading portfolio media"}
          aria-valuenow={progress}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="loader-meta"><span>{route === "/my-art" ? "Opening sketchbook" : "Opening portfolio"}</span><span>{progress}%</span></div>
        {slow && progress < 100 && (
          <button
            type="button"
            onClick={onReady}
            className="mt-4 min-h-11 cursor-pointer rounded-full border border-current px-4 text-sm font-bold"
          >
            Continue while media loads
          </button>
        )}
      </div>
    </div>
  );
}

function findProject(id: string) {
  return PROJECTS.find((project) => project.id === id);
}

export default function App() {
  const contentRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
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
  const startIntroSwipe = useCallback(() => setBrushActive(true), []);
  const [activeVideo, setActiveVideo] = useState<{ title: string; videoId: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [wide, setWide] = useState(() => window.matchMedia(WIDE_LAYOUT).matches);
  const rail = useRef<HTMLDivElement>(null);
  function slide(direction: number) {
    const track = rail.current;
    if (track) track.scrollBy({left: direction * ((track.firstElementChild?.clientWidth ?? 0) + 16), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }
  const videoDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const layout = window.matchMedia(WIDE_LAYOUT);
    const updateLayout = () => setWide(layout.matches);
    updateLayout();
    layout.addEventListener("change", updateLayout);
    return () => layout.removeEventListener("change", updateLayout);
  }, []);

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
    if (loading) {
      setLoading(false);
      return;
    }
    if (!pendingRoute) return;
    window.history.pushState({}, "", pendingRoute);
    setRoute(pendingRoute);
    window.scrollTo({ top: 0, behavior: "instant" });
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
  }, [loading, route, wide]);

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
    const dialog = videoDialogRef.current;
    if (!dialog) return;
    if (activeVideo) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeVideo]);

  useEffect(() => {
    if (loading || route !== "/") return;
    const root = rootRef.current;
    if (!root) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const videos = root.querySelectorAll<HTMLVideoElement>("video[loop]");
    const syncPlayback = () => {
      for (const video of videos) {
        if (query.matches) {
          video.pause();
        } else {
          void video.play().catch(() => {
            // The browser may block autoplay. The video can still show its preview.
          });
        }
      }
    };

    syncPlayback();
    query.addEventListener("change", syncPlayback);
    return () => query.removeEventListener("change", syncPlayback);
  }, [loading, route, wide]);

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
    if (loading || route !== "/") return;
    const root = rootRef.current;
    if (!root) return;

    const motion = gsap.matchMedia(root);
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-rise]", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.1,
      });

      if (wide) {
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
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 18,
          opacity: 0.5,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger] > *, [data-row-spotlight]").forEach((item) => {
        gsap.from(item, {
          y: 12,
          opacity: 0.55,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 91%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-row-spotlight]").forEach((row) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 58%",
          end: "bottom 58%",
          toggleClass: "row-in-view",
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
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      motion.revert();
    };
  }, [route, loading, wide]);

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

  return (
    <>
    <div ref={contentRef} inert={loading}>
    {route === "/my-art" ? <MyArtPage ready={!loading} onBack={() => navigateWithBrush("/")} /> : (
    <div
      ref={rootRef}
      className="min-h-screen overflow-x-clip bg-cream font-sans text-ink selection:bg-maroon selection:text-lime"
    >
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-lime"
      >
        Skip to main content
      </a>

      <header
        id="home"
        data-scene="hero"
        className="scroll-mt-6 bg-[#b9e300] px-5 pb-12 pt-3 sm:px-8 md:pb-20 md:pt-6"
      >
        <nav
          aria-label="Primary"
          className="mx-auto grid max-w-[1120px] grid-cols-4 items-center gap-x-1 text-center text-sm font-bold md:flex md:flex-wrap md:justify-end md:gap-x-7 md:gap-y-2 md:text-[15px]"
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
            className="col-span-2 min-h-11 rounded-full bg-ink px-3 py-3 text-cream transition-transform hover:-translate-y-0.5 md:px-5"
          >
            Contact →
          </a>
        </nav>

        <div className="mx-auto mt-8 grid max-w-[1260px] items-center gap-8 md:mt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-cols-1">
          {wide && <div
            data-hero-media
            className="relative w-full lg:col-start-1 lg:row-start-1 lg:w-[70%] lg:justify-self-start"
          >
            <div className="relative">
              <video
                width={1584}
                height={1122}
                className="aspect-[1584/1122] h-auto w-full bg-transparent object-contain"
                src="/videos/hero-portrait.mp4"
                poster="/videos/hero-portrait-poster.webp"
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Hero animation by Prashamsa Aryal"
              />
            </div>
          </div>}

          <div className="relative z-10 flex min-w-0 flex-col gap-4 md:gap-6 lg:col-start-1 lg:row-start-1 lg:w-[54%] lg:justify-self-end">
            <span
              data-hero-rise
              className="font-code text-xs font-bold uppercase tracking-[0.16em] text-ink/70"
            >
              {PROFILE.status} · {PROFILE.location}
            </span>

            <HeroName ready={!loading} />

            <div
              data-hero-rise
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-code text-base font-bold sm:text-lg"
            >
              <span>Software Engineer · AI/ML Enthusiast</span>
            </div>

            <p data-hero-rise className="max-w-[560px] text-[18px] leading-[1.65] sm:text-[21px]">
              Building useful software, exploring intelligent systems, and turning ideas into
              products people can actually use.
            </p>

            <div data-hero-rise className="grid max-w-sm grid-cols-2 gap-2 text-sm font-bold sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:gap-3 sm:text-base">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-maroon px-2 py-3 text-cream transition-transform hover:-translate-y-0.5 sm:gap-2 sm:px-6 sm:py-3.5"
              >
                View my work
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border-2 border-ink px-2 py-3 text-ink transition-colors hover:bg-ink hover:text-lime sm:gap-2 sm:px-6"
              >
                Let&apos;s connect
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-ink px-4 py-3 text-lime transition-transform hover:-translate-y-0.5"
              >
                GitHub
              </a>
              <a
                href={PROFILE.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-ink px-4 py-3 text-lime transition-transform hover:-translate-y-0.5"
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
          className="scroll-mt-6 bg-gold px-5 py-12 md:px-8 md:py-24"
        >
          <div className="mx-auto flex max-w-[1120px] flex-col gap-6 md:gap-10">
            <div data-reveal>
              <h2 className="font-wide text-[clamp(52px,7vw,84px)] font-black leading-none text-red-deep">
                About
              </h2>
            </div>

            <div className="grid items-start gap-8 md:grid-cols-[minmax(180px,30%)_1fr] lg:gap-16">
              {wide && <div
                data-reveal
                className="mx-auto w-full max-w-[360px] overflow-hidden rounded-[24px] bg-paper"
              >
                <img
                  src="/images/whoami.png"
                  alt="Prashamsa Aryal"
                  width={360}
                  height={450}
                  className="aspect-square w-full rounded-full object-cover"
                />
              </div>}

              <div data-reveal className="max-w-[640px]">
                <div data-stagger className="space-y-4 text-[17px] leading-relaxed sm:text-[20px]">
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
                Work experience
              </h2>
              <p className="mt-2 font-code text-xs font-bold uppercase tracking-[0.14em] text-ink/75">
                Where I show up &amp; build with the community
              </p>
            </div>

            <div className="mt-10 grid items-center gap-10 md:grid-cols-[290px_1fr] lg:grid-cols-[340px_1fr] lg:gap-16">
              {wide && <div data-reveal className="mx-auto w-full max-w-[330px]">
                <img
                  src="/images/IMG_2578.JPG"
                  alt="Prashamsa Aryal"
                  width={330}
                  height={330}
                  style={{ clipPath: "url(#clover-clip)" }}
                  className="aspect-square w-full object-cover"
                />
              </div>}

              <div className="min-w-0 border-t border-ink/20">
                {[
                  {
                    title: "Saubhagya Group",
                    subtitle: `${currentRole.role} · 2025–present`,
                    href: PROFILE.linkedin,
                  },
                  ...VOLUNTEERING.map((role) => ({
                    title: `${role.organization} · ${role.title}`,
                    subtitle: `${role.duration} · ${role.impact}`,
                    href: role.link ?? PROFILE.linkedin,
                  })),
                ].map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    data-row-spotlight
                    className="group flex items-center justify-between gap-3 border-b border-ink/20 px-3 py-4 text-ink md:px-5"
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
          className="scroll-mt-6 bg-[#f6f0e3] px-5 py-12 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1120px]">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
              <h2>Selected projects</h2>
              <div className="flex gap-2">
                <button className="rail-arrow" aria-label="Previous project" onClick={() => slide(-1)}>←</button>
                <button className="rail-arrow" aria-label="Next project" onClick={() => slide(1)}>→</button>
              </div>
            </div>
            <div className="project-rail" ref={rail} tabIndex={0} role="region" aria-label="Project gallery" data-reveal>
              {PROJECTS.map((project, projectIndex) => (
                <article key={project.id} className="project-sheet flex min-w-0 flex-col rounded-xl bg-[#e8eedb] p-4 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-2 pt-2">
                    <span className="font-code text-[10px] font-bold uppercase tracking-[0.14em] text-ink/55">{String(projectIndex + 1).padStart(2, "0")} · {project.category}</span>
                    {project.badge && <span className="rounded-full bg-lime/70 px-2.5 py-1 text-[10px] font-bold text-ink">{project.badge}</span>}
                  </div>
                  <div className="mt-6 max-w-[620px] sm:mt-10">
                    <h3 className={`font-editorial leading-[.98] ${"text-3xl sm:text-4xl"}`}>{project.shortTitle ?? project.title.split(/\s+[–]\s+/)[0]}</h3>
                    <p className="mt-4 max-w-[560px] text-[14px] leading-[1.65] text-ink/72">{project.description}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                    <div className="flex flex-wrap gap-1.5">{project.tags.slice(0, 3).map((tag) => <span key={tag} className="rounded-full border border-ink/15 bg-white/50 px-2.5 py-1 font-code text-[10px] text-ink/70">{tag}</span>)}</div>
                    <div className="flex items-center gap-2">
                      {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-bold text-cream transition-colors hover:bg-forest">View code <ArrowUpRight className="h-3.5 w-3.5" /></a>}
                      {project.videoId && <button type="button" onClick={() => setActiveVideo({ title: project.title, videoId: project.videoId! })} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-ink/20 px-4 py-2 text-xs font-bold transition-colors hover:bg-lime"><Play className="h-3.5 w-3.5 fill-current" /> Demo</button>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-6">
              <span className="font-code text-[10px] font-bold uppercase tracking-[0.14em] text-ink/50">More experiments in the archive</span>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-cream transition-transform hover:-translate-y-1">Browse GitHub <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </section>


        <section id="research" data-scene="sdn-mitm-detector" className="bg-paper px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-[1120px]">
            <h2 data-reveal>Research archive</h2>
            <ol className="mt-8 border-t border-ink/30">
              {[
                { field: "Network security", title: sdnProject?.title, abstract: sdnProject?.description },
                { field: "Speech processing", title: "Target Speaker Extraction" },
                { field: "Media verification", title: "Evidence-Grounded Detection of Old Videos Reposted as New" },
              ].map((work, i) => (
                <li key={work.field} data-row-spotlight className="grid gap-2 border-b border-ink/20 px-3 py-4 md:grid-cols-[1fr_2fr] md:gap-3 md:px-5 md:py-6">
                  <p className="font-code text-sm text-forest">0{i + 1} / {work.field}</p>
                  <div><h3 className="text-xl font-bold leading-snug md:text-2xl">{work.title}</h3>
                    {work.abstract && <details className="mt-4"><summary className="cursor-pointer font-semibold">Read abstract · Accepted at IEEE TENCON</summary>
                      <p className="my-3 max-w-prose leading-relaxed">{work.abstract}</p>
                      <a className="font-bold underline" href={sdnProject?.sourceUrl}>Research code ↗</a>
                    </details>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="wins"
          data-scene="wins"
          className="scroll-mt-6 bg-[#fdb44f] px-5 py-12 md:px-8 md:py-24"
        >
          <div className="mx-auto max-w-[1120px]">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <h2 data-reveal className="font-editorial text-[clamp(52px,7vw,76px)] leading-none">
                Little Wins
              </h2>

              {wide && <video
                src="/videos/wins.mp4"
                width={1584}
                height={1122}
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                className="aspect-[1584/1122] w-48 shrink-0 object-contain sm:w-60"
              />}
            </div>

            <div data-stagger className="mt-6 grid gap-3 sm:grid-cols-2 md:mt-10 md:gap-5 lg:grid-cols-4">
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
          className="scroll-mt-6 bg-paper px-5 py-12 md:px-8 md:py-24"
        >
          <div className="mx-auto max-w-[1120px]">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-editorial text-[clamp(44px,6vw,64px)] leading-none">
                  Writing on Medium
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
              {BLOG_POSTS.map((post) => (
                <a
                  key={post.id}
                  href={post.link}
                  target="_blank"
                  rel="noreferrer"
                  className="journal-entry flex flex-col gap-2 border-t border-ink/20 py-6 text-ink no-underline"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-code text-[10px] font-bold uppercase tracking-[0.12em] text-ink/60">
                      {post.pubDate} · {post.readTime}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug md:mt-8">{post.title}</h3>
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
          className="scroll-mt-6 bg-paper px-5 pb-12 pt-4 md:px-8 md:pb-24"
        >
          <div className="mx-auto max-w-[1120px]">
            <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-editorial text-[clamp(44px,6vw,64px)] leading-none">
                  My art &amp; adventures
                </h2>
              </div>
              <p className="max-w-[360px] text-sm leading-relaxed text-ink/65">
                A few frames from outside the terminal · trails, people, and places that keep my
                perspective sharp.
              </p>
            </div>

            <div data-stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {(wide ? ART_FRAMES : ART_FRAMES.slice(0, 2)).map((frame) => (
                <figure
                  key={frame.label}
                  className={`group relative overflow-hidden rounded-2xl ${frame.color}`}
                >
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105 md:aspect-[3/4]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-10 text-xs font-bold text-cream">
                    {frame.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          data-scene="skills"
          className="scroll-mt-6 bg-lime px-5 py-12 md:px-8 md:py-24"
        >
          <div className="mx-auto max-w-[1120px]">
            <h2
              data-reveal
              className="max-w-[760px] font-young text-[clamp(40px,6vw,64px)] leading-[1.15]"
            >
              My toolkit
            </h2>

            <div data-stagger className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {orderedSkills.map((domain) => (
                <div key={domain.id} className="text-center">
                  {wide && <div className="mx-auto mb-5 w-36 overflow-hidden rounded-[24px] bg-white sm:w-40">
                    <video
                      src={SKILL_VIDEOS[domain.id]}
                      width={792}
                      height={1122}
                      loop
                      muted
                      playsInline
                      preload="auto"
                      aria-hidden="true"
                      className="block h-auto w-full object-cover"
                    />
                  </div>}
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

        <section id="contact" data-scene="contact" className="flex scroll-mt-6 flex-wrap bg-berry">
          <div className="min-w-0 flex-1 px-5 py-12 text-sun md:px-10 md:py-24">
            <h2 data-reveal className="font-wide text-[clamp(44px,6vw,68px)] font-black leading-none text-pink">
              Talk to me
            </h2>

            <button
              type="button"
              data-reveal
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

            <div data-stagger className="mt-8 space-y-1.5 break-words font-code text-[15px] font-bold leading-relaxed sm:text-[17px]">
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
            className="hidden min-h-[380px] flex-1 items-center justify-end gap-2 bg-forest px-8 md:flex"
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
        className="relative flex justify-center overflow-hidden bg-butter px-5 py-12 md:py-28"
      >
        {wide && <div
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
            className="absolute bottom-4 right-[12%] hidden w-24 sm:block sm:w-28 lg:right-[16%] lg:w-32"
          />
        </div>}
        <div className="studio-footer">
          {wide && <video
            src="/videos/artist.mp4"
            width={1920}
            height={1080}
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="aspect-video w-44 shrink-0 object-contain sm:w-56"
          />}

          <p data-reveal className="font-young text-[clamp(22px,3vw,29px)] leading-[1.35] text-[#0b4f6c]">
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
            © 2026 {PROFILE.name}
          </p>
        </div>
      </footer>

      <Mascot line={activeLine} spin={spin} look={look} scene={scene} wide={wide} onSay={say} />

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
    </div>)}
    </div>
    {loading && <PortfolioLoader contentRef={contentRef} route={route} wide={wide} onReady={startIntroSwipe} />}
    <PaintBrushTransition active={brushActive} onCovered={handleBrushCovered} onComplete={handleBrushComplete} />
    </>
  );
}
