import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export function BlogSection() {
  return (
    <section
      id="blog"
      aria-labelledby="blog-section-heading"
      className="relative overflow-hidden paper-grain py-14 sm:py-20 border-t border-[#6E1414]/12"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#1E1B18]/15">
          <div>
            <div className="flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#6E1414]">
              <span className="h-px w-6 bg-[#6E1414]/45" />
              <span>POKHAR Journal</span>
            </div>
            <h2
              id="blog-section-heading"
              className="mt-2 font-serif text-[1.95rem] sm:text-[2.55rem] font-bold tracking-[-0.02em] leading-[1.08] text-[#1E1B18]"
            >
              Stories, Harvest &amp; Nutrition
            </h2>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-[#6E1414] hover:text-[#831A1A] transition-colors shrink-0"
          >
            <span className="underline underline-offset-4 decoration-[#D8B45A] decoration-2">
              View All Articles
            </span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] shadow-[0_10px_26px_-16px_rgba(30,27,24,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6E1414]/35 hover:shadow-[0_18px_34px_-16px_rgba(110,20,20,0.22)]"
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

                    <h3 className="mt-3 font-serif text-[1.32rem] font-bold leading-[1.22] text-[#1E1B18] group-hover:text-[#6E1414] transition-colors">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-[#5A5147] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#1E1B18]/10 flex items-center gap-1.5 text-[0.84rem] font-semibold text-[#6E1414]">
                    <span className="underline underline-offset-4 decoration-[#D8B45A] decoration-2">
                      Read Article
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
