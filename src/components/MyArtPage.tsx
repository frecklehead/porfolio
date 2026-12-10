import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Play, X } from "lucide-react";
import { previewImage } from "../data/mediaPreviews";
import { ARTWORKS, type ArtworkItem } from "../data/artworks";

type MyArtPageProps = {
  onBack: () => void;
  ready: boolean;
};

const ASPECT_CLASSES: Record<ArtworkItem["aspect"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  tall: "aspect-[2/3]",
};

export default function MyArtPage({ onBack, ready }: MyArtPageProps) {
  const [activeItem, setActiveItem] = useState<ArtworkItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-maroon selection:text-lime">
      <div className="mx-auto max-w-[1360px] px-5 pb-14 pt-6 sm:px-10 sm:pb-24 sm:pt-12">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 sm:mb-10">
          <a
            href="/"
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onBack();
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </a>

          <span className="font-code text-[11px] uppercase tracking-[0.14em] text-ink/55">
            {ARTWORKS.length} pieces
          </span>
        </div>

        <header className={`flex items-end justify-between gap-4 pb-6 sm:pb-14 ${ready ? "art-heading-in" : ""}`}>
          <h1 className="font-editorial text-[clamp(52px,10vw,124px)] leading-[0.9] tracking-[-0.02em] text-ink">
            My Art
          </h1>

          <a
            href="#art-gallery"
            aria-label="Scroll to artwork gallery"
            className="group shrink-0 pb-1 text-ink transition-transform hover:translate-y-1"
          >
            <svg
              width="34"
              height="96"
              viewBox="0 0 34 96"
              fill="none"
              aria-hidden="true"
              className="h-16 w-auto sm:h-24"
            >
              <line x1="17" y1="2" x2="17" y2="92" stroke="currentColor" strokeWidth="1.75" />
              <path
                d="M4 78 C11 81 15 86 17 93 C19 86 23 81 30 78"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </header>

        <main id="art-gallery">
          <div className="columns-2 gap-4 sm:columns-3 sm:gap-5 lg:columns-4">
            {ARTWORKS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(item)}
                aria-label={item.title}
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-[#efe6d2] text-left sm:mb-5"
              >
                <div className={`relative w-full overflow-hidden ${ASPECT_CLASSES[item.aspect]}`}>
                  {item.src ? (
                    item.type === "video" && !item.poster ? (
                      <video src={item.src} preload="none" muted playsInline
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    ) : (
                      <img
                        data-opening-preview={index === 0 ? "" : undefined}
                        loading={index === 0 ? "eager" : "lazy"}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        decoding="async"
                        src={item.poster ?? previewImage(item.src)}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )
                  ) : (
                    <div
                      style={{ backgroundColor: item.placeholderBg ?? "#efe6d2" }}
                      className={`flex h-full w-full flex-col justify-between p-2.5 transition-transform duration-500 group-hover:scale-[1.02] sm:p-5 ${
                        item.placeholderBg === "#14120f" ? "text-paper" : "text-ink"
                      }`}
                    >
                      <span className="font-code text-[10px] uppercase tracking-[0.14em] opacity-60">
                        {item.medium}
                      </span>
                      <div>
                        <p className="font-editorial text-base leading-tight sm:text-2xl">{item.title}</p>
                        <p className="mt-1 font-code text-[10px] opacity-55">{item.year}</p>
                      </div>
                    </div>
                  )}

                  {item.type === "video" && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink/70 text-paper backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </main>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActiveItem(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setActiveItem(null);
        }}
        className="m-auto max-h-[90vh] w-[min(92vw,860px)] overflow-hidden rounded-2xl border-2 border-ink bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/75 backdrop:backdrop-blur-xs"
      >
        {activeItem && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between border-b border-ink/15 px-5 py-3.5">
              <div>
                <h2 className="font-editorial text-2xl leading-none">{activeItem.title}</h2>
                <p className="mt-1 font-code text-[11px] uppercase tracking-[0.12em] text-ink/60">
                  {activeItem.medium} · {activeItem.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close artwork preview"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 hover:bg-ink hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-[75vh] items-center justify-center bg-[#f6eedc] p-4 sm:p-6">
              {activeItem.src ? (
                activeItem.type === "video" ? (
                  <video
                    src={activeItem.src}
                    poster={activeItem.poster}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[68vh] w-auto max-w-full rounded-lg"
                  />
                ) : (
                  <img
                    src={activeItem.src}
                    alt={activeItem.title}
                    className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
                  />
                )
              ) : (
                <div
                  style={{ backgroundColor: activeItem.placeholderBg ?? "#efe6d2" }}
                  className={`flex aspect-[4/3] w-full max-w-[520px] flex-col items-center justify-center rounded-lg p-8 text-center ${
                    activeItem.placeholderBg === "#14120f" ? "text-paper" : "text-ink"
                  }`}
                >
                  <p className="font-editorial text-3xl">{activeItem.title}</p>
                  <p className="mt-3 max-w-sm text-sm opacity-75">
                    Add your image or video path in{" "}
                    <code className="font-code text-xs">src/data/artworks.ts</code> to display it
                    here.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
