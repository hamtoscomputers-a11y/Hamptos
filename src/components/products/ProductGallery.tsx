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
 * Product photos, Amazon-style: a column of thumbnails beside one large photo
 * that magnifies under the pointer, so a buyer can read port labels and model
 * plates without leaving the page. Thumbnails switch on hover as well as
 * click, as on Amazon. On phones the thumbnails become a swipeable strip
 * under the photo and the zoom is off (there is no pointer to follow).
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
      <div className="flex gap-3">
        {allImages.length > 1 && (
          <div className="scrollbar-hidden hidden max-h-[480px] w-[68px] shrink-0 flex-col gap-2.5 overflow-y-auto p-0.5 md:flex">
            {allImages.map((url, i) => (
              <Thumb key={url} url={url} i={i} />
            ))}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div
            ref={frame}
            onPointerMove={onMove}
            onPointerLeave={() => setOrigin(null)}
            className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-well ring-1 ring-line ${origin ? "cursor-zoom-in" : ""}`}
          >
            {onSale && (
              <span className="absolute left-3 top-3 z-10 rounded-md bg-deal px-2.5 py-1 text-[12px] font-bold text-ink-ribbon">
                Deal
              </span>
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

          {allImages.length > 1 && (
            <>
              <p className="mt-2 hidden text-center text-[12.5px] text-ink-grey md:block">Hover over the image to zoom in</p>
              {/* Phones: a swipeable strip under the photo, with a position count. */}
              <div className="mt-3 md:hidden">
                <div className="scrollbar-hidden -mx-1 flex gap-2 overflow-x-auto px-1 py-0.5">
                  {allImages.map((url, i) => (
                    <div key={url} className="w-16 shrink-0">
                      <Thumb url={url} i={i} />
                    </div>
                  ))}
                </div>
                <p className="mt-1.5 text-center text-[12px] text-ink-grey">
                  {index + 1} of {allImages.length}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductGallery
