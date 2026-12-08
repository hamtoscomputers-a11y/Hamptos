import { Link } from "react-router-dom"
import { ChevronRight, LayoutGrid } from "lucide-react"
import PdpSection from "./PdpSection"
import { isRealImage } from "@/components/home/categoryImage"
import { useCategories, CATEGORY_TREE_PARAMS } from "@/api/hooks/useCategories"
import type { Category } from "@/api/types"

interface RelatedCategoriesProps {
  categoryId?: string
  categoryName?: string
}

const MAX_ITEMS = 8

/**
 * Related categories: the product's sibling categories (or, at the top level,
 * the other top-level ones) as a compact grid of thumbnail + name tiles. Every
 * tile is visible at once, which a carousel hid behind arrows, and the tiles
 * are links a crawler can follow too.
 */
const RelatedCategories = ({ categoryId, categoryName }: RelatedCategoriesProps) => {
  const { data, isLoading } = useCategories(CATEGORY_TREE_PARAMS)
  const tree: Category[] = Array.isArray(data?.data) ? data.data : []

  const sameId = (a?: string | number, b?: string | number) =>
    a !== undefined && b !== undefined && String(a) === String(b)

  let siblings: Category[] = []
  for (const parent of tree) {
    const children = parent.children ?? []
    if (sameId(parent.id, categoryId) || (categoryName && parent.name === categoryName)) {
      siblings = tree.filter((entry) => !sameId(entry.id, parent.id))
      break
    }
    if (children.some((child) => sameId(child.id, categoryId) || (categoryName && child.name === categoryName))) {
      siblings = children.filter(
        (child) => !sameId(child.id, categoryId) && !(categoryName && child.name === categoryName),
      )
      break
    }
  }
  if (!siblings.length) siblings = tree.filter((entry) => !sameId(entry.id, categoryId))

  const categories = siblings.slice(0, MAX_ITEMS)
  if (isLoading || !categories.length) return null

  return (
    <PdpSection
      id="related-categories"
      title="Related categories"
      description={categoryName ? `Shop more alongside ${categoryName}.` : "Shop more categories."}
      action={
        <Link to="/products" className="flex items-center gap-1 text-[14px] font-semibold text-link hover:underline">
          All categories
          <ChevronRight size={16} aria-hidden />
        </Link>
      }
    >
      <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              to={`/products?category=${category.id}`}
              className="group flex h-full items-center gap-3 rounded-xl p-2.5 ring-1 ring-line transition hover:ring-brand-300 hover:shadow-sm"
            >
              <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                <LayoutGrid size={22} className="text-ink-steel/40" aria-hidden />
                {isRealImage(category.image_url) && (
                  <img
                    src={category.image_url}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-contain p-1"
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden"
                    }}
                  />
                )}
              </span>
              <span className="min-w-0 flex-1 text-[14px] font-medium leading-snug text-ink group-hover:text-link">
                {category.name}
              </span>
              <ChevronRight size={16} className="shrink-0 text-ink-grey transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </PdpSection>
  )
}

export default RelatedCategories
