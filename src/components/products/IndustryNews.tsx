import { useState } from "react"
import { ArrowUpRight, Newspaper } from "lucide-react"
import PdpSection from "./PdpSection"
import { useIndustryNews } from "@/api/hooks/useProducts"

export interface NewsItem {
  id: string | number
  title: string
  excerpt: string
  image: string
  href?: string
  date?: string
}

interface IndustryNewsProps {
  items?: NewsItem[]
}

const MAX_ITEMS = 3

const formatDate = (value?: string | null) => {
  if (!value) return ""
  const [y, m, d] = value.split("-").map(Number)
  if (!y || !m || !d) return ""
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
}

const NewsCard = ({ item }: { item: NewsItem }) => {
  const [hasImage, setHasImage] = useState(Boolean(item.image))
  const body = (
    <article className="flex h-full flex-col overflow-hidden rounded-xl ring-1 ring-line transition group-hover:ring-brand-300 group-hover:shadow-sm">
      <div className="aspect-[16/9] w-full overflow-hidden bg-fg/[0.04]">
        {hasImage ? (
          <img
            src={item.image}
            alt=""
            loading="lazy"
            onError={() => setHasImage(false)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Newspaper size={28} className="text-ink-grey/50" aria-hidden />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        {item.date && <p className="text-[12.5px] text-ink-grey">{item.date}</p>}
        <h3 className="mt-1 line-clamp-2 text-[15.5px] font-semibold leading-snug text-ink group-hover:text-link">
          {item.title}
        </h3>
        {item.excerpt && <p className="mt-1.5 line-clamp-3 text-[14px] leading-relaxed text-ink-body">{item.excerpt}</p>}
        {item.href && (
          <span className="mt-auto flex items-center gap-1 pt-3 text-[13.5px] font-semibold text-link">
            Read article
            <ArrowUpRight size={15} aria-hidden />
          </span>
        )}
      </div>
    </article>
  )
  if (!item.href) return <div className="group h-full">{body}</div>
  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className="group block h-full">
      {body}
    </a>
  )
}

/**
 * Industry news: the three latest articles from the ERP, as plain image-led
 * cards. Hidden entirely when there are none — an empty "No data" box at the
 * foot of a product page reads as broken rather than quiet.
 */
const IndustryNews = ({ items }: IndustryNewsProps) => {
  const { data } = useIndustryNews()
  const fromApi: NewsItem[] = (data ?? []).map((article) => ({
    id: article.id,
    title: article.title,
    excerpt: article.excerpt ?? "",
    image: article.image ?? "",
    href: article.link ?? undefined,
    date: formatDate(article.published_at),
  }))
  const list = (items?.length ? items : fromApi).slice(0, MAX_ITEMS)
  if (!list.length) return null

  return (
    <PdpSection id="industry-news" title="Industry news & insights" description="What's new in networking and IT hardware.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => (
          <li key={item.id}>
            <NewsCard item={item} />
          </li>
        ))}
      </ul>
    </PdpSection>
  )
}

export default IndustryNews
