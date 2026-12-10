import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { previewImage } from "../data/mediaPreviews";
import { ABOUT_CHAPTERS, CREDENTIALS } from "../data/portfolioData";

const CHAPTERS = [
  {
    label: "My story",
    title: "Hi, I’m Pra.",
    copy: "I’m in my final year of Electronics & Communication Engineering at Pulchowk Campus. I started out building weather apps and online stores. Now I split my time between web apps, machine learning, and figuring out what’s happening on a network.",
    photo: ABOUT_CHAPTERS[0].image,
    photoAlt: "Prashamsa Aryal",
    caption: "Kathmandu, Nepal",
  },
  {
    label: "What I build",
    title: "From web apps to network research.",
    copy: "I worked on full-stack apps at Saubhagya Group, built a virtual science lab with my LabSathi team, and wrote an IEEE TENCON paper on detecting man-in-the-middle attacks in software-defined networks.",
    href: "#projects",
    action: "Explore the projects",
  },
  {
    label: "Off the clock",
    title: "Painting, trails, and karaoke.",
    copy: "Away from my laptop, I like painting, following trails around Nepal, playing basketball, and saying yes to karaoke.",
    photo: ABOUT_CHAPTERS[2].image,
    photoAlt: "A rocky hiking trail in Nepal",
    caption: "On the trail in Nepal",
    href: "/my-art",
    action: "See my art",
  },
];

export default function PortfolioAbout({ wide, onOpenArt }: { wide: boolean; onOpenArt: () => void }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const chapter = CHAPTERS[active];

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const last = CHAPTERS.length - 1;
    const nextByKey: Record<string, number> = {
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowRight: active === last ? 0 : active + 1,
      Home: 0,
      End: last,
    };
    const next = nextByKey[event.key];
    if (typeof next !== "number") return;

    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="about" data-scene="about" className="scroll-mt-6 px-5 py-14 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1120px]">
        <div data-about-reveal className="mb-6 flex flex-wrap items-baseline justify-between gap-3 md:mb-9">
          <h2>About me</h2>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Kathmandu, Nepal
          </span>
        </div>

        <div data-about-reveal className="overflow-hidden rounded-[1.75rem] border border-forest/20 bg-[#fffdf4] md:grid md:grid-cols-[1.2fr_0.85fr]">
          <div className="min-w-0 px-4 py-5 sm:px-7 md:px-9 md:py-8">
            <div role="tablist" aria-label="About me" className="grid grid-cols-3 gap-1 rounded-xl bg-[#e9eee0] p-1">
              {CHAPTERS.map(({ label }, index) => (
                <button
                  key={label}
                  ref={(element) => { tabs.current[index] = element; }}
                  type="button"
                  role="tab"
                  id={`about-tab-${index}`}
                  aria-controls={`about-panel-${index}`}
                  aria-selected={active === index}
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={handleTabKey}
                  className="min-h-11 min-w-0 cursor-pointer rounded-lg px-1.5 py-1 text-[clamp(0.68rem,2.7vw,0.875rem)] font-bold leading-tight text-forest transition-colors hover:bg-white/70 aria-selected:bg-forest aria-selected:text-cream"
                >
                  {label}
                </button>
              ))}
            </div>

            {CHAPTERS.map((item, index) => (
              <div
                key={item.label}
                id={`about-panel-${index}`}
                role="tabpanel"
                aria-labelledby={`about-tab-${index}`}
                tabIndex={0}
                hidden={active !== index}
                className="about-chapter mt-7 md:min-h-56 md:pt-2"
              >
                <h3 className="font-editorial text-[clamp(2.1rem,4vw,3.9rem)] leading-[1.02] tracking-tight">{item.title}</h3>
                <p className="mt-3 max-w-prose text-[clamp(1rem,1.45vw,1.125rem)] leading-relaxed text-ink/85">{item.copy}</p>
                {item.href && (!wide || item.photo) && (
                  <a
                    href={item.href}
                    onClick={item.href === "/my-art" ? (event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      onOpenArt();
                    } : undefined}
                    className="mt-3 inline-flex min-h-11 items-center font-bold text-forest underline decoration-2 underline-offset-4"
                  >
                    {item.action} <span aria-hidden="true" className="ml-1.5">↗</span>
                  </a>
                )}
              </div>
            ))}

            <details className="group mt-5 border-t border-forest/20 pt-2">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 font-bold text-forest">
                Education &amp; credentials
                <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="grid gap-3 pb-1 pt-2 sm:grid-cols-2">
                {CREDENTIALS.map(({ role, org }) => (
                  <li key={role} className="border-l-2 border-forest/25 pl-2.5 text-sm">
                    <p className="font-bold">{role}</p>
                    <p className="mt-0.5 text-ink/75">{org}</p>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          {wide && chapter.photo && (
            <figure key={chapter.label} className="about-photo relative m-3 min-h-[23rem] overflow-hidden rounded-[1.15rem] bg-[#cedcc5]">
              <img
                loading="lazy" decoding="async" src={previewImage(chapter.photo)}
                alt={chapter.photoAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#122b21] to-transparent px-5 pb-4 pt-12 text-sm font-bold text-white">
                {chapter.caption}
              </figcaption>
            </figure>
          )}
          {wide && !chapter.photo && (
            <div className="about-chapter m-3 flex flex-col justify-center rounded-[1.15rem] bg-[#143d30] p-7 text-[#fffdf4] lg:p-10">
              <a href="#projects" className="group flex items-center justify-between gap-4 border-y border-white/25 py-5">
                <span>
                  <span className="block text-2xl font-bold group-hover:underline">Selected projects</span>
                  <span className="mt-1 block text-sm text-white/80">LabSathi and other builds</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
              <a href="#research" className="group flex items-center justify-between gap-4 border-b border-white/25 py-5">
                <span>
                  <span className="block text-2xl font-bold group-hover:underline">Research archive</span>
                  <span className="mt-1 block text-sm text-white/80">IEEE TENCON and ongoing work</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
