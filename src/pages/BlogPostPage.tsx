import { useEffect, useState, type MouseEvent } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import Seo, { SITE_NAME, SITE_URL } from "@/components/Seo"
import { PostCard } from "@/components/blog/PostCard"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { BLOG_POSTS, coverPath, displayDate, findPost, loadBody, loadedBody, postPath, type BlogBody, type BlogPost } from "@/content/blog/load"
import NotFound from "./NotFound"

export function postJsonLd(post: BlogPost, words: number) {
  const url = `${SITE_URL}${postPath(post)}`
  const org = { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/`, logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` } }
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}${coverPath(post)}`,
      datePublished: post.date,
      dateModified: post.updated,
      author: org,
      publisher: org,
      mainEntityOfPage: url,
      articleSection: post.topic,
      wordCount: words,
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ]
}

export const postSeo = (post: BlogPost, words: number) => ({
  title: post.metaTitle,
  description: post.description,
  canonical: `${SITE_URL}${postPath(post)}`,
  image: `${SITE_URL}${coverPath(post)}`,
  type: "article" as const,
  jsonLd: postJsonLd(post, words),
})

/** Same topic first, then the newest. */
const morePosts = (post: BlogPost) => {
  const rest = BLOG_POSTS.filter((p) => p.slug !== post.slug)
  return [...rest.filter((p) => p.topic === post.topic), ...rest.filter((p) => p.topic !== post.topic)].slice(0, 3)
}

const Contents = ({ toc }: { toc: BlogBody["toc"] }) => (
  <ol className="space-y-2 text-[14px] leading-snug">
    {toc.map((h) => (
      <li key={h.id}>
        <a href={`#${h.id}`} className="text-ink-body hover:text-link hover:underline">
          {h.text}
        </a>
      </li>
    ))}
  </ol>
)

export const BlogPostBody = ({ post, body }: { post: BlogPost; body: BlogBody }) => {
  const navigate = useNavigate()
  const more = morePosts(post)
  // The article is HTML from the build, so its links to our own pages are
  // handed to the router here instead of reloading the site.
  const onClick = (e: MouseEvent<HTMLElement>) => {
    const link = (e.target as HTMLElement).closest("a")
    const href = link?.getAttribute("href")
    if (!href?.startsWith("/") || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(href)
  }
  return (
    <div className="bg-canvas pb-14">
      <section className="brand-surface">
        <div className="container mx-auto px-4 py-6 md:py-8">
          <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
            <Link to="/" className="hover:text-white hover:underline">
              Home
            </Link>{" "}
            &rsaquo;{" "}
            <Link to="/blog" className="hover:text-white hover:underline">
              Blog
            </Link>{" "}
            &rsaquo; <span className="text-white">{post.topic}</span>
          </nav>
          <h1 className="mt-3 max-w-[24ch] text-[28px] font-bold leading-[1.15] text-white md:max-w-[32ch] md:text-[38px]">{post.title}</h1>
          <p className="mt-3 text-[14.5px] text-white/85">
            By {SITE_NAME} · <time dateTime={post.date}>{displayDate(post.date)}</time>
            {post.updated !== post.date && <> · Updated {displayDate(post.updated)}</>} · {post.minutes} min read
          </p>
        </div>
      </section>

      <div className="container mx-auto grid items-start gap-10 px-4 pt-8 md:pt-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
        <article className="min-w-0 max-w-[760px]">
          <details className="mb-6 rounded-xl bg-card px-4 py-3 ring-1 ring-line lg:hidden">
            <summary className="cursor-pointer text-[15px] font-semibold text-ink">In this guide</summary>
            <div className="pt-3">
              <Contents toc={body.toc} />
            </div>
          </details>
          <div className="article" onClick={onClick} dangerouslySetInnerHTML={{ __html: body.html }} />
        </article>
        <aside className="sticky top-32 hidden max-h-[calc(100vh-9rem)] overflow-y-auto lg:block">
          <p className="mb-3 text-[15px] font-semibold text-ink">In this guide</p>
          <Contents toc={body.toc} />
          <a href="#quote-form" className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#004672] px-5 text-[15px] font-semibold text-white hover:bg-[#00588f]">
            Ask for quotation
          </a>
        </aside>
      </div>

      <QuotePanel
        source="blog-panel"
        title="Want a price or a second opinion?"
        text="Tell us about the job and we will suggest models and send a quotation."
        points={["Model numbers and quantities, if you have them", "The size of the site and the number of people", "The country and city we should deliver to"]}
      />

      {more.length > 0 && (
        <section aria-labelledby="more-guides" className="container mx-auto px-4 pt-10">
          <h2 id="more-guides" className="text-[22px] font-semibold text-ink">
            More guides
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} heading="h3" />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const post = findPost(slug)
  const [, setTick] = useState(0)
  const body = post && loadedBody(post.slug)

  useEffect(() => {
    if (post && !body) loadBody(post.slug).then(() => setTick((n) => n + 1), () => undefined)
  }, [post, body])

  if (!post) return <NotFound />
  if (!body) return <div className="min-h-[60vh]" />
  return (
    <>
      <Seo {...postSeo(post, body.words)} />
      <BlogPostBody key={post.slug} post={post} body={body} />
    </>
  )
}

export default BlogPostPage
