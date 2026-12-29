import { Link } from "react-router-dom"
import logo from "@/assets/mainLogo-light.png"
import { CONTACT } from "@/components/header/navigation"
import { IT_SERVICES, SOCIAL_LINKS } from "@/components/footer/footerLinks"
import { STORE_RANGES } from "@/components/home/storefront/ranges"
import { COUNTRY_INDEX } from "@/content/countryIndex"

const displayPhone = CONTACT.phone.replace(/^\+971(\d)(\d{3})(\d{4})$/, "+971 $1 $2 $3")

const HELP_LINKS = [
  { label: "About HamtoS", href: "/about" },
  { label: "Contact us", href: "/contact" },
  { label: "Blog and buying guides", href: "/blog" },
  { label: "Get a business quote", href: "/get-quote" },
  { label: "Returns and refunds", href: "/returns-and-refund-policy" },
  { label: "Terms and conditions", href: "/terms-and-conditions" },
  { label: "Privacy policy", href: "/privacy-policy" },
]

const Column = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h2 className="text-[14px] font-semibold text-ink">{title}</h2>
    <div className="mt-4">{children}</div>
  </div>
)

const linkClass = "text-[14px] text-ink-body transition-colors hover:text-ink"

/**
 * Site footer, marketplace style: store details and contact on the left, then
 * shop, help and services columns.
 *
 * Every product link points at a live route. The old footer rail linked to
 * legacy paths (`/electronics`, `/new-releases`…) that only redirect to the
 * full listing in JavaScript — dead weight for crawlers — so they are gone.
 */
const Footer = () => (
  <footer className="dark border-t border-line bg-card text-ink">
    <div className="container mx-auto grid gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))]">
      <div className="max-w-sm">
        <Link to="/" aria-label="Hamtos Computers home">
          <img src={logo} alt="Hamtos" width={176} height={33} className="h-8 w-auto" />
        </Link>
        <address className="mt-5 space-y-1.5 text-[14px] not-italic leading-relaxed text-ink-body">
          <p className="font-semibold text-ink">Hamtos Computers Trading LLC</p>
          <p>Shop No. 14, Gateway Hotel Building</p>
          <p>Bur Dubai, Dubai, United Arab Emirates</p>
          <p className="pt-2">
            <a href={CONTACT.phoneHref} className="hover:text-ink">
              {displayPhone}
            </a>
          </p>
          <p>
            <a href={CONTACT.emailHref} className="hover:text-ink">
              {CONTACT.email}
            </a>
          </p>
        </address>
        <ul className="mt-5 flex items-center gap-2">
          {SOCIAL_LINKS.map(({ name, icon, url }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors hover:border-brand-300"
              >
                <img src={icon} alt="" aria-hidden className="h-4 w-4 opacity-80 brightness-0 invert" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Column title="Shop">
        <ul className="space-y-2.5">
          {STORE_RANGES.map(({ label, href }) => (
            <li key={label}>
              <Link to={href} className={linkClass}>
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/products" className={linkClass}>
              All products
            </Link>
          </li>
        </ul>
      </Column>

      <Column title="Help">
        <ul className="space-y-2.5">
          {HELP_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link to={href} className={linkClass}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Column>

      <Column title="Countries we serve">
        <ul className="space-y-2.5">
          {COUNTRY_INDEX.map((c) => (
            <li key={c.slug}>
              <Link to={`/${c.slug}`} className={linkClass}>
                {c.country}
              </Link>
            </li>
          ))}
        </ul>
      </Column>

      <Column title="IT services">
        <ul className="space-y-2.5 text-[14px] text-ink-body">
          {IT_SERVICES.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
      </Column>
    </div>

    <div className="border-t border-line bg-canvas">
      <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-5 text-[12.5px] text-ink-grey sm:flex-row">
        <p>© {new Date().getFullYear()} Hamtos Computers Trading LLC. All rights reserved.</p>
        <a href="/sitemap.xml" className="hover:text-ink">
          Sitemap
        </a>
      </div>
    </div>
  </footer>
)

export default Footer
