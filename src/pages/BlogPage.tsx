import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/data/blogs";
import { useSeo } from "@/lib/seo";
import { getBlogSeo } from "@/lib/seoData";
import { useSiteShell } from "@/components/SiteShell";
import { BackButton } from "@/components/BackButton";
import { CtaBannerSection } from "@/components/CtaBannerSection";

const CATEGORIES: Array<"All" | BlogPost["category"]> = [
  "All",
  "Origin & Harvest",
  "Nutrition",
  "Snacking",
];

export function BlogPage() {
  const { openFindNearYou } = useSiteShell();
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogPost["category"]>("All");

  useSeo(getBlogSeo());

  const filteredPosts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="pt-[64px] lg:pt-[72px] flex-1 flex flex-col justify-between">
      <section className="paper-grain py-12 sm:py-16">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10">
          <div className="mb-6">
            <BackButton fallbackTo="/" label="Back to Home" />
          </div>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#6E1414]">
              <span className="h-px w-6 bg-[#6E1414]/45" />
              <span>POKHAR Journal</span>
            </div>
            <h1 className="mt-2 font-serif text-[2.2rem] sm:text-[3rem] font-bold tracking-[-0.02em] leading-[1.08] text-[#6E1414]">
              Makhana Stories &amp; Nutrition
            </h1>
            <p className="mt-3 text-[0.98rem] leading-[1.65] text-[#5A5147]">
              Guides on Mithila wetland harvesting, slow-roasted makhana nutrition, and clean
              snacking ideas.
            </p>
          </div>

          {/* Category Filters */}
          <div className="mt-7 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer touch-manipulation ${
                  selectedCategory === category
                    ? "bg-[#6E1414] text-[#F4ECE0]"
                    : "border border-[#6E1414]/25 bg-[#FAF5EC] text-[#5A5147] hover:text-[#1E1B18]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] shadow-[0_10px_26px_-16px_rgba(30,27,24,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6E1414]/35"
              >
                <Link to={`/blog/${post.slug}`} className="flex flex-col flex-1">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EDE5D6]">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#6E1414]">
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{post.category}</span>
                        </span>
                        <span className="text-[#5A5147]">{post.readTime}</span>
                      </div>
                      <h2 className="mt-3 font-serif text-[1.35rem] font-bold leading-[1.22] text-[#1E1B18] group-hover:text-[#6E1414] transition-colors">
                        {post.title}
                      </h2>
                      <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-[#5A5147]">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#1E1B18]/10 flex items-center justify-between text-[0.84rem] font-semibold text-[#6E1414]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="underline underline-offset-4 decoration-[#D8B45A] decoration-2">
                          Read Article
                        </span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                      <time dateTime={post.publishedAt} className="text-xs font-normal text-[#5A5147]">
                        {post.publishedAt}
                      </time>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
