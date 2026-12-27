import { useEffect, useRef, useState } from "react";
import { Flame, Leaf, Package, Play, Sprout, X } from "lucide-react";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";
import { SmartVideo } from "./SmartVideo";

const PROCESS_STEPS = [
  {
    id: "sourced",
    title: "Sourced from Bihar Farms",
    detail: "Hand-harvested lotus seeds from Mithila wetlands.",
    icon: <Sprout className="w-5 h-5" strokeWidth={1.75} />,
  },
  {
    id: "processed",
    title: "Traditionally Processed",
    detail: "Sun-dried and gently popped for an airy crunch.",
    icon: <Leaf className="w-5 h-5" strokeWidth={1.75} />,
  },
  {
    id: "roasted",
    title: "Carefully Roasted",
    detail: "Slow-roasted in olive oil, never deep fried.",
    icon: <Flame className="w-5 h-5" strokeWidth={1.75} />,
  },
  {
    id: "packed",
    title: "Packed with Care",
    detail: "Sealed fresh in 145 g recyclable jars.",
    icon: <Package className="w-5 h-5" strokeWidth={1.75} />,
  },
];

interface ProcessSectionProps {
  headingLevel?: "h1" | "h2";
}

export function ProcessSection({ headingLevel = "h2" }: ProcessSectionProps = {}) {
  const HeadingTag = headingLevel;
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
    if (!videoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [videoOpen]);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-process-line]", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        ease: "power3.inOut",
        immediateRender: false,
        scrollTrigger: {
          trigger: "[data-process-steps]",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from("[data-process-step]", {
        y: 18,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: "[data-process-steps]",
          start: "top 85%",
          once: true,
        },
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden paper-grain py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div className="relative rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] px-5 py-8 sm:px-10 sm:py-14 shadow-[0_14px_34px_-18px_rgba(30,27,24,0.16)]">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#1E1B18]/75 mb-2">
              <span className="h-px w-8 sm:w-10 bg-[#6E1414]/40" />
              <span>Our Process</span>
              <span className="h-px w-8 sm:w-10 bg-[#6E1414]/40" />
            </div>
            <HeadingTag className="font-serif text-[2rem] sm:text-[2.75rem] font-bold tracking-[-0.02em] text-[#6E1414]">
              From Farm to Pack
            </HeadingTag>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
            <div aria-hidden="true" className="hidden lg:flex lg:col-span-2 justify-center">
              <img
                src={getWebpSrc("/images/mithila2/elephant.png")}
                srcSet={getWebpSrcSet("/images/mithila2/elephant.png")}
                sizes="180px"
                width={1200}
                height={900}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full max-w-[180px] h-auto object-contain"
              />
            </div>

            <div data-process-steps className="lg:col-span-8 relative">
              <div
                data-process-line
                aria-hidden="true"
                className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px bg-[#6E1414]/35"
              />

              <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.id}
                    data-process-step
                    className="flex flex-col items-center text-center"
                  >
                    <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#6E1414]/55 bg-[#F4ECE0] text-[#6E1414] shadow-sm">
                      {step.icon}
                    </span>
                    <h3 className="mt-4 text-[0.92rem] font-semibold leading-[1.35] text-[#1E1B18]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[0.8rem] leading-[1.45] text-[#5A5147]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div aria-hidden="true" className="hidden lg:flex lg:col-span-2 justify-center">
              <img
                src={getWebpSrc("/images/mithila2/camel.png")}
                srcSet={getWebpSrcSet("/images/mithila2/camel.png")}
                sizes="180px"
                width={1200}
                height={900}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full max-w-[180px] h-auto object-contain -scale-x-100"
              />
            </div>
          </div>

          {/* Process Film Feature */}
          <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#6E1414]/15 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
            <div className="lg:col-span-5 flex justify-center">
              <button
                type="button"
                onClick={openVideo}
                aria-label="Watch how makhana is made with sound"
                className="group relative w-full max-w-[290px] aspect-[9/15] overflow-hidden rounded-2xl border-2 border-[#D8B45A]/70 bg-[#1E1B18] shadow-[0_18px_36px_-16px_rgba(30,27,24,0.32)] cursor-pointer"
              >
                <SmartVideo
                  src="/videos/how-makhana-is-made.mp4"
                  poster="/images/posters/process-video-poster.webp"
                  priority="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B18]/75 via-transparent to-[#1E1B18]/20"
                />
                <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#1E1B18]/65 backdrop-blur-xs border border-[#D8B45A]/50 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#F4ECE0] transition-colors group-hover:bg-[#6E1414]">
                  <Play className="w-3 h-3 text-[#D8B45A]" />
                  <span>Watch</span>
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 text-left text-[#F4ECE0]">
                  <p className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-[#D8B45A]">
                    Process Film
                  </p>
                  <p className="font-serif text-[1.15rem] font-bold leading-tight">
                    Lotus Seed to Makhana
                  </p>
                </div>
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#6E1414]">
                <span className="h-px w-6 bg-[#6E1414]/45" />
                <span>Inside the Process</span>
              </div>
              <h3 className="mt-2 font-serif text-[1.75rem] sm:text-[2.15rem] font-bold tracking-[-0.02em] leading-[1.12] text-[#1E1B18]">
                How Makhana Is Made
              </h3>
              <p className="mt-3 text-[0.94rem] sm:text-[0.96rem] leading-[1.7] text-[#5A5147] max-w-xl">
                From harvesting lotus seeds underwater in Bihar&apos;s ponds to sun-drying,
                popping, and roasting in olive oil. See how each 145 g jar comes together.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {[
                  { num: "01", title: "Underwater Harvest", desc: "Collected from Euryale ferox lotus pods in Mithila ponds." },
                  { num: "02", title: "Sun-Dried & Graded", desc: "Cleaned, dried in natural sunlight, and sorted for size." },
                  { num: "03", title: "Popped & Slow-Roasted", desc: "Gently popped and roasted in olive oil—never deep fried." },
                  { num: "04", title: "Sealed Fresh", desc: "Seasoned cleanly and packed inside 145 g airtight jars." },
                ].map((stage) => (
                  <div
                    key={stage.num}
                    className="rounded-xl border border-[#1E1B18]/10 bg-[#F4ECE0]/70 p-4"
                  >
                    <p className="font-serif text-[0.95rem] font-bold text-[#6E1414]">
                      {stage.num} · {stage.title}
                    </p>
                    <p className="mt-1 text-[0.8rem] leading-[1.45] text-[#5A5147]">
                      {stage.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Lightbox Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="How Makhana Is Made"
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
                className="flex flex-col items-center justify-center gap-4 px-8 py-14 text-center text-[#F4ECE0] w-[min(92vw,380px)]"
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
                src="/videos/how-makhana-is-made.mp4"
                poster="/images/posters/process-video-poster.webp"
                controls
                autoPlay
                playsInline
                onError={() => setVideoError(true)}
                className="w-auto max-w-[min(92vw,460px)] max-h-[78dvh] object-contain bg-black"
              />
            )}
            <div className="px-5 py-3 bg-[#1E1B18] text-[#F4ECE0] border-t border-[#F4ECE0]/10">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D8B45A]">
                Process Film
              </p>
              <p className="font-serif text-[1.15rem] font-bold">
                From Lotus Seed to Makhana
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
