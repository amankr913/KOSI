import { Link, useParams } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { useSeo } from "@/lib/seo";
import { getBlogPostSeo } from "@/lib/seoData";
import { useSiteShell } from "@/components/SiteShell";
import { BackButton } from "@/components/BackButton";
import { CtaBannerSection } from "@/components/CtaBannerSection";

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openFindNearYou } = useSiteShell();
  const matchedPost = BLOG_POSTS.find((p) => p.slug === slug);
  const post = matchedPost ?? BLOG_POSTS[0];
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const postSeo = getBlogPostSeo(post);

  useSeo(
    matchedPost
      ? postSeo
      : {
          title: "Article Not Found",
          description: "The requested article could not be found in the POKHAR Journal.",
          path: slug ? `/blog/${slug}` : "/blog",
          robots: "noindex, follow",
        }
  );

  if (!matchedPost) {
    return (
      <div className="pt-[64px] lg:pt-[72px] flex-1 flex flex-col justify-between">
        <section className="paper-grain py-14 sm:py-20 flex-1 flex items-center">
          <div className="mx-auto max-w-[640px] px-4 sm:px-8 text-center">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#6E1414]">
              POKHAR Journal
            </p>
            <h1 className="mt-2 font-serif text-[2.2rem] sm:text-[2.8rem] font-bold text-[#1E1B18]">
              Article Not Found
            </h1>
            <p className="mt-3 text-[0.98rem] leading-[1.65] text-[#5A5147]">
              We couldn&apos;t find that story. Head back to the journal to browse all articles.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <BackButton
                fallbackTo="/blog"
                label="Back to Journal"
                className="w-full sm:w-auto justify-center px-6 py-3 text-sm normal-case tracking-normal"
              />
              <Link
                to="/"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#6E1414] px-6 py-3 text-sm font-semibold text-[#F4ECE0] hover:bg-[#831A1A] transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
        <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
      </div>
    );
  }

  return (
    <div className="pt-[64px] lg:pt-[72px] flex-1 flex flex-col justify-between">
      <article className="paper-grain py-10 sm:py-16">
        <div className="mx-auto max-w-[820px] px-4 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <BackButton fallbackTo="/blog" label="Back to Journal" />
          </nav>

          <header>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#6E1414]">
              {post.category}
            </p>
            <h1 className="mt-2 font-serif text-[2rem] sm:text-[2.85rem] font-bold tracking-[-0.02em] leading-[1.1] text-[#1E1B18]">
              {post.title}
            </h1>
            <p className="mt-4 text-[1.02rem] sm:text-[1.08rem] leading-[1.65] text-[#5A5147]">
              {post.excerpt}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-medium text-[#5A5147] border-y border-[#1E1B18]/12 py-3">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#6E1414]" />
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#6E1414]" />
                <span>{post.readTime}</span>
              </span>
            </div>
          </header>

          <div className="mt-7 overflow-hidden rounded-2xl border border-[#D8B45A]/55 bg-[#EDE5D6] shadow-[0_14px_30px_-18px_rgba(30,27,24,0.28)]">
            <img
              src={post.image}
              alt={post.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-8 space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-serif text-[1.5rem] sm:text-[1.75rem] font-bold text-[#6E1414]">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-3.5 text-[0.98rem] leading-[1.75] text-[#1E1B18]/85">
                  {sec.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Related Articles */}
          <div className="mt-12 pt-8 border-t border-[#1E1B18]/15">
            <h2 className="font-serif text-[1.45rem] font-bold text-[#1E1B18]">
              More from POKHAR Journal
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="group rounded-xl border border-[#6E1414]/15 bg-[#FAF5EC] p-5 hover:border-[#6E1414]/40 transition-colors"
                >
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#6E1414]">
                    {rel.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[1.12rem] font-bold text-[#1E1B18] group-hover:text-[#6E1414] transition-colors">
                    {rel.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#6E1414]">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
