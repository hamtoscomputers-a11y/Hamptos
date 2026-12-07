import { useRef, useState } from "react"

interface ProductGalleryProps {
  image: string
  photos?: string[]
  name: string
  onSale?: boolean
}

/** How far the photo enlarges under the pointer. */
const ZOOM = 2.2

/**
 * Product photos, Microless-style: one large photo that magnifies under the
 * pointer (so a buyer can read port labels and model plates), with a row of
 * thumbnails beneath that switch on hover or tap. On phones the row scrolls
 * sideways and the zoom is off, as there is no pointer to follow.
 */
const ProductGallery = ({ image, photos = [], name, onSale }: ProductGalleryProps) => {
  const allImages = [image, ...photos].filter(Boolean).filter((url, i, list) => list.indexOf(url) === i)
  const [active, setActive] = useState(allImages[0] ?? image)
  const [origin, setOrigin] = useState<string | null>(null)
  const frame = useRef<HTMLDivElement>(null)

  const onMove = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !frame.current) return
    const box = frame.current.getBoundingClientRect()
    const x = ((event.clientX - box.left) / box.width) * 100
    const y = ((event.clientY - box.top) / box.height) * 100
    setOrigin(`${x}% ${y}%`)
  }

  const index = Math.max(0, allImages.indexOf(active))

  const Thumb = ({ url, i }: { url: string; i: number }) => (
    <button
      type="button"
      onClick={() => setActive(url)}
      onPointerEnter={(event) => event.pointerType === "mouse" && setActive(url)}
      aria-label={`Show image ${i + 1} of ${allImages.length}`}
      aria-pressed={active === url}
      className={`flex aspect-square w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-well p-1.5 ring-2 transition ${
        active === url ? "ring-brand-700" : "ring-line/0 ring-1 ring-line hover:ring-ink-grey"
      }`}
    >
      <img src={url} alt="" loading="lazy" width={72} height={72} className="max-h-full max-w-full object-contain" />
    </button>
  )

  return (
    <div className="min-w-0 lg:sticky lg:top-[124px] lg:self-start">
      <div
        ref={frame}
        onPointerMove={onMove}
        onPointerLeave={() => setOrigin(null)}
        className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-well ring-1 ring-line ${origin ? "cursor-zoom-in" : ""}`}
      >
        {onSale && (
          <span className="absolute left-3 top-3 z-10 rounded-md bg-deal px-2.5 py-1 text-[12px] font-bold text-ink-ribbon">Offer</span>
        )}
        <img
          src={active}
          alt={name}
          width={560}
          height={560}
          // Lower-case on purpose: React 18 passes it through as an HTML attribute.
          {...{ fetchpriority: "high" }}
          className="h-full w-full object-contain p-6 transition-transform duration-150 ease-out motion-reduce:transition-none"
          style={origin ? { transform: `scale(${ZOOM})`, transformOrigin: origin } : undefined}
        />
      </div>

      {/* Thumbnails in a row under the photo, as Microless lays them out. */}
      {allImages.length > 1 && (
        <>
          <div className="scrollbar-hidden mt-3 flex justify-center gap-2 overflow-x-auto px-0.5 py-0.5">
            {allImages.map((url, i) => (
              <div key={url} className="w-16 shrink-0 md:w-[68px]">
                <Thumb url={url} i={i} />
              </div>
            ))}
          </div>
          <p className="mt-1.5 text-center text-[12px] text-ink-grey">
            <span className="md:hidden">
              {index + 1} of {allImages.length}
            </span>
            <span className="hidden md:inline">Hover over the image to zoom in</span>
          </p>
        </>
      )}
    </div>
  )
}

export default ProductGallery
