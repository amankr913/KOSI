import React from "react";

interface KoshiLogoProps {
  className?: string;
  inverted?: boolean;
}

export function KoshiLogo({ className = "", inverted = false }: KoshiLogoProps) {
  const textColor = inverted ? "text-[#F4ECE0]" : "text-[#1E1B18]";
  const swooshColor = inverted ? "#D8B45A" : "#6E1414";

  return (
    <span className={`inline-flex flex-col items-start leading-none select-none ${className}`}>
      <span
        className={`inline-flex items-start font-bold tracking-[-0.04em] italic ${textColor} text-[1.45rem] sm:text-[1.6rem]`}
      >
        POKHAR
        <sup className="ml-0.5 mt-1 text-[0.55rem] font-semibold not-italic tracking-normal opacity-80">
          ®
        </sup>
      </span>
      <svg
        viewBox="0 0 110 8"
        fill="none"
        aria-hidden="true"
        className="w-[82%] h-[6px] -mt-[2px]"
      >
        <path
          d="M2 5.5C28 1.5 68 1.5 108 5.5"
          stroke={swooshColor}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
