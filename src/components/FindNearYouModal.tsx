"use client";

import React, { useEffect, useState } from "react";
import { MapPin, Search, X } from "lucide-react";

interface FindNearYouModalProps {
  open: boolean;
  onClose: () => void;
}

const CITIES = [
  { city: "Patna & Darbhanga", areas: "Boring Road, Fraser Road, Mithila Haat" },
  { city: "Mumbai", areas: "Bandra West, Lower Parel, Kemps Corner, Powai" },
  { city: "Delhi NCR", areas: "Khan Market, Defence Colony, Gurugram Galleria, Noida" },
  { city: "Bengaluru", areas: "Indiranagar, Koramangala, Sadashivanagar, Jayanagar" },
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

  const filtered = CITIES.filter(
    (item) =>
      item.city.toLowerCase().includes(query.toLowerCase()) ||
      item.areas.toLowerCase().includes(query.toLowerCase())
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
        className="relative w-full max-w-xl rounded-xl bg-[#FAF5EC] border border-[#1E1B18]/15 p-7 sm:p-10 shadow-2xl"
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
          Available across select gourmet grocers and modern retail shelves. Search by city or
          neighbourhood.
        </p>

        <div className="mt-6 relative">
          <Search className="w-4 h-4 text-[#5A5147] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city or neighbourhood..."
            className="w-full rounded-lg border border-[#1E1B18]/20 bg-[#F4ECE0] py-3 pl-11 pr-4 text-[0.92rem] text-[#1E1B18] placeholder:text-[#5A5147]/70 focus:border-[#6E1414] focus:outline-none"
          />
        </div>

        <div className="mt-6 divide-y divide-[#1E1B18]/10 border-t border-[#1E1B18]/10">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <div key={item.city} className="py-4 flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#6E1414] mt-1 shrink-0" />
                <div>
                  <h3 className="text-[0.96rem] font-semibold text-[#1E1B18]">{item.city}</h3>
                  <p className="mt-0.5 text-[0.86rem] text-[#5A5147]">{item.areas}</p>
                </div>
              </div>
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
