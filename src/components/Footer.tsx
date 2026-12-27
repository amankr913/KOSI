import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { KoshiLogo } from "./KoshiLogo";
import { KOSHI_PRODUCTS } from "@/data/products";

interface FooterProps {
  onOpenFindNearYou: () => void;
}

export function Footer({ onOpenFindNearYou }: FooterProps) {
  return (
    <footer className="bg-[#6E1414] text-[#F4ECE0] pt-14 sm:pt-20 pb-10 sm:pb-12">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 sm:pb-12 border-b border-[#F4ECE0]/16">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <KoshiLogo inverted />
            <p className="text-[0.94rem] leading-[1.7] text-[#F4ECE0]/80 max-w-xs">
              Slow-roasted makhana from Mithila, Bihar. Four clean flavours packed fresh in 145 g
              jars.
            </p>
            <button
              type="button"
              onClick={onOpenFindNearYou}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8B45A]/65 px-5 py-2.5 text-[0.84rem] font-medium text-[#F4ECE0] transition-colors hover:bg-[#D8B45A] hover:text-[#1E1B18] cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Find Near You</span>
            </button>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-[#D8B45A] mb-4">
              Our Range
            </h3>
            <ul className="space-y-2.5 text-[0.92rem] text-[#F4ECE0]/82">
              {KOSHI_PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    to="/flavours"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F4ECE0] transition-colors"
                  >
                    {product.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-[#D8B45A] mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-[0.92rem] text-[#F4ECE0]/82">
              <li>
                <Link
                  to="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4ECE0] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/our-story"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4ECE0] transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/process"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4ECE0] transition-colors"
                >
                  From Farm to Pack
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4ECE0] transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4ECE0] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-[#D8B45A] mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-[0.92rem] text-[#F4ECE0]/82">
              <li>
                <a
                  href="mailto:hello@pokharsnacks.com"
                  className="inline-flex items-center gap-2.5 hover:text-[#F4ECE0] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D8B45A]" />
                  <span>hello@pokharsnacks.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#F4ECE0] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-4 h-4 text-[#D8B45A]"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>@pokharsnacks</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left text-[0.82rem] text-[#F4ECE0]/60">
          <p>© 2026 POKHAR Roasted Makhana. All rights reserved.</p>
          <p>Sourced from Bihar, India.</p>
        </div>
      </div>
    </footer>
  );
}
