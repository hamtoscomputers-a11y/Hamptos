interface PdpSectionProps {
  /** Used for the heading id; the page wrapper carries the anchor id. */
  id?: string
  title: string
  /** One line under the heading saying what the section holds. */
  description?: React.ReactNode
  /** A control at the right of the heading row (e.g. "Write a review"). */
  action?: React.ReactNode
  children: React.ReactNode
  /** Drop the body padding when the content runs edge to edge (tables, lists). */
  flush?: boolean
}

/**
 * The one shell every lower product-page section shares: a white card on the
 * grey page, a heading row with an optional action, and a body. Before this
 * each section carried its own heading style, rule weights and gaps, which
 * is what made the page read as busy; now they differ only in content.
 */
const PdpSection = ({ id, title, description, action, children, flush = false }: PdpSectionProps) => {
  const headingId = id ? `${id}-heading` : undefined
  return (
    <section aria-labelledby={headingId} className="container mx-auto px-4 pt-5 md:pt-6">
      <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-line">
        <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line px-5 py-4 md:px-7 md:py-5">
          <div className="min-w-0">
            <h2 id={headingId} className="scroll-mt-44 text-[18px] font-semibold leading-snug text-ink md:text-[20px]">
              {title}
            </h2>
            {description && <p className="mt-1 text-[14px] text-ink-body">{description}</p>}
          </div>
          {action}
        </header>
        <div className={flush ? "" : "px-5 py-5 md:px-7 md:py-6"}>{children}</div>
      </div>
    </section>
  )
}

export default PdpSection
