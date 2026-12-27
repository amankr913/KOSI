import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";

const CRAFT_PILLARS = [
  {
    num: "01",
    title: "Mithila Harvest",
    detail: "Hand-harvested lotus seeds grown in Bihar's traditional wetland ponds.",
  },
  {
    num: "02",
    title: "Olive Oil Slow-Roast",
    detail: "Roasted slowly in olive oil for an airy crunch, never deep fried.",
  },
  {
    num: "03",
    title: "Clean Everyday Snack",
    detail: "8.3–8.8g protein and ~14.8g fibre per 100g, with 0g trans fat.",
  },
];

export function LandingStoryTeaser() {
  return (
    <section
      aria-labelledby="landing-craft-heading"
      className="relative overflow-hidden section-parchment-alt border-t border-[#6E1414]/15 py-12 sm:py-20"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-14">
          {/* Double-Border Print-Framed Photograph + Secondary Inset */}
          <div className="lg:col-span-5 relative pb-4 sm:pb-6">
            <div className="relative border border-[#1E1B18]/22 bg-[#FAF5EC] p-2.5 shadow-[0_18px_38px_-22px_rgba(30,27,24,0.3)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/NEW22.jpg"
                  alt="Bihar farmers harvesting lotus seeds in Mithila ponds — Before it's premium, it's personal"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute bottom-3 -right-3 -z-0 h-[calc(100%-1.5rem)] w-full border border-[#6E1414]/25"
            />
            <div className="hidden sm:block absolute -bottom-2 -left-3 z-10 w-36 overflow-hidden rounded-lg border-2 border-[#FAF5EC] bg-[#FAF5EC] shadow-lg">
              <img
                src={getWebpSrc("/images/about-makhana.jpg")}
                srcSet={getWebpSrcSet("/images/about-makhana.jpg")}
                sizes="144px"
                width={1152}
                height={864}
                alt="Slow-roasted POKHAR makhana in a carved wooden bowl"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          {/* Unboxed Editorial Copy Directly on Textured Parchment */}
          <div className="lg:col-span-7">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#6E1414]">
              From Mithila, Bihar
            </p>

            <h2
              id="landing-craft-heading"
              className="mt-2 font-serif text-[1.95rem] sm:text-[2.55rem] font-bold tracking-[-0.02em] leading-[1.1] text-[#1E1B18]"
            >
              Grown in Bihar Ponds. Roasted in Small Batches.
            </h2>

            <p className="mt-4 text-[0.95rem] sm:text-[1rem] leading-[1.7] text-[#5A5147] max-w-xl">
              Real makhana starts in the wetlands of Mithila. We clean, grade, and slow-roast each
              batch in olive oil so the crunch holds up from the first handful to the last.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 pt-6 border-t border-[#1E1B18]/18">
              {CRAFT_PILLARS.map((pillar) => (
                <div key={pillar.num}>
                  <span className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#6E1414] tabular-nums">
                    {pillar.num}
                  </span>
                  <h3 className="mt-1 font-serif text-[1.08rem] font-bold text-[#1E1B18]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-[0.84rem] leading-[1.5] text-[#5A5147]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-6">
              <Link
                to="/our-story"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#6E1414] px-7 py-3 text-[0.9rem] font-semibold text-[#F4ECE0] transition-colors hover:bg-[#831A1A]"
              >
                <span>Read Our Story</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
              <Link
                to="/process"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.9rem] font-semibold text-[#6E1414] underline underline-offset-4 decoration-[#D8B45A] decoration-2 hover:text-[#831A1A]"
              >
                From Farm to Pack →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
