import { Link } from "react-router-dom"
import { coverPath, displayDate, postPath, type BlogPost } from "@/content/blog/load"

/** An article in a list: cover, topic and date, title, one-line summary. */
export const PostCard = ({ post, heading: Heading = "h2", eager = false }: { post: BlogPost; heading?: "h2" | "h3"; eager?: boolean }) => (
  <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-line transition hover:ring-brand-300">
    <img src={coverPath(post)} alt="" width={1200} height={630} loading={eager ? "eager" : "lazy"} className="aspect-[1200/630] w-full object-cover" />
    <div className="flex flex-1 flex-col px-4 py-4">
      <p className="text-[13px] text-ink-grey">
        {post.topic} · <time dateTime={post.date}>{displayDate(post.date)}</time>
      </p>
      <Heading className="mt-1.5 text-[17px] font-semibold leading-snug text-ink group-hover:text-link">
        <Link to={postPath(post)} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </Heading>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-body">{post.excerpt}</p>
    </div>
  </article>
)
