import React from "react";

interface MithilaDividerProps {
  variant?: "triangle" | "footer";
  className?: string;
}

export function MithilaDivider({ variant = "triangle", className = "" }: MithilaDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full h-7 sm:h-9 ${
        variant === "triangle" ? "mithila-border-strip" : "mithila-footer-border"
      } ${className}`}
    />
  );
}
