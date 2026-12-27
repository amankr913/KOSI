import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { MithilaDivider } from "./MithilaDivider";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";

interface CtaBannerSectionProps {
  onOpenFindNearYou: () => void;
}

export function CtaBannerSection({ onOpenFindNearYou }: CtaBannerSectionProps) {
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !bannerRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-cta-banner]", {
        y: 20,
        duration: 0.75,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: bannerRef.current,
          start: "top 88%",
          once: true,
        },
      });
      ScrollTrigger.refresh();
    }, bannerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={bannerRef} className="paper-grain pt-10 sm:pt-12 pb-0">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pb-10 sm:pb-14">
        <div
          data-cta-banner
          className="relative overflow-hidden rounded-2xl border border-[#D8B45A]/35 bg-[#6E1414] text-[#F4ECE0] px-6 py-8 sm:px-10 lg:px-12 sm:py-10 shadow-[0_18px_40px_-16px_rgba(110,20,20,0.45)]"
        >
          <img
            src={getWebpSrc("/images/mithila2/lotus.png")}
            srcSet={getWebpSrcSet("/images/mithila2/lotus.png")}
            sizes="96px"
            width={1200}
            height={1200}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none hidden sm:block absolute right-6 top-1/2 -translate-y-1/2 w-24 h-24 object-contain opacity-25"
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
              <img
                src={getWebpSrc("/images/mithila2/vase.png")}
                srcSet={getWebpSrcSet("/images/mithila2/vase.png")}
                sizes="96px"
                width={900}
                height={1200}
                alt="Hand-painted Mithila terracotta vase"
                loading="lazy"
                decoding="async"
                className="w-20 h-24 sm:w-24 sm:h-28 shrink-0 object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.3)]"
              />

              <div>
                <h2 className="font-serif text-[1.75rem] sm:text-[2.2rem] font-bold tracking-[-0.02em] text-[#F4ECE0]">
                  Find POKHAR Near You
                </h2>
                <p className="mt-1.5 text-[0.92rem] sm:text-[0.95rem] text-[#F4ECE0]/82 max-w-md">
                  Pick up all four roasted flavours at local grocers and stockists across
                  Jharkhand.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 shrink-0">
              <div className="hidden sm:block w-28 h-20 overflow-hidden rounded-lg border border-[#D8B45A]/50 mr-2">
                <img
                  src={getWebpSrc("/images/our-story.jpg")}
                  srcSet={getWebpSrcSet("/images/our-story.jpg")}
                  sizes="112px"
                  width={1152}
                  height={864}
                  alt="Roasted makhana and natural spices"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <button
                type="button"
                onClick={onOpenFindNearYou}
                className="group inline-flex w-auto items-center justify-center gap-2.5 rounded-full bg-[#F4ECE0] px-7 py-3 text-[0.9rem] font-semibold text-[#6E1414] transition-colors hover:bg-[#D8B45A] hover:text-[#1E1B18] cursor-pointer touch-manipulation"
              >
                <span>Find Near You</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <MithilaDivider variant="footer" />
    </section>
  );
}
