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
        stagger: 0.05,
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
      className="relative scroll-mt-16 lg:scroll-mt-[72px] overflow-hidden paper-grain py-12 sm:py-16 lg:py-18"
    >
      {/* Flanking Mithila Flowering Branches */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-8 -left-2 w-44 xl:w-60 opacity-30 z-0"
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
        className="pointer-events-none hidden lg:block absolute top-8 -right-2 w-44 xl:w-60 opacity-30 z-0"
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

      <div className="relative z-10 mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto">
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-10 sm:w-16 bg-[#6E1414]/40" />
            <HeadingTag className="font-serif text-[2.1rem] sm:text-[2.8rem] font-bold tracking-[-0.02em] text-[#6E1414]">
              Our Range
            </HeadingTag>
            <span className="h-px w-10 sm:w-16 bg-[#6E1414]/40" />
          </div>
          <p className="mt-2 text-[0.95rem] sm:text-[0.98rem] text-[#1E1B18]/80">
            Four delicious ways to enjoy slow-roasted makhana.
          </p>
        </div>

        {/* 4 Arched Flavour Cards */}
        <div
          data-range-grid
          className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {KOSHI_PRODUCTS.map((product) => (
            <article
              key={product.id}
              id={product.id}
              data-range-card
              onClick={() => onSelectProduct(product)}
              className="group relative scroll-mt-24 flex flex-col justify-between rounded-xl border border-[#6E1414]/15 bg-[#FAF5EC] p-4 shadow-[0_10px_26px_-14px_rgba(30,27,24,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6E1414]/35 hover:shadow-[0_18px_36px_-14px_rgba(110,20,20,0.22)] active:scale-[0.99] cursor-pointer touch-manipulation"
            >
              {/* Pointed Mithila Arch Backdrop */}
              <div className="relative pt-1 px-1">
                <div
                  style={{ backgroundColor: product.archColor }}
                  className="relative mx-auto aspect-[4/4.3] w-full rounded-t-[999px] border-t-2 border-x-2 border-[#D8B45A]/55 overflow-hidden flex items-end justify-center pt-10 pb-2"
                >
                  {/* Subtle Lotus Crest at Arch Apex */}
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
                    className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 w-10 h-10 object-contain opacity-35 brightness-150 transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Real POKHAR Jar */}
                  <div className="relative h-[86%] flex items-end justify-center drop-shadow-[0_12px_16px_rgba(0,0,0,0.28)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2.5 group-hover:scale-[1.05]">
                    <ProductImage
                      product={product}
                      sizes="(max-width: 639px) 60vw, (max-width: 1023px) 28vw, 220px"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Card Body — pinned top titles + pinned bottom meta/CTA for cross-card alignment */}
              <div className="mt-4 px-1 pb-1 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-serif text-[1.22rem] font-bold text-[#1E1B18] leading-[1.25]">
                    {product.shortName}
                  </h3>
                  <p className="mt-1.5 text-[0.84rem] leading-[1.45] text-[#5A5147] line-clamp-2">
                    {product.tagline}.
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2.5 pt-3 border-t border-[#1E1B18]/8">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#6E1414] leading-snug">
                    {product.netWeight}
                    {product.nutritionPer100g ? ` · ${product.nutritionPer100g.protein} Protein` : ""}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    aria-label={`View ${product.name} details`}
                    className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#6E1414] text-[#F4ECE0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-[#831A1A] cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
