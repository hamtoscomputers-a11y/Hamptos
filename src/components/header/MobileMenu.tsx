import { useEffect, useRef } from "react"
import { FileText, Mail, Phone, X } from "lucide-react"
import { Link } from "react-router-dom"
import logoLight from "@/assets/mainLogo-light.png"
import logoDark from "@/assets/mainLogo.png"
import ThemeToggle from "./ThemeToggle"
import { STORE_RANGES } from "@/components/home/storefront/ranges"
import { CONTACT } from "./navigation"
import type { ErpCategory } from "@/components/home/storefront/types"

interface MobileMenuProps {
  categories: ErpCategory[]
  onClose: () => void
}

/**
 * Phone and tablet navigation: a drawer from the left over a dimmed page,
 * with the ranges first, the live ERP categories after, and contact last.
 * Focus moves into the drawer on open; Escape (handled by the header) and the
 * backdrop close it.
 */
const MobileMenu = ({ categories, onClose }: MobileMenuProps) => {
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeButton.current?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  const withProducts = categories.filter((category) => Number(category.product_count) > 0)

  return (
    <div className="fixed inset-0 z-[150] md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden />
      <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-[340px] flex-col bg-card shadow-2xl">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <img src={logoDark} alt="Hamtos" width={150} height={28} className="h-7 w-auto dark:hidden" />
          <img src={logoLight} alt="Hamtos" width={150} height={28} className="hidden h-7 w-auto dark:block" />
          <button ref={closeButton} type="button" onClick={onClose} aria-label="Close menu" className="rounded-md p-1.5 text-ink">
            <X size={22} aria-hidden />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-6">
          <p className="px-4 pb-1 pt-4 text-[13px] font-semibold text-ink-grey">Shop by range</p>
          <ul>
            {STORE_RANGES.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <Link to={href} onClick={onClose} className="flex items-center gap-3 px-4 py-3 text-[15px] text-ink active:bg-fg/[0.05]">
                  <Icon size={19} strokeWidth={1.75} className="text-link" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/products" onClick={onClose} className="block px-4 py-3 text-[14px] font-semibold text-link">
                Browse all products
              </Link>
            </li>
            <li>
              <Link to="/partners" onClick={onClose} className="block px-4 py-3 text-[14px] font-semibold text-link">
                Our brand partners
              </Link>
            </li>
          </ul>

          {withProducts.length > 0 && (
            <>
              <p className="border-t border-line px-4 pb-1 pt-4 text-[13px] font-semibold text-ink-grey">Categories</p>
              <ul>
                {withProducts.map((category) => (
                  <li key={category.id}>
                    <Link
                      to={`/products?category=${category.id}`}
                      onClick={onClose}
                      className="flex items-center justify-between px-4 py-2.5 text-[14px] text-ink-body"
                    >
                      {category.name}
                      <span className="tabular text-ink-grey">{category.product_count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-2 space-y-1 border-t border-line px-4 pt-4 text-[14px] text-ink-body">
            <ThemeToggle withLabel className="-ml-2 w-full" />
            <Link to="/get-quote" onClick={onClose} className="flex items-center gap-3 py-2 font-semibold text-ink">
              <FileText size={18} className="text-link" aria-hidden />
              Get a business quote
            </Link>
            <a href={CONTACT.phoneHref} className="flex items-center gap-3 py-2">
              <Phone size={18} className="text-link" aria-hidden />
              {CONTACT.phone}
            </a>
            <a href={CONTACT.emailHref} className="flex items-center gap-3 py-2">
              <Mail size={18} className="text-link" aria-hidden />
              {CONTACT.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
