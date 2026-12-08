import { ChevronDown, MessageCircleQuestion } from "lucide-react"
import { Link } from "react-router-dom"
import PdpSection from "./PdpSection"
import { useProductQuestions } from "@/api/hooks/useProducts"

interface QaItem {
  question: string
  answer: string
}

interface QuestionsAnswersProps {
  productId?: string
  name?: string
  code?: string
  items?: QaItem[]
}

/**
 * Questions and answers as an accordion: the questions scan as a list, and a
 * buyer opens only the ones they care about. The first is open so the
 * section shows what an answer looks like. "Ask a question" opens the quote
 * popup with the product filled in — the sales team answers there.
 */
const QuestionsAnswers = ({ productId, name, code, items }: QuestionsAnswersProps) => {
  const { data, isLoading } = useProductQuestions(productId ?? "")
  const entries = items?.length ? items : (data ?? [])
  const product = name || code || ""

  const ask = (
    <Link
      to={`/get-quote?source=ask-for-product&productName=${encodeURIComponent(product)}`}
      className="flex h-10 items-center gap-2 rounded-lg px-4 text-[14px] font-semibold text-ink ring-1 ring-line transition-colors hover:bg-fg/[0.04]"
    >
      <MessageCircleQuestion size={17} aria-hidden />
      Ask a question
    </Link>
  )

  return (
    <PdpSection
      id="questions"
      title="Questions & answers"
      description={entries.length > 0 ? "Answered by the Hamtos technical team." : undefined}
      action={ask}
      flush={entries.length > 0}
    >
      {entries.length > 0 ? (
        <ul className="divide-y divide-line">
          {entries.map((entry, index) => (
            <li key={entry.question}>
              <details className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-4 hover:bg-fg/[0.02] md:px-7 [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-700/10 text-[12px] font-bold text-link"
                  >
                    Q
                  </span>
                  <span className="flex-1 text-[15px] font-medium leading-snug text-ink">{entry.question}</span>
                  <ChevronDown size={18} className="mt-0.5 shrink-0 text-ink-grey transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="flex gap-3 px-5 pb-5 md:px-7">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-success-dark/15 text-[12px] font-bold text-success-dark"
                  >
                    A
                  </span>
                  {/* Written in the ERP's rich-text editor and filtered to an
                      allowlist server-side before it is sent. */}
                  <div
                    className="min-w-0 max-w-[75ch] text-[14.5px] leading-relaxed text-ink-body [&_a]:text-link [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&>p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5"
                    dangerouslySetInnerHTML={{ __html: entry.answer }}
                  />
                </div>
              </details>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[14px] text-ink-body">
          {isLoading && productId
            ? "Loading questions…"
            : "No questions yet. Ask about compatibility, licences or lead times and the technical team will reply."}
        </p>
      )}
    </PdpSection>
  )
}

export default QuestionsAnswers
