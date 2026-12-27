import { Link } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import { MithilaDivider } from "@/components/MithilaDivider";
import { useSeo } from "@/lib/seo";

export function NotFoundPage() {
  useSeo({
    title: "Page Not Found",
    description: "The page you requested could not be found on POKHAR Roasted Makhana.",
    path: typeof window !== "undefined" ? window.location.pathname : "/404",
    robots: "noindex, follow",
  });

  return (
    <div className="pt-[64px] lg:pt-[72px] flex-1 flex flex-col justify-between">
      <section className="paper-grain py-14 sm:py-20 flex-1 flex items-center">
        <div className="mx-auto w-full max-w-[640px] px-4 sm:px-8 text-center">
          <p className="text-[0.74rem] font-semibold uppercase tracking-[0.26em] text-[#6E1414]">
            Error 404
          </p>
          <h1 className="mt-2 font-serif text-[2.4rem] sm:text-[3.1rem] font-bold tracking-[-0.02em] leading-[1.08] text-[#6E1414]">
            Page Not Found
          </h1>
          <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#5A5147] max-w-md mx-auto">
            This page may have been moved or removed. Go back to where you were, or explore our
            roasted makhana range.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <BackButton
              fallbackTo="/"
              label="Go Back"
              className="w-full sm:w-auto justify-center px-6 py-3 text-sm normal-case tracking-normal"
            />
            <Link
              to="/"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#6E1414] px-6 py-3 text-sm font-semibold text-[#F4ECE0] hover:bg-[#831A1A] transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/flavours"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#6E1414]/25 bg-[#FAF5EC] px-6 py-3 text-sm font-semibold text-[#6E1414] hover:bg-[#E9DEC9] transition-colors"
            >
              <span>Explore Flavours</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <MithilaDivider variant="footer" />
    </div>
  );
}
