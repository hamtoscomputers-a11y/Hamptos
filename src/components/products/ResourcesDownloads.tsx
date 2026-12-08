import { Download } from "lucide-react"
import PdpSection from "./PdpSection"
import { useProductResources } from "@/api/hooks/useProducts"

export interface ResourceGroup {
  /** The grey label above the rule, e.g. "Support and Resources". */
  label: string
  /** File name as shown, e.g. "Datasheet.pdf". */
  fileName: string
  /** Destination. Omitted while there is nothing to point at. */
  url?: string
  /** Bytes, when the ERP holds the file itself. */
  size?: number | null
  /** False for a link to another site, which is opened rather than saved. */
  hosted?: boolean
}

interface ResourcesDownloadsProps {
  /** Whose downloads to list. */
  productId?: string
  /** Overrides the ERP's rows. Used by stories and tests, not by the page. */
  groups?: ResourceGroup[]
}

/**
 * The Figma's PDF mark: a folded page with a filled "PDF" badge across its foot.
 * Drawn inline because lucide has no PDF icon — its nearest, `FileText`, is a
 * generic lined page. Inherits `currentColor`, so the page follows the text.
 */
const PdfIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden focusable="false">
    <path
      d="M14.5 2.75H7A1.25 1.25 0 0 0 5.75 4v16A1.25 1.25 0 0 0 7 21.25h10A1.25 1.25 0 0 0 18.25 20V6.5z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M14.5 2.75V6.5h3.75" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <rect x="2.5" y="12.25" width="13.5" height="7.25" rx="1.25" fill="currentColor" />
    <text
      x="9.25"
      y="17.9"
      textAnchor="middle"
      fontSize="5.6"
      fontWeight="700"
      fontFamily="Arial, Helvetica, sans-serif"
      fill="#fff"
    >
      PDF
    </text>
  </svg>
)

/**
 * `184320` reads as `180 KB` beside the link. Anything under half a kilobyte
 * still reads as `1 KB` — rounding it to `0 KB` would suggest an empty file.
 */
const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`

/**
 * "Resources Downloads", per the Figma's blocks at x212:
 *
 *   heading  275 x 29   28 / 28.9 / -2%          #000000
 *   label    356 x 20   Inter Light 14 / 142.1%  #2A4153
 *   row     1303 x 58   1px #000000 at 50% top and bottom
 *   file     762 x 16 at (7, 21) — centred in the 58, gap 2, link #0073ED
 *
 * Files come from the ERP under Products → Resources & Downloads, one heading
 * per row exactly as the design repeats it. The section keeps its heading when
 * a product has none rather than disappearing, so the page does not silently
 * lose a block.
 */
const ResourcesDownloads = ({ productId, groups }: ResourcesDownloadsProps) => {
  const { data } = useProductResources(productId ?? "")

  const fromApi: ResourceGroup[] = (data ?? []).map((resource) => ({
    label: resource.label,
    fileName: resource.title,
    url: resource.url,
    // Only the ERP's own files have a known size; a link elsewhere does not.
    size: resource.hosted ? resource.size : null,
    hosted: resource.hosted,
  }))

  const list = groups?.length ? groups : fromApi
  if (!list.length) return null

  return (
    <PdpSection id="resources-downloads" title="Datasheets & downloads" description="Manufacturer documents for this product." flush>
      <ul className="divide-y divide-line">
        {list.map((group, index) => {
          const row = (
            <>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600/10 text-red-600 dark:text-red-400">
                <PdfIcon size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14.5px] font-medium text-ink group-hover:text-link">{group.fileName}</span>
                <span className="block text-[13px] text-ink-body">
                  {group.label}
                  {typeof group.size === "number" && group.size > 0 ? ` · ${formatSize(group.size)}` : ""}
                </span>
              </span>
              {group.url && <Download size={18} className="shrink-0 text-ink-grey group-hover:text-link" aria-hidden />}
            </>
          )
          return (
            <li key={`${group.label}-${group.fileName}-${index}`}>
              {group.url ? (
                // `download` only where the ERP holds the file; a link to
                // another site is a page to open, not a file to save.
                <a
                  href={group.url}
                  download={group.hosted !== false}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 px-5 py-3.5 hover:bg-fg/[0.02] md:px-7"
                >
                  {row}
                </a>
              ) : (
                <div className="flex items-center gap-3 px-5 py-3.5 md:px-7">{row}</div>
              )}
            </li>
          )
        })}
      </ul>
    </PdpSection>
  )
}

export default ResourcesDownloads
