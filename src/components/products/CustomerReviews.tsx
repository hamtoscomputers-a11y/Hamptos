import { useState } from "react"
import { BadgeCheck, MessageSquarePlus, Star } from "lucide-react"
import RatingStars from "./RatingStars"
import PdpSection from "./PdpSection"
import WriteReviewDialog from "./WriteReviewDialog"
import { useProductReviews } from "@/api/hooks/useProducts"
import type { ProductReviewSummary } from "@/api/types"

interface CustomerReviewsProps {
  productId?: string
  productName?: string
  reviews?: DisplayReview[]
}

interface DisplayReview {
  id: string | number
  author: string
  date: string
  rating: number
  body: string
  verified: boolean
}

const STAR_LEVELS = [5, 4, 3, 2, 1] as const

const EMPTY_SUMMARY: ProductReviewSummary = {
  average: null,
  total: 0,
  counts: { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 },
}

/** ERP timestamps are `YYYY-MM-DD hh:mm:ss`; show "12 Nov 2026". */
const formatReviewDate = (value: string) => {
  const [datePart] = (value || "").split(" ")
  const [year, month, day] = datePart.split("-").map(Number)
  if (!year || !month || !day) return value
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
}

const toAverage = (value: unknown): number | null => {
  if (value === null || value === undefined || value === "") return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "?"

/**
 * Customer reviews: the score and its spread on the left, the reviews on the
 * right. Each star bar is also a filter, so a buyer worried about the 1-star
 * reviews can read only those — the question most people open this section
 * with. "Verified buyer" appears only where the ERP matched the reviewer's
 * email to an invoice for this product.
 */
const CustomerReviews = ({ productId, productName, reviews }: CustomerReviewsProps) => {
  const [writeOpen, setWriteOpen] = useState(false)
  const [filter, setFilter] = useState<number | null>(null)
  const { data, isLoading } = useProductReviews(productId ?? "")

  const list: DisplayReview[] =
    reviews ??
    (data?.data ?? []).map((review) => ({
      id: review.id,
      author: review.author,
      date: formatReviewDate(review.created_at),
      rating: Number(review.rating) || 0,
      body: review.body ?? review.title ?? "",
      verified: review.verified_buyer,
    }))

  const summaryFromApi = data?.summary ?? EMPTY_SUMMARY
  const summary = reviews
    ? {
        average: list.length ? list.reduce((sum, review) => sum + review.rating, 0) / list.length : null,
        total: list.length,
        counts: Object.fromEntries(
          STAR_LEVELS.map((level) => [String(level), list.filter((review) => Math.round(review.rating) === level).length]),
        ) as ProductReviewSummary["counts"],
      }
    : { ...summaryFromApi, average: toAverage(summaryFromApi.average), total: Number(summaryFromApi.total) || 0 }

  const shown = filter === null ? list : list.filter((review) => Math.round(review.rating) === filter)

  const writeButton = (
    <button
      type="button"
      onClick={() => setWriteOpen(true)}
      disabled={!productId}
      className="flex h-10 items-center gap-2 rounded-lg px-4 text-[14px] font-semibold text-ink ring-1 ring-line transition-colors hover:bg-fg/[0.04] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <MessageSquarePlus size={17} aria-hidden />
      Write a review
    </button>
  )

  return (
    <PdpSection
      id="reviews"
      title="Customer reviews"
      description={summary.total > 0 ? `What ${summary.total} ${summary.total === 1 ? "buyer says" : "buyers say"} about this product.` : undefined}
      action={writeButton}
    >
      {summary.total === 0 && list.length === 0 ? (
        <div className="flex flex-col items-center py-6 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-flash/15">
            <Star size={22} className="fill-flash text-flash" aria-hidden />
          </span>
          <p className="mt-3 text-[16px] font-semibold text-ink">{isLoading && productId ? "Loading reviews…" : "No reviews yet"}</p>
          {!isLoading && (
            <p className="mt-1 max-w-sm text-[14px] text-ink-body">
              Bought this product? Your review helps other IT teams choose the right hardware.
            </p>
          )}
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
          <div>
            <div className="flex items-end gap-3">
              <p className="tabular text-[44px] font-semibold leading-none text-ink">
                {summary.average !== null ? summary.average.toFixed(1) : "—"}
              </p>
              <div className="pb-1">
                <RatingStars rating={summary.average ?? 0} size={18} fillClass="text-flash" emptyClass="text-line" />
                <p className="mt-1 text-[13px] text-ink-body">
                  {summary.total} {summary.total === 1 ? "review" : "reviews"}
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-1" aria-label="Filter reviews by rating">
              {STAR_LEVELS.map((level) => {
                const count = summary.counts[String(level) as keyof ProductReviewSummary["counts"]] ?? 0
                const share = summary.total ? (count / summary.total) * 100 : 0
                const active = filter === level
                return (
                  <li key={level}>
                    <button
                      type="button"
                      disabled={count === 0}
                      onClick={() => setFilter(active ? null : level)}
                      aria-pressed={active}
                      className={`flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-[13px] transition-colors disabled:cursor-default disabled:opacity-50 ${
                        active ? "bg-brand-700/10 text-ink" : "text-ink-body enabled:hover:bg-fg/[0.04]"
                      }`}
                    >
                      <span className="w-12 shrink-0 text-left">{level} star</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-fg/[0.08]">
                        <span className="block h-full rounded-full bg-flash" style={{ width: `${share}%` }} />
                      </span>
                      <span className="tabular w-6 shrink-0 text-right">{count}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            {filter !== null && (
              <button type="button" onClick={() => setFilter(null)} className="mt-2 px-2 text-[13px] font-semibold text-link hover:underline">
                Show all reviews
              </button>
            )}
          </div>

          <ul className="divide-y divide-line">
            {shown.map((review) => (
              <li key={review.id} className="py-5 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-700/10 text-[14px] font-semibold text-link"
                  >
                    {initials(review.author)}
                  </span>
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-2 text-[14px] font-semibold text-ink">
                      {review.author}
                      {review.verified && (
                        <span className="flex items-center gap-1 text-[12px] font-medium text-success-dark">
                          <BadgeCheck size={14} aria-hidden />
                          Verified buyer
                        </span>
                      )}
                    </p>
                    <p className="text-[12.5px] text-ink-grey">{review.date}</p>
                  </div>
                </div>
                <RatingStars rating={review.rating} size={15} className="mt-3" fillClass="text-flash" emptyClass="text-line" />
                {review.body && <p className="mt-2 max-w-[70ch] text-[14.5px] leading-relaxed text-ink-body">{review.body}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {productId && (
        <WriteReviewDialog open={writeOpen} onOpenChange={setWriteOpen} productId={productId} productName={productName} />
      )}
    </PdpSection>
  )
}

export default CustomerReviews
