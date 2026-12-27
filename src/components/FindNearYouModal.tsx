import React, { useEffect, useState } from "react";
import { ExternalLink, MapPin, Search, X } from "lucide-react";

interface FindNearYouModalProps {
  open: boolean;
  onClose: () => void;
}

const CITIES = [
  { city: "Ranchi", lat: 23.3441, lng: 85.3096 },
  { city: "Dhanbad", lat: 23.7957, lng: 86.4304 },
  { city: "Jamshedpur", lat: 22.8046, lng: 86.2029 },
  { city: "Hazaribagh", lat: 23.9925, lng: 85.3637 },
];

export function FindNearYouModal({ open, onClose }: FindNearYouModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = CITIES.filter((item) =>
    item.city.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="find-near-you-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/50 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-xl bg-[#FAF5EC] border border-[#1E1B18]/15 p-6 sm:p-10 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close store locator"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1E1B18]/15 text-[#1E1B18] hover:bg-[#E9DEC9] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#6E1414]">
          Retail & Stockists
        </p>
        <h2
          id="find-near-you-title"
          className="mt-2 font-serif text-[1.85rem] font-bold tracking-[-0.02em] text-[#1E1B18]"
        >
          Find POKHAR Near You
        </h2>
        <p className="mt-2 text-[0.94rem] leading-[1.6] text-[#5A5147]">
          Available across select gourmet grocers and modern retail shelves in Jharkhand. Search by
          city.
        </p>

        <div className="mt-6 relative">
          <Search className="w-4 h-4 text-[#5A5147] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city..."
            aria-label="Search stockist city"
            className="w-full rounded-lg border border-[#1E1B18]/20 bg-[#F4ECE0] py-3 pl-11 pr-10 text-[0.92rem] text-[#1E1B18] placeholder:text-[#5A5147]/70 focus:border-[#6E1414] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#5A5147] hover:bg-[#E9DEC9] hover:text-[#1E1B18] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="mt-6 divide-y divide-[#1E1B18]/10 border-t border-[#1E1B18]/10">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <a
                key={item.city}
                href={`https://www.google.com/maps?q=${item.lat},${item.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 px-2 -mx-2 rounded-lg flex items-center justify-between gap-3.5 hover:bg-[#E9DEC9]/65 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <MapPin className="w-4 h-4 text-[#6E1414] shrink-0" />
                  <div>
                    <h3 className="text-[0.96rem] font-semibold text-[#1E1B18] group-hover:text-[#6E1414] transition-colors">
                      {item.city}
                    </h3>
                    <p className="text-xs text-[#5A5147]">
                      {item.lat.toFixed(4)}° N, {item.lng.toFixed(4)}° E
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#6E1414] opacity-80 group-hover:opacity-100">
                  <span>Open Map</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            ))
          ) : (
            <p className="py-6 text-[0.9rem] text-[#5A5147]">
              No matching city listed yet. Write to{" "}
              <a href="mailto:hello@pokharsnacks.com" className="underline text-[#6E1414]">
                hello@pokharsnacks.com
              </a>{" "}
              for local stockist inquiries.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
