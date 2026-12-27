import { useEffect, useState } from "react";
import { MapPin, X } from "lucide-react";
import { FlavourProduct } from "@/data/products";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";

interface ProductModalProps {
  product: FlavourProduct | null;
  onClose: () => void;
  onFindNearYou: () => void;
}

export function ProductModal({ product, onClose, onFindNearYou }: ProductModalProps) {
  const [view, setView] = useState<"overview" | "nutrition" | "label">("overview");
  const [imgFailed, setImgFailed] = useState(false);
  const [labelFailed, setLabelFailed] = useState(false);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const nutritionRows = product.nutritionPer100g
    ? [
        ["Energy", product.nutritionPer100g.energy],
        ["Protein", product.nutritionPer100g.protein],
        ["Fibre", product.nutritionPer100g.fibre],
        ["Carbohydrate", product.nutritionPer100g.carbohydrate],
        ["Total Fat", product.nutritionPer100g.fat],
        ["Unsaturated Fat", product.nutritionPer100g.unsaturatedFat],
        ["Trans Fat", product.nutritionPer100g.transFat],
        ["Cholesterol", product.nutritionPer100g.cholesterol],
        ["Sodium", product.nutritionPer100g.sodium],
      ]
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/50 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-xl bg-[#FAF5EC] border border-[#1E1B18]/15 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1E1B18]/15 bg-[#FAF5EC] text-[#1E1B18] hover:bg-[#E9DEC9] transition-colors cursor-pointer touch-manipulation"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Visual Stage */}
          <div
            style={{ backgroundColor: product.accentBg }}
            className="md:col-span-5 flex flex-col items-center justify-center p-6 sm:p-10 border-b md:border-b-0 md:border-r border-[#1E1B18]/10"
          >
            {imgFailed ? (
              <div className="flex h-[210px] w-full max-w-[192px] items-center justify-center rounded-lg border border-[#1E1B18]/12 bg-[#F4ECE0]/70 px-4 text-center text-xs font-medium text-[#5A5147]">
                Product photo unavailable
              </div>
            ) : (
              <img
                src={getWebpSrc(product.image)}
                srcSet={getWebpSrcSet(product.image)}
                sizes="(max-width: 767px) 150px, 192px"
                width={product.imageWidth}
                height={product.imageHeight}
                alt={`POKHAR Roasted Makhana — ${product.name}`}
                onError={() => setImgFailed(true)}
                className="w-auto max-w-[150px] sm:max-w-[192px] max-h-[210px] sm:max-h-[270px] object-contain drop-shadow-[0_18px_22px_rgba(30,27,24,0.18)]"
              />
            )}
            <p className="mt-3 sm:mt-4 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-[#1E1B18]/65">
              Net Wt. {product.netWeight}
            </p>
          </div>

          {/* Right Content & Tabs */}
          <div className="md:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 pr-10">
                <span
                  style={{
                    backgroundColor: product.accentPillBg,
                    color: product.accentPillText,
                  }}
                  className="inline-block rounded-full px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.18em]"
                >
                  Roasted Makhana
                </span>
                <span className="text-[0.76rem] font-medium text-[#5A5147]">100% Vegetarian</span>
              </div>

              <h2
                id="product-modal-title"
                className="mt-3 sm:mt-4 font-serif text-[1.75rem] sm:text-[2.25rem] font-bold tracking-[-0.02em] text-[#6E1414]"
              >
                {product.name}
              </h2>

              <p className="mt-1 text-[0.95rem] font-medium text-[#1E1B18]/80">
                {product.tagline}
              </p>

              {/* View Switcher */}
              <div
                role="tablist"
                aria-label="Product information tabs"
                className="mt-6 flex items-center gap-6 border-b border-[#1E1B18]/12 text-[0.84rem] font-semibold overflow-x-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "overview"}
                  onClick={() => setView("overview")}
                  className={`pb-2.5 border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                    view === "overview"
                      ? "border-[#6E1414] text-[#6E1414]"
                      : "border-transparent text-[#5A5147] hover:text-[#1E1B18]"
                  }`}
                >
                  Overview
                </button>

                {product.nutritionPer100g && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === "nutrition"}
                    onClick={() => setView("nutrition")}
                    className={`pb-2.5 border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                      view === "nutrition"
                        ? "border-[#6E1414] text-[#6E1414]"
                        : "border-transparent text-[#5A5147] hover:text-[#1E1B18]"
                    }`}
                  >
                    Nutrition & Ingredients
                  </button>
                )}

                {product.labelImage && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === "label"}
                    onClick={() => setView("label")}
                    className={`pb-2.5 border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                      view === "label"
                        ? "border-[#6E1414] text-[#6E1414]"
                        : "border-transparent text-[#5A5147] hover:text-[#1E1B18]"
                    }`}
                  >
                    Pack Label
                  </button>
                )}
              </div>

              {view === "overview" && (
                <div className="mt-5">
                  <p className="text-[0.95rem] leading-[1.7] text-[#1E1B18]/80">
                    {product.description}
                  </p>

                  <div className="mt-6 space-y-4 border-t border-[#1E1B18]/10 pt-5 text-[0.9rem]">
                    <div>
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#5A5147]">
                        Tasting Notes
                      </p>
                      <p className="mt-1 text-[#1E1B18]">{product.tastingNotes}</p>
                    </div>
                    <div>
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#5A5147]">
                        Ideal Moments
                      </p>
                      <p className="mt-1 text-[#1E1B18]">{product.pairing}</p>
                    </div>
                  </div>
                </div>
              )}

              {view === "nutrition" && product.nutritionPer100g && (
                <div className="mt-5 space-y-5">
                  <div>
                    <div className="flex items-baseline justify-between mb-2">
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#5A5147]">
                        Nutrition Information
                      </p>
                      <span className="text-[0.75rem] text-[#5A5147]">Approx. value per 100g</span>
                    </div>
                    <div className="border border-[#1E1B18]/12 divide-y divide-[#1E1B18]/10 text-[0.86rem]">
                      {nutritionRows.map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between px-3.5 py-2">
                          <span className="text-[#1E1B18]/80">{label}</span>
                          <span className="font-semibold text-[#1E1B18] tabular-nums">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {product.ingredients && (
                    <div>
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#5A5147]">
                        Ingredients
                      </p>
                      <p className="mt-1.5 text-[0.85rem] leading-[1.6] text-[#1E1B18]/80">
                        {product.ingredients}
                      </p>
                    </div>
                  )}

                  {product.allergenAdvice && (
                    <div className="border-l-2 border-[#6E1414] pl-3.5 py-0.5">
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#6E1414]">
                        Allergen Advice
                      </p>
                      <p className="mt-0.5 text-[0.85rem] font-medium text-[#1E1B18]">
                        {product.allergenAdvice}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {view === "label" && product.labelImage && (
                <div className="mt-5">
                  <p className="text-[0.78rem] text-[#5A5147] mb-3">
                    Official POKHAR die-cut jar label for {product.name}.
                  </p>
                  <div className="w-full bg-[#F4ECE0] border border-[#1E1B18]/12 p-3">
                    {labelFailed ? (
                      <div
                        role="alert"
                        className="py-8 text-center text-sm text-[#5A5147]"
                      >
                        Label image could not be loaded. Switch to the Nutrition &amp; Ingredients
                        tab for full details.
                      </div>
                    ) : (
                      <img
                        src={product.labelImage}
                        alt={`POKHAR ${product.name} official jar label`}
                        onError={() => setLabelFailed(true)}
                        className="w-full h-auto object-contain"
                      />
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#1E1B18]/10 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[0.8rem] text-[#5A5147]">
                High Protein · Roasted Not Fried · Gluten Free
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onFindNearYou();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#6E1414] px-6 py-3 text-[0.86rem] font-medium text-[#F4ECE0] hover:bg-[#831A1A] transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D8B45A]" />
                <span>Find Near You</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
