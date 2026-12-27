import { useEffect, useState } from "react";
import { Play, Volume2, X } from "lucide-react";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";
import { SmartVideo } from "./SmartVideo";

interface VideoItem {
  id: string;
  src: string;
  poster: string;
  index: string;
  title: string;
  caption: string;
}

const ORIGIN_VIDEOS: [VideoItem, VideoItem] = [
  {
    id: "bihar-origin",
    src: "/videos/bihar-makhana-origin.mp4",
    poster: "/images/posters/origin-video-poster.webp",
    index: "01",
    title: "Heartland of Bihar",
    caption: "Where India's finest Euryale ferox makhana grows.",
  },
  {
    id: "seed-to-makhana",
    src: "/videos/how-makhana-is-made.mp4",
    poster: "/images/posters/process-video-poster.webp",
    index: "04",
    title: "From Seed to Makhana",
    caption: "From lotus seed underwater to a crisp, roasted puff.",
  },
];

export function OriginShowcaseSection() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  return (
    <section
      id="origin-showcase"
      aria-labelledby="origin-showcase-heading"
      className="relative overflow-hidden texture-mithila-lattice border-y border-[#6E1414]/20 py-18"
    >
      <div className="mx-auto max-w-[1260px] px-10">
        {/* Print-Editorial Header */}
        <div className="flex flex-row items-end justify-between gap-8 pb-6 border-b border-[#1E1B18]/18">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#6E1414]">
              Field Notes · Bihar, India
            </p>
            <h2
              id="origin-showcase-heading"
              className="mt-2 font-serif text-[2.75rem] font-bold tracking-[-0.02em] leading-[1.06] text-[#1E1B18]"
            >
              From the Ponds of Mithila
            </h2>
          </div>

          <p className="text-[0.95rem] leading-[1.6] text-[#5A5147] max-w-sm text-right">
            Real footage and photographs from Bihar&apos;s wetland orchards. Click either film to
            watch with sound.
          </p>
        </div>

        {/* Fixed-Height 3-Column Editorial Spread: [Video 1] [Photo 1 / Photo 2] [Video 2] */}
        <div className="mt-10 grid grid-cols-12 gap-7 h-[560px]">
          {/* Left Portrait Film */}
          <figure className="col-span-4 flex flex-col h-full min-h-0">
            <button
              type="button"
              onClick={() => setActiveVideo(ORIGIN_VIDEOS[0])}
              aria-label={`Watch ${ORIGIN_VIDEOS[0].title} with sound`}
              className="group relative flex-1 min-h-0 w-full overflow-hidden rounded-sm border border-[#1E1B18]/22 bg-[#1E1B18] p-1.5 cursor-pointer"
            >
              <div className="relative w-full h-full overflow-hidden">
                <SmartVideo
                  src={ORIGIN_VIDEOS[0].src}
                  poster={ORIGIN_VIDEOS[0].poster}
                  priority="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-[#FAF5EC]/92 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#6E1414] border border-[#6E1414]/25 transition-colors group-hover:bg-[#6E1414] group-hover:text-[#F4ECE0]">
                  <Volume2 className="w-3 h-3" />
                  <span>Sound</span>
                </span>
              </div>
            </button>
            <figcaption className="mt-3 pt-2 border-t border-[#1E1B18]/15 flex items-baseline justify-between gap-3">
              <div>
                <p className="font-serif text-[1.1rem] font-bold text-[#1E1B18]">
                  {ORIGIN_VIDEOS[0].title}
                </p>
                <p className="text-[0.8rem] text-[#5A5147]">{ORIGIN_VIDEOS[0].caption}</p>
              </div>
              <span className="text-[0.72rem] font-semibold text-[#6E1414] tabular-nums shrink-0">
                {ORIGIN_VIDEOS[0].index}
              </span>
            </figcaption>
          </figure>

          {/* Center Stacked Real Origin Photos */}
          <div className="col-span-4 grid grid-rows-2 gap-6 h-full min-h-0">
            <figure className="flex flex-col h-full min-h-0">
              <div className="relative flex-1 min-h-0 w-full overflow-hidden rounded-sm border border-[#1E1B18]/22 bg-[#EDE5D6] p-1.5">
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src="/images/mithila-orchards-640w.webp"
                    width={640}
                    height={376}
                    alt="Farmers harvesting lotus seeds inside the Makhana Orchards of Mithila, Bihar"
                    loading="eager"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-2.5 pt-2 border-t border-[#1E1B18]/15 flex items-baseline justify-between gap-3">
                <div>
                  <p className="font-serif text-[1.02rem] font-bold text-[#1E1B18]">
                    Makhana Orchards of Mithila
                  </p>
                  <p className="text-[0.76rem] text-[#5A5147]">Traditional wetland harvest in Bihar.</p>
                </div>
                <span className="text-[0.72rem] font-semibold text-[#6E1414] tabular-nums shrink-0">
                  02
                </span>
              </figcaption>
            </figure>

            <figure className="flex flex-col h-full min-h-0">
              <div className="relative flex-1 min-h-0 w-full overflow-hidden rounded-sm border border-[#1E1B18]/22 bg-[#EDE5D6] p-1.5">
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={getWebpSrc("/images/our-story.jpg")}
                    srcSet={getWebpSrcSet("/images/our-story.jpg")}
                    sizes="390px"
                    width={1152}
                    height={864}
                    alt="Slow-roasted makhana paired with natural spices"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-2.5 pt-2 border-t border-[#1E1B18]/15 flex items-baseline justify-between gap-3">
                <div>
                  <p className="font-serif text-[1.02rem] font-bold text-[#1E1B18]">
                    Roasted in Small Batches
                  </p>
                  <p className="text-[0.76rem] text-[#5A5147]">Olive oil roasted with whole spices.</p>
                </div>
                <span className="text-[0.72rem] font-semibold text-[#6E1414] tabular-nums shrink-0">
                  03
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right Portrait Film */}
          <figure className="col-span-4 flex flex-col h-full min-h-0">
            <button
              type="button"
              onClick={() => setActiveVideo(ORIGIN_VIDEOS[1])}
              aria-label={`Watch ${ORIGIN_VIDEOS[1].title} with sound`}
              className="group relative flex-1 min-h-0 w-full overflow-hidden rounded-sm border border-[#1E1B18]/22 bg-[#1E1B18] p-1.5 cursor-pointer"
            >
              <div className="relative w-full h-full overflow-hidden">
                <SmartVideo
                  src={ORIGIN_VIDEOS[1].src}
                  poster={ORIGIN_VIDEOS[1].poster}
                  priority="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 bg-[#FAF5EC]/92 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#6E1414] border border-[#6E1414]/25 transition-colors group-hover:bg-[#6E1414] group-hover:text-[#F4ECE0]">
                  <Play className="w-3 h-3" />
                  <span>Play</span>
                </span>
              </div>
            </button>
            <figcaption className="mt-3 pt-2 border-t border-[#1E1B18]/15 flex items-baseline justify-between gap-3">
              <div>
                <p className="font-serif text-[1.1rem] font-bold text-[#1E1B18]">
                  {ORIGIN_VIDEOS[1].title}
                </p>
                <p className="text-[0.8rem] text-[#5A5147]">{ORIGIN_VIDEOS[1].caption}</p>
              </div>
              <span className="text-[0.72rem] font-semibold text-[#6E1414] tabular-nums shrink-0">
                {ORIGIN_VIDEOS[1].index}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Fullscreen Video Lightbox Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/80 backdrop-blur-xs p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: "calc(var(--shell-min-h, 100vh) * 0.9)" }}
            className="relative flex flex-col overflow-hidden rounded-sm border border-[#D8B45A]/60 bg-[#1E1B18] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video player"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1E1B18]/75 border border-[#F4ECE0]/25 text-[#F4ECE0] hover:bg-[#6E1414] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <video
              src={activeVideo.src}
              controls
              autoPlay
              playsInline
              style={{ maxHeight: "calc(var(--shell-min-h, 100vh) * 0.78)" }}
              className="w-auto max-w-[460px] object-contain bg-black"
            />

            <div className="px-5 py-3 bg-[#1E1B18] text-[#F4ECE0] border-t border-[#F4ECE0]/10">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D8B45A]">
                Film {activeVideo.index}
              </p>
              <p className="font-serif text-[1.15rem] font-bold">{activeVideo.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
