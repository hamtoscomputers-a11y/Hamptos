import { Link } from "react-router-dom"
import Seo, { SITE_NAME, SITE_URL } from "@/components/Seo"
import { PostCard } from "@/components/blog/PostCard"
import { BLOG_POSTS, postPath } from "@/content/blog/load"

export const BLOG_META = {
  title: "HamtoS Blog: IT and Networking Buying Guides",
  description: "Buying guides from HamtoS in Dubai: office Wi-Fi, switches, routers, CCTV, servers, UPS and business phones, compared in plain language.",
}

export function blogJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: BLOG_META.title,
      url: `${SITE_URL}/blog`,
      description: BLOG_META.description,
      publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
      blogPost: BLOG_POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}${postPath(p)}`, datePublished: p.date })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      ],
    },
  ]
}

export const BlogBody = () => (
  <div className="bg-canvas pb-14">
    <section className="brand-surface">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
          <Link to="/" className="hover:text-white hover:underline">
            Home
          </Link>{" "}
          &rsaquo; <span className="text-white">Blog</span>
        </nav>
        <h1 className="mt-3 text-[28px] font-bold leading-[1.15] text-white md:text-[38px]">IT and networking buying guides</h1>
        <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-white/85">
          What to buy, what to skip and what to ask before you order, written by the HamtoS team in Dubai.
        </p>
      </div>
    </section>
    <div className="container mx-auto grid gap-5 px-4 pt-8 sm:grid-cols-2 lg:grid-cols-3">
      {BLOG_POSTS.map((p, i) => (
        <PostCard key={p.slug} post={p} eager={i < 3} />
      ))}
    </div>
  </div>
)

const BlogPage = () => (
  <>
    <Seo title={BLOG_META.title} description={BLOG_META.description} canonical={`${SITE_URL}/blog`} jsonLd={blogJsonLd()} />
    <BlogBody />
  </>
)

export default BlogPage
