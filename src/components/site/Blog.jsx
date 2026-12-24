import { ArrowUpRight } from "lucide-react";

const PROFILE = "https://medium.com/@prashamsaaryal";
const FEED = "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@prashamsaaryal";

// Fetched on the server and refreshed hourly, so visitors never wait on it.
async function getPosts() {
  try {
    const res = await fetch(FEED, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return [];
    const { items = [] } = await res.json();
    return items.slice(0, 5).map((p) => ({
      title: p.title.replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "’"),
      href: p.link.split("?")[0],
      date: new Date(`${p.pubDate.replace(" ", "T")}Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" }),
    }));
  } catch {
    return [];
  }
}

export default async function Blog() {
  const posts = await getPosts();

  return (
    <section id="blog" className="bg-cream px-5 py-20 text-ink sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="display text-[clamp(2.5rem,5.6vw,4.75rem)]">Writing</h2>
        <a href={PROFILE} target="_blank" rel="noopener noreferrer" className="py-2 font-semibold underline decoration-2 underline-offset-4 lg:mb-1">
          Read more on Medium
        </a>
      </div>
      {posts.length > 0 ? (
        <ul className="mt-8 border-b border-ink/30">
          {posts.map((p) => (
            <li key={p.href} className="border-t border-ink/30">
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 lg:grid-cols-[11rem_1fr_auto]">
                <span className="col-span-2 text-[0.95rem] text-ink/75 lg:col-span-1">{p.date}</span>
                <span className="text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold leading-tight tracking-tight transition-[transform,color] duration-300 ease-out group-hover:translate-x-4 group-hover:text-forest">
                  {p.title}
                </span>
                <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45 group-hover:text-forest" />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-12 max-w-[40ch] text-lg">I write about machine learning and the web. The latest posts are on Medium.</p>
      )}
      </div>
    </section>
  );
}
