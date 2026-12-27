import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";
import { SmartVideo } from "./SmartVideo";

const INGREDIENT_FACTS = [
  { label: "Trans Fat", value: "0g" },
  { label: "Cholesterol", value: "0mg" },
  { label: "Dietary Fibre", value: "~14.8g / 100g" },
];

export function CraftIngredientSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoKey, setVideoKey] = useState(0);

  const openVideo = () => {
    setVideoError(false);
    setVideoOpen(true);
  };

  const closeVideo = () => {
    setVideoError(false);
    setVideoOpen(false);
  };

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-craft-reveal]", {
        y: 22,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!videoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [videoOpen]);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative overflow-hidden section-parchment-alt border-b border-[#6E1414]/15 py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-8">
          {/* Left Full-Height Mithila Deer */}
          <div
            data-craft-reveal
            aria-hidden="true"
            className="hidden lg:flex lg:col-span-2 justify-start self-end"
          >
            <img
              src={getWebpSrc("/images/mithila2/deer.png")}
              srcSet={getWebpSrcSet("/images/mithila2/deer.png")}
              sizes="180px"
              width={900}
              height={1200}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full max-w-[180px] h-auto object-contain"
            />
          </div>

          {/* Center Editorial Card: Portrait 9:16 Video + Story & Nutrition */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-9 items-center rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] p-5 sm:p-8 lg:p-10 shadow-[0_14px_34px_-18px_rgba(30,27,24,0.18)]">
            {/* Portrait 9:16 Video Stage */}
            <div data-craft-reveal className="md:col-span-5 flex justify-center">
              <button
                type="button"
                onClick={openVideo}
                aria-label="Watch makhana harvesting and making video with sound"
                className="group relative w-full max-w-[270px] aspect-[9/16] overflow-hidden rounded-2xl border-2 border-[#D8B45A]/75 bg-[#1E1B18] shadow-[0_18px_36px_-16px_rgba(30,27,24,0.34)] text-left cursor-pointer touch-manipulation"
              >
                <SmartVideo
                  src="/videos/videoplayback.mp4"
                  poster="/images/NEW22.jpg"
                  priority="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B18]/85 via-transparent to-[#1E1B18]/20"
                />
                <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#1E1B18]/70 backdrop-blur-xs border border-[#D8B45A]/55 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#F4ECE0] transition-colors group-hover:bg-[#6E1414]">
                  <Play className="w-3 h-3 text-[#D8B45A] fill-current" />
                  <span>Watch</span>
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#F4ECE0]">
                  <p className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#D8B45A]">
                    Harvest &amp; Making
                  </p>
                  <p className="mt-0.5 font-serif text-[1.15rem] font-bold leading-snug">
                    From Mithila Ponds to Popped Crunch
                  </p>
                </div>
              </button>
            </div>

            {/* Right Editorial Copy + Nutrition + Roasted Bowl Inset */}
            <div data-craft-reveal className="md:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#6E1414] mb-2">
                  <span className="h-px w-6 bg-[#6E1414]/45" />
                  <span>The Ingredient</span>
                </div>
                <h2 className="font-serif text-[1.85rem] sm:text-[2.35rem] font-bold tracking-[-0.02em] leading-[1.1] text-[#1E1B18]">
                  What is Makhana?
                </h2>
                <p className="mt-3.5 text-[0.94rem] sm:text-[0.98rem] leading-[1.7] text-[#5A5147]">
                  Popped from the seeds of the{" "}
                  <em className="italic text-[#1E1B18]">Euryale ferox</em> lotus plant, makhana has
                  been grown in Mithila&apos;s wetlands for generations. Farmers gather the dark
                  seeds by hand, sun-dry them, pop them over heat, and we slow-roast every batch
                  in olive oil instead of deep-frying.
                </p>
              </div>

              {/* Nutrition Highlights */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {INGREDIENT_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-[#1E1B18]/10 bg-[#F4ECE0]/80 px-3 py-3 text-center"
                  >
                    <p className="font-serif text-[1.05rem] sm:text-[1.2rem] font-bold text-[#6E1414] leading-tight">
                      {fact.value}
                    </p>
                    <p className="mt-1 text-[0.65rem] sm:text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-[#5A5147]">
                      {fact.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Roasted Bowl Pairing Strip */}
              <div className="flex items-center gap-4 rounded-xl border border-[#D8B45A]/45 bg-[#F4ECE0]/60 p-3">
                <img
                  src={getWebpSrc("/images/about-makhana.jpg")}
                  srcSet={getWebpSrcSet("/images/about-makhana.jpg")}
                  sizes="88px"
                  width={1152}
                  height={864}
                  alt="Slow-roasted makhana served in a carved wooden bowl"
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-20 sm:h-18 sm:w-22 shrink-0 rounded-lg object-cover border border-[#1E1B18]/10"
                />
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#6E1414]">
                    Small-Batch Olive Oil Roast
                  </p>
                  <p className="mt-0.5 text-[0.82rem] leading-[1.45] text-[#5A5147]">
                    Crisp, light texture with clean seasoning and zero artificial preservatives.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Full-Height Mithila Peacock */}
          <div
            data-craft-reveal
            aria-hidden="true"
            className="hidden lg:flex lg:col-span-2 justify-end self-end"
          >
            <img
              src={getWebpSrc("/images/mithila2/peacock.png")}
              srcSet={getWebpSrcSet("/images/mithila2/peacock.png")}
              sizes="180px"
              width={900}
              height={1200}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full max-w-[180px] h-auto object-contain -scale-x-100"
            />
          </div>
        </div>
      </div>

      {/* Portrait Video Lightbox Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Makhana Harvesting and Making"
          onClick={closeVideo}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/80 backdrop-blur-xs p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col max-h-[90dvh] overflow-hidden rounded-2xl border border-[#D8B45A]/50 bg-[#1E1B18] shadow-2xl"
          >
            <button
              type="button"
              onClick={closeVideo}
              aria-label="Close video player"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1E1B18]/75 border border-[#F4ECE0]/25 text-[#F4ECE0] hover:bg-[#6E1414] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            {videoError ? (
              <div
                role="alert"
                className="flex flex-col items-center justify-center gap-4 px-8 py-14 text-center text-[#F4ECE0] w-[min(90vw,380px)]"
              >
                <p className="font-serif text-lg font-bold">Video unavailable</p>
                <p className="text-sm text-[#F4ECE0]/75">
                  We could not load this video. Check your connection and try again.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setVideoError(false);
                      setVideoKey((k) => k + 1);
                    }}
                    className="rounded-full bg-[#F4ECE0] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6E1414] hover:bg-[#D8B45A] cursor-pointer"
                  >
                    Retry
                  </button>
                  <button
                    type="button"
                    onClick={closeVideo}
                    className="rounded-full border border-[#F4ECE0]/35 px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4ECE0] hover:bg-[#F4ECE0]/15 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <video
                key={videoKey}
                src="/videos/videoplayback.mp4"
                poster="/images/NEW22.jpg"
                controls
                autoPlay
                playsInline
                onError={() => setVideoError(true)}
                className="w-auto max-w-[min(90vw,420px)] max-h-[78dvh] aspect-[9/16] object-contain bg-black"
              />
            )}
            <div className="px-5 py-3 bg-[#1E1B18] text-[#F4ECE0] border-t border-[#F4ECE0]/10">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D8B45A]">
                Harvest &amp; Making
              </p>
              <p className="font-serif text-[1.1rem] font-bold">
                From Mithila Ponds to Popped Crunch
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
