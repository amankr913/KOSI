import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { KOSHI_PRODUCTS, FlavourProduct } from "@/data/products";
import { ensureGsap, prefersReducedMotion } from "@/lib/gsap";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";
import { ProductImage } from "./ProductImage";

interface FlavoursSectionProps {
  onSelectProduct: (product: FlavourProduct) => void;
  headingLevel?: "h1" | "h2";
}

interface AlcoveMeta {
  index: string;
  note: string;
  gradient: string;
  spotlight: string;
  specLabel: string;
}

const ALCOVE_META: Record<string, AlcoveMeta> = {
  "classic-salted": {
    index: "01",
    note: "Salt & Pepper",
    gradient:
      "radial-gradient(ellipse 80% 68% at 50% 34%, #526C48 0%, #374B30 58%, #24331F 100%)",
    spotlight: "rgba(244, 236, 224, 0.2)",
    specLabel: "145 g · 8.32 g Protein",
  },
  "peri-peri": {
    index: "02",
    note: "Chilli & Mango",
    gradient:
      "radial-gradient(ellipse 80% 68% at 50% 34%, #AA2C26 0%, #831A1A 56%, #520E0E 100%)",
    spotlight: "rgba(244, 220, 190, 0.22)",
    specLabel: "145 g · 8.72 g Protein",
  },
  cheese: {
    index: "03",
    note: "Savoury Cheese",
    gradient:
      "radial-gradient(ellipse 80% 68% at 50% 34%, #E6AB3B 0%, #C8881C 58%, #96600B 100%)",
    spotlight: "rgba(255, 248, 224, 0.28)",
    specLabel: "145 g · 8.79 g Protein",
  },
  unflavoured: {
    index: "04",
    note: "Unseasoned",
    gradient:
      "radial-gradient(ellipse 80% 68% at 50% 34%, #9C7D5A 0%, #7C6042 58%, #58422B 100%)",
    spotlight: "rgba(250, 245, 236, 0.24)",
    specLabel: "200 g · Whole Seeds",
  },
};

export function FlavoursSection({
  onSelectProduct,
  headingLevel = "h2",
}: FlavoursSectionProps) {
  const HeadingTag = headingLevel;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsap();

    const ctx = gsap.context(() => {
      gsap.from("[data-range-card]", {
        y: 16,
        duration: 0.45,
        stagger: 0.06,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: "[data-range-grid]",
          start: "top 92%",
          once: true,
        },
      });
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="our-range"
      ref={sectionRef}
      className="relative scroll-mt-16 lg:scroll-mt-[72px] overflow-hidden paper-grain py-10 sm:py-14 lg:py-16"
    >
      {/* Flanking Mithila Flowering Branches */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 -left-2 w-44 xl:w-60 opacity-25 z-0"
      >
        <img
          src="/images/2.svg"
          width={1366}
          height={768}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 -right-2 w-44 xl:w-60 opacity-25 z-0"
      >
        <img
          src="/images/3.svg"
          width={1366}
          height={768}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-10">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-xl mx-auto">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#6E1414]">
            Slow-Roasted · Mithila, Bihar
          </p>
          <div className="mt-1.5 flex items-center justify-center gap-3 sm:gap-5">
            <span className="h-px w-8 sm:w-16 bg-[#6E1414]/35" />
            <HeadingTag className="font-serif text-[2.2rem] sm:text-[2.95rem] font-bold tracking-[-0.025em] leading-[1.05] text-[#6E1414]">
              Our Range
            </HeadingTag>
            <span className="h-px w-8 sm:w-16 bg-[#6E1414]/35" />
          </div>
          <p className="mt-2.5 text-[0.94rem] sm:text-[0.98rem] leading-[1.55] text-[#5A5147] text-balance">
            Four Mithila makhana variants — select any jar for tasting notes, ingredients, and
            full nutrition.
          </p>
        </div>

        {/* 4 Framed Mithila Window Showcase Cards */}
        <div
          data-range-grid
          className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {KOSHI_PRODUCTS.map((product, idx) => {
            const meta = ALCOVE_META[product.id] ?? {
              index: String(idx + 1).padStart(2, "0"),
              note: "Roasted Makhana",
              gradient: product.archColor,
              spotlight: "rgba(250, 245, 236, 0.2)",
              specLabel: product.nutritionPer100g
                ? `${product.netWeight} · ${product.nutritionPer100g.protein} Protein`
                : product.netWeight,
            };

            return (
              <article
                key={product.id}
                id={product.id}
                data-range-card
                className="scroll-mt-24 flex"
              >
                {/* Stationary hit box prevents bottom-edge hover jitter */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  aria-label={`Inspect ${product.name} (${product.netWeight}) details and nutrition`}
                  className="group relative w-full h-full flex flex-col text-left rounded-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6E1414] focus-visible:ring-offset-3 focus-visible:ring-offset-[#F4ECE0] cursor-pointer touch-manipulation"
                >
                  {/* Visual card frame lifts on GPU transform only (zero box-shadow repaint) */}
                  <div className="relative w-full h-full flex flex-col rounded-[12px] border border-[#6E1414]/18 bg-[#FAF5EC] p-3.5 sm:p-4 shadow-[0_14px_30px_-18px_rgba(30,27,24,0.24),inset_0_1px_0_rgba(255,253,248,0.85)] transform-gpu will-change-transform transition-[transform,border-color] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none group-hover:-translate-y-1.5 group-hover:border-[#6E1414]/38">
                    {/* Pre-rendered hover elevation shadow faded via GPU opacity */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-px rounded-[12px] shadow-[0_24px_44px_-18px_rgba(110,20,20,0.28)] opacity-0 transition-opacity duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:opacity-100"
                    />

                    {/* Recessed Mithila Jharokha Window Frame */}
                    <div className="relative w-full">
                      {/* Outer Window Arch Molding */}
                      <div className="relative mx-auto w-full aspect-[4/4.35] rounded-t-[999px] rounded-b-[4px] overflow-hidden border-t-2 border-x-2 border-[#D8B45A]/75 border-b border-b-[#6E1414]/18 shadow-[inset_0_18px_36px_rgba(0,0,0,0.32),inset_0_2px_6px_rgba(0,0,0,0.24)]">
                        {/* Deep Directional Recessed Interior */}
                        <div
                          aria-hidden="true"
                          style={{ background: meta.gradient }}
                          className="absolute inset-0"
                        />

                        {/* Warm Top-Down Window Light (GPU opacity) */}
                        <div
                          aria-hidden="true"
                          style={{
                            background: `radial-gradient(ellipse 68% 58% at 50% 36%, ${meta.spotlight} 0%, transparent 72%)`,
                          }}
                          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:opacity-100"
                        />

                        {/* Inner Double-Hairline Arch Molding */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-[6px] top-[6px] bottom-2.5 rounded-t-[999px] border-t border-x border-[#D8B45A]/45"
                        />

                        {/* Subtle Lotus Crest at Arch Apex (no animated CSS filter) */}
                        <img
                          src={getWebpSrc("/images/mithila2/lotus.png")}
                          srcSet={getWebpSrcSet("/images/mithila2/lotus.png")}
                          sizes="40px"
                          width={1200}
                          height={1200}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          className="pointer-events-none absolute top-3.5 left-1/2 -translate-x-1/2 w-9 h-9 object-contain opacity-45 transform-gpu transition-[transform,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none group-hover:scale-110 group-hover:opacity-70"
                        />

                        {/* Ambient Inner Shadow at Bottom of Window */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-2.5 h-10 bg-gradient-to-t from-black/28 to-transparent"
                        />

                        {/* Pre-feathered radial contact shadow (GPU scaleX + opacity, zero blur filter) */}
                        <div
                          aria-hidden="true"
                          style={{
                            background:
                              "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,0,0,0.56) 0%, rgba(0,0,0,0.24) 48%, rgba(0,0,0,0) 76%)",
                          }}
                          className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 h-4 w-[62%] opacity-85 transform-gpu will-change-transform transition-[transform,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-x-110 group-hover:scale-y-90 group-hover:opacity-45"
                        />

                        {/* Optically Centered Product Standing on the Window Sill (pure GPU transform, no drop-shadow repaint) */}
                        <div className="relative z-10 h-full w-full flex items-end justify-center pt-11 pb-3">
                          <div className="h-full flex items-end justify-center transform-gpu will-change-transform transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none group-hover:-translate-y-2.5 group-hover:scale-[1.035]">
                            <ProductImage
                              product={product}
                              sizes="(max-width: 639px) 62vw, (max-width: 1023px) 28vw, 220px"
                              loading="lazy"
                            />
                          </div>
                        </div>

                        {/* Carved Sandstone Window Sill Inside Bottom Edge */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5 bg-gradient-to-b from-[#EDE0CA] via-[#E2D0B2] to-[#CBB38E] border-t border-[#FFF8EB]/80 shadow-[0_-2px_6px_rgba(0,0,0,0.18)]"
                        />
                      </div>
                    </div>

                    {/* Card Body — Apothecary Index + Title + Aligned Footer */}
                    <div className="mt-4 px-0.5 flex-1 flex flex-col justify-between gap-3.5">
                      <div>
                        <div className="flex items-baseline justify-between gap-2 mb-1.5">
                          <span className="shrink-0 whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#6E1414] tabular-nums">
                            No. {meta.index}
                          </span>
                          <span className="text-[0.72rem] font-medium uppercase tracking-[0.08em] text-[#5A5147] truncate">
                            {meta.note}
                          </span>
                        </div>

                        <h3 className="font-serif text-[1.3rem] font-bold tracking-[-0.015em] leading-[1.2] text-[#1E1B18] transition-colors duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#6E1414]">
                          {product.shortName}
                        </h3>
                        <p className="mt-1 text-[0.85rem] leading-[1.48] text-[#5A5147] line-clamp-2">
                          {product.tagline}.
                        </p>
                      </div>

                      <div className="mt-auto pt-3 border-t border-[#1E1B18]/10 flex flex-col gap-2">
                        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#5A5147] tabular-nums">
                          {meta.specLabel}
                        </p>

                        <div className="flex items-center justify-between gap-2">
                          <span className="relative text-[0.82rem] font-semibold text-[#6E1414]">
                            <span>View Details</span>
                            <span
                              aria-hidden="true"
                              className="block h-[2px] w-full bg-[#D8B45A] origin-left scale-x-0 transform-gpu transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-x-100 group-focus-visible:scale-x-100"
                            />
                          </span>
                          <span
                            aria-hidden="true"
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#6E1414] text-[#F4ECE0] transform-gpu transition-[transform,background-color] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-1 group-hover:bg-[#831A1A]"
                          >
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
