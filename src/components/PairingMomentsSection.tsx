import { ArrowRight, Coffee, Film, Laptop } from "lucide-react";
import { FlavourProduct, KOSHI_PRODUCTS } from "@/data/products";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";
import { ProductImage } from "./ProductImage";

interface PairingMomentsSectionProps {
  onSelectProduct: (product: FlavourProduct) => void;
}

const MOMENTS = [
  {
    id: "chai-time",
    productId: "classic-salted",
    number: "01",
    time: "Evening Tea",
    title: "With Masala Chai",
    description:
      "Crisp, lightly salted makhana that goes straight into a bowl beside your evening cup of chai.",
    pairingLabel: "Classic Salted",
    highlight: "Lightly Salted · 145 g",
    icon: Coffee,
  },
  {
    id: "desk-fuel",
    productId: "unflavoured",
    number: "02",
    time: "Workday Snack",
    title: "At Your Desk",
    description:
      "Pure whole roasted makhana with nothing added — crisp, light, and easy to season your way.",
    pairingLabel: "Plain Makhana",
    highlight: "Whole Seeds · 200 g",
    icon: Laptop,
  },
  {
    id: "evening-bowl",
    productId: "peri-peri",
    number: "03",
    time: "Late-Night Craving",
    title: "Pass the Bowl",
    description:
      "Bold Peri Peri or Tangy Cheese roasted in olive oil, when you want crunch without deep-fried chips.",
    pairingLabel: "Peri Peri",
    highlight: "Bold Spice · Never Fried",
    icon: Film,
  },
];

export function PairingMomentsSection({ onSelectProduct }: PairingMomentsSectionProps) {
  return (
    <section
      aria-labelledby="pairing-moments-heading"
      className="relative overflow-hidden paper-grain py-14 sm:py-20"
    >
      {/* Subtle Mithila Bird Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute top-10 right-8 w-20 opacity-20"
      >
        <img
          src={getWebpSrc("/images/mithila2/bird.webp")}
          srcSet={getWebpSrcSet("/images/mithila2/bird.webp")}
          sizes="80px"
          width={1200}
          height={1200}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10">
        {/* Editorial Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#1E1B18]/15">
          <div>
            <div className="flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#6E1414]">
              <span className="h-px w-6 bg-[#6E1414]/45" />
              <span>When to Enjoy</span>
            </div>
            <h2
              id="pairing-moments-heading"
              className="mt-2 font-serif text-[1.95rem] sm:text-[2.55rem] font-bold tracking-[-0.02em] leading-[1.08] text-[#1E1B18]"
            >
              Made for Your Day
            </h2>
          </div>

          <p className="text-[0.92rem] sm:text-[0.95rem] leading-[1.55] text-[#5A5147] max-w-sm md:text-right">
            Pick a flavour to check its ingredients and nutrition.
          </p>
        </div>

        {/* 3 Responsive Ritual Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {MOMENTS.map((moment) => {
            const Icon = moment.icon;
            const product =
              KOSHI_PRODUCTS.find((p) => p.id === moment.productId) ?? KOSHI_PRODUCTS[0];

            return (
              <button
                key={moment.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                className="group text-left flex flex-col justify-between rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] p-6 sm:p-7 shadow-[0_10px_26px_-16px_rgba(30,27,24,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6E1414]/35 hover:shadow-[0_18px_34px_-16px_rgba(110,20,20,0.22)] active:scale-[0.99] cursor-pointer touch-manipulation"
              >
                <div>
                  {/* Top Row: Ritual Badge + Product Stage */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9DEC9]/80 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#6E1414]">
                        <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                        <span>{moment.time}</span>
                      </span>
                      <p
                        aria-hidden="true"
                        className="font-serif text-[1.4rem] font-bold text-[#6E1414]/35 leading-none tabular-nums"
                      >
                        {moment.number}
                      </p>
                    </div>

                    <div
                      style={{ backgroundColor: product.accentBg }}
                      className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-[#D8B45A]/55 p-2 transition-transform duration-300 group-hover:scale-105"
                    >
                      <div className="h-20 flex items-center justify-center drop-shadow-[0_6px_8px_rgba(30,27,24,0.2)]">
                        <ProductImage
                          product={product}
                          sizes="96px"
                          ariaHidden
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-5 font-serif text-[1.45rem] font-bold text-[#1E1B18] group-hover:text-[#6E1414] transition-colors">
                    {moment.title}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-[1.65] text-[#5A5147]">
                    {moment.description}
                  </p>
                </div>

                <div className="mt-auto pt-6">
                  <div className="pt-4 border-t border-[#1E1B18]/10 flex items-center justify-between gap-2 sm:gap-3">
                    <span className="text-[0.72rem] font-semibold uppercase tracking-[0.11em] text-[#5A5147] truncate">
                      {moment.highlight}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-[#6E1414] shrink-0 whitespace-nowrap">
                      <span className="underline underline-offset-4 decoration-[#D8B45A] decoration-2">
                        {moment.pairingLabel}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
