import { useMemo, useState } from "react"
import { ArrowDown } from "lucide-react"
import PdpSection from "./PdpSection"
import { parseSpecGroups } from "./ProductSpecifications"

interface QuickSpecsProps {
  code: string
  image: string
  name: string
  categoryName?: string
  keyInformation?: string
}

/** Rows worth a glance; the full sheet is in Specifications further down. */
const GLANCE_ROWS = 8

/**
 * Quick specs: the product photo beside the handful of facts a buyer checks
 * first. The full datasheet lives in Specifications, so this links there
 * rather than repeating every row.
 */
const QuickSpecs = ({ code, image, name, categoryName, keyInformation }: QuickSpecsProps) => {
  const [hasImage, setHasImage] = useState(Boolean(image))
  const { rows, total } = useMemo(() => {
    const parsed = keyInformation ? parseSpecGroups(keyInformation).flatMap((group) => group.rows) : []
    const all = [
      ...(code ? [{ label: "Model", value: code }] : []),
      ...(categoryName ? [{ label: "Product type", value: categoryName }] : []),
      ...parsed,
    ]
    return { rows: all.slice(0, GLANCE_ROWS), total: all.length }
  }, [code, categoryName, keyInformation])

  if (!rows.length) return null

  const goToSpecs = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("specifications")
    if (!target) return
    event.preventDefault()
    target.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <PdpSection id="quick-specs" title="Quick specs" description="The key facts at a glance.">
      <div className="grid gap-6 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-10">
        {hasImage && (
          <figure className="hidden aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-white p-5 ring-1 ring-line md:flex md:self-start">
            <img
              src={image}
              alt={name}
              loading="lazy"
              onError={() => setHasImage(false)}
              className="max-h-full max-w-full object-contain"
            />
          </figure>
        )}
        <div className={hasImage ? "" : "md:col-span-2"}>
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {rows.map((row, index) => (
              <div key={`${row.label}-${index}`} className="border-b border-line py-3">
                <dt className="text-[13px] text-ink-grey">{row.label}</dt>
                <dd className="mt-0.5 whitespace-pre-line break-words text-[15px] font-medium text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
          {total > rows.length && (
            <a
              href="#specifications"
              onClick={goToSpecs}
              className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-link hover:underline"
            >
              See all {total} specifications
              <ArrowDown size={15} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </PdpSection>
  )
}

export default QuickSpecs
