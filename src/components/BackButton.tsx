import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  fallbackTo?: string;
  label?: string;
  className?: string;
  inverted?: boolean;
}

export function BackButton({
  fallbackTo = "/",
  label = "Back",
  className,
  inverted = false,
}: BackButtonProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    const idx =
      typeof window !== "undefined" &&
      window.history.state &&
      typeof window.history.state.idx === "number"
        ? window.history.state.idx
        : 0;

    if (idx > 0) {
      navigate(-1);
    } else {
      navigate(fallbackTo);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label={label}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        inverted
          ? "border-[#F4ECE0]/35 bg-[#F4ECE0]/10 text-[#F4ECE0] hover:bg-[#F4ECE0]/20 focus-visible:ring-[#D8B45A] focus-visible:ring-offset-[#6E1414]"
          : "border-[#6E1414]/25 bg-[#FAF5EC] text-[#6E1414] hover:bg-[#E9DEC9] focus-visible:ring-[#6E1414] focus-visible:ring-offset-[#F4ECE0]",
        className
      )}
    >
      <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
      <span>{label}</span>
    </button>
  );
}
