import { useEffect, useRef, useState } from "react"
import { ChevronDown, FileText, LayoutGrid, MapPin, Menu, PhoneCall, ShoppingCart, Truck } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import { useSelector } from "react-redux"
import type { RootState } from "../store"
import { CATEGORY_TREE_PARAMS, useCategories } from "../api/hooks/useCategories"
import logo from "../assets/mainLogo-light.png"
import MegaMenu from "./header/MegaMenu"
import MobileMenu from "./header/MobileMenu"
import SearchBox from "./header/SearchBox"
import ThemeToggle from "./header/ThemeToggle"
import { CONTACT, NAV_CATEGORIES, SHIPPING_NOTICE } from "./header/navigation"
import { useHeaderSearch } from "./header/useHeaderSearch"

const displayPhone = CONTACT.phone.replace(/^\+971(\d)(\d{3})(\d{4})$/, "+971 $1 $2 $3")

/** How long the pointer may leave the menu before it closes. */
const HOVER_CLOSE_MS = 180

/**
 * Site header, dark storefront edition.
 *
 * Three bands, in the order the reference marketplaces use: a thin utility
 * strip that scrolls away, then the logo/search/cart bar and the department
 * row, which stay pinned to the top so search is always one tap away.
 */
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const closeTimer = useRef<number>()
  const location = useLocation()
  const { query, setQuery, submit } = useHeaderSearch()

  const cartItems = useSelector((state: RootState) => state.cart.items)
  const cartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0)

  const { data } = useCategories(CATEGORY_TREE_PARAMS)
  const categories = data?.data ?? []

  useEffect(() => {
    setMenuOpen(false)
    setDrawerOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setMenuOpen(false)
      setDrawerOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const holdOpen = () => {
    window.clearTimeout(closeTimer.current)
    setMenuOpen(true)
  }
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), HOVER_CLOSE_MS)
  }

  return (
    <>
      {/* The header chrome is dark in both themes, as Amazon keeps its own:
          the `dark` class scopes the dark palette to these bands. */}
      <div className="dark border-b border-line bg-canvas text-[12.5px] text-ink-body">
        <div className="container mx-auto flex h-8 items-center justify-between gap-4 px-4">
          <p className="flex items-center gap-2">
            <Truck size={14} className="text-link" aria-hidden />
            {SHIPPING_NOTICE}
          </p>
          <div className="hidden items-center gap-5 md:flex">
            <a href={CONTACT.phoneHref} className="hover:text-ink">
              {displayPhone}
            </a>
            <a href={CONTACT.emailHref} className="hover:text-ink">
              {CONTACT.email}
            </a>
          </div>
        </div>
      </div>

      <header className="dark sticky top-0 z-[100] border-b border-line bg-ink-navy/95 backdrop-blur supports-[backdrop-filter]:bg-ink-navy/85">
        <div className="container mx-auto flex h-16 items-center gap-3 px-4 md:gap-6">
          <button
            type="button"
            className="-ml-1 rounded-md p-1.5 text-ink md:hidden"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={24} aria-hidden />
          </button>

          <Link to="/" className="shrink-0" aria-label="Hamtos Computers home">
            <img src={logo} alt="Hamtos" width={176} height={33} className="h-7 w-auto md:h-[33px]" />
          </Link>

          {/* Amazon's "Deliver to" line. The store ships within the UAE only,
              so it states that rather than offering a picker. */}
          <p className="hidden shrink-0 items-center gap-1.5 text-ink xl:flex">
            <MapPin size={20} strokeWidth={1.75} className="text-ink-body" aria-hidden />
            <span className="text-[12px] leading-tight text-ink-body">
              Deliver to
              <span className="block text-[14px] font-semibold text-ink">UAE</span>
            </span>
          </p>

          <SearchBox
            value={query}
            onChange={setQuery}
            onSubmit={submit}
            className="hidden flex-1 md:block lg:mx-2"
          />

          <nav aria-label="Account and cart" className="ml-auto flex items-center gap-1 md:ml-0">
            <ThemeToggle />
            <Link
              to="/get-quote"
              className="hidden items-center gap-2 rounded-lg px-3 py-2 text-ink hover:bg-fg/[0.06] lg:flex"
            >
              <FileText size={20} strokeWidth={1.75} aria-hidden />
              <span className="text-left text-[12px] leading-tight text-ink-body">
                Business
                <span className="block text-[14px] font-semibold text-ink">Get a quote</span>
              </span>
            </Link>
            <Link
              to="/cart"
              className="relative flex items-center gap-2 rounded-lg px-3 py-2 text-ink hover:bg-fg/[0.06]"
              aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            >
              <span className="relative">
                <ShoppingCart size={24} strokeWidth={1.75} aria-hidden />
                <span className="tabular absolute -right-2.5 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-deal px-1 text-[11px] font-bold text-ink-ribbon">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              </span>
              <span className="hidden text-[14px] font-semibold sm:block">Cart</span>
            </Link>
          </nav>
        </div>

        <div className="container mx-auto px-4 pb-3 md:hidden">
          <SearchBox value={query} onChange={setQuery} onSubmit={submit} idSuffix="-mobile" />
        </div>

        <div className="hidden border-t border-fg/[0.06] bg-card/60 md:block">
          <div className="container relative mx-auto flex h-11 items-center gap-1 px-4" onPointerLeave={scheduleClose}>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mega-menu"
              onClick={() => setMenuOpen((open) => !open)}
              onPointerEnter={(event) => event.pointerType === "mouse" && holdOpen()}
              className={`flex h-full items-center gap-2 px-3 text-[14px] font-semibold transition-colors ${
                menuOpen ? "bg-raised text-ink" : "text-ink hover:bg-fg/[0.05]"
              }`}
            >
              <LayoutGrid size={17} aria-hidden />
              All categories
              <ChevronDown size={15} className={`transition-transform ${menuOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>

            <ul className="flex min-w-0 flex-1 items-center overflow-hidden">
              {NAV_CATEGORIES.map(({ label, href }) => (
                <li key={label} className="shrink-0">
                  <Link
                    to={href}
                    className="flex h-11 items-center px-3 text-[14px] text-ink-body transition-colors hover:text-ink"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <a
              href={CONTACT.phoneHref}
              className="hidden shrink-0 items-center gap-2 text-[13px] text-ink-body hover:text-ink xl:flex"
            >
              <PhoneCall size={15} className="text-link" aria-hidden />
              Sales {displayPhone}
            </a>

            {menuOpen && (
              <div
                id="mega-menu"
                className="absolute inset-x-4 top-full z-[110]"
                onPointerEnter={holdOpen}
              >
                <MegaMenu categories={categories} onNavigate={() => setMenuOpen(false)} />
              </div>
            )}
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-[90] hidden bg-black/50 md:block"
          onClick={() => setMenuOpen(false)}
          aria-hidden
        />
      )}

      {drawerOpen && <MobileMenu categories={categories} onClose={() => setDrawerOpen(false)} />}
    </>
  )
}

export default Header
