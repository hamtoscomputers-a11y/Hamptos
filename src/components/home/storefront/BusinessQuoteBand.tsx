import { PhoneCall } from "lucide-react"
import { Link } from "react-router-dom"
import { CONTACT } from "@/components/header/navigation"

/**
 * The order a business purchase actually runs in on this site: the quote form,
 * a priced reply, then delivery. A real sequence, hence the numbers.
 */
const STEPS = [
  { title: "Send your list", body: "Model numbers, quantities and where it needs to go." },
  { title: "Get a priced quote", body: "Our team prices the whole order in one reply." },
  { title: "Receive your order", body: "Shipped across the UAE once you confirm." },
]

/**
 * The B2B prompt between the rails.
 *
 * Most of the catalogue is rack gear bought by IT teams and integrators, who
 * order by list rather than one product at a time. The quote form already
 * exists in the header; this gives it a place in the browsing flow, at the
 * point a shopper has seen enough ranges to want pricing on a set.
 */
const BusinessQuoteBand = () => (
  <section aria-labelledby="business-quote-heading" className="bg-white py-8 md:py-12">
    <div className="container mx-auto px-4">
      <div className="grid gap-8 rounded-2xl bg-ink-navy px-6 py-8 text-white sm:px-10 md:py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:px-14">
        <div>
          <h2 id="business-quote-heading" className="text-[26px] font-bold leading-tight sm:text-[32px]">
            Buying for a project or an office?
          </h2>
          <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-white/75">
            Send us the full list and get one quote for everything — switches, firewalls, wireless and servers
            together.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/get-quote"
              className="inline-flex h-11 items-center rounded-lg bg-white px-5 text-[14px] font-semibold text-ink-navy transition-colors hover:bg-surface-tint-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-navy"
            >
              Request a quote
            </Link>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/30 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <PhoneCall size={16} aria-hidden />
              Call our sales team
            </a>
          </div>
        </div>

        <ol className="grid gap-3 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-xl bg-white/[0.06] p-5">
              <span
                aria-hidden
                className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-700 text-[14px] font-bold"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 text-[15px] font-semibold">{step.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-white/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
)

export default BusinessQuoteBand
