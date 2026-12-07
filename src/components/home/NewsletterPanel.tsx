"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { sendContactQuote } from "@/api/services/websiteService"

const TITLE = "New stock and price drops, by email"
const SUBTITLE = "Hear when new ranges arrive and when prices fall."

/**
 * Newsletter capture panel.
 *
 * There is no newsletter endpoint on the ERP, so a subscription is posted
 * through the website contact form with a marker description — matching the
 * behaviour this section already had.
 */
const NewsletterPanel = () => {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubscribe = async (event: React.FormEvent) => {
    event.preventDefault()
    setStatus("loading")

    // The contact endpoint requires a name; derive a best-effort one from the
    // address since the form only collects an email.
    const prefix = email.split("@")[0] ?? ""
    const [first = ""] = prefix.split(/[._-]+/)
    const name = first ? first.charAt(0).toUpperCase() + first.slice(1) : "Subscriber"

    try {
      await sendContactQuote({
        first_name: name,
        last_name: name,
        email,
        description: "This is for newsletter subscription.",
      })
      setStatus("success")
      setEmail("")
    } catch {
      setStatus("error")
    }
  }

  return (
    // Full-bleed panel with container-aligned content, rounded across the top
    // only — it closes the page against the footer.
    <section aria-labelledby="newsletter-heading" className="pb-12 pt-4">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-6 rounded-2xl border border-brand-700/40 bg-gradient-to-r from-brand-100 to-card px-6 py-8 md:px-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="newsletter-heading" className="text-[22px] font-semibold text-ink md:text-[24px]">
              {TITLE}
            </h2>
            <p className="mt-1.5 text-[15px] text-ink-body">{SUBTITLE}</p>
          </div>

          <div>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
                className="h-12 w-full rounded-lg border border-line bg-canvas px-4 text-[15px] text-ink placeholder:text-ink-grey focus:border-brand-300 focus:outline-none focus:ring-1 focus:ring-brand-300 sm:flex-1"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="h-12 whitespace-nowrap rounded-lg bg-brand-700 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
              >
                {status === "loading" ? "Subscribing…" : "Subscribe"}
              </button>
            </form>

            <p className="mt-2.5 text-[13px] text-ink-grey" role={status === "error" ? "alert" : "status"}>
              {status === "success" ? (
                <span className="text-success-dark">Subscribed. Watch your inbox for the next update.</span>
              ) : status === "error" ? (
                <span className="text-red-600 dark:text-red-400">That didn’t go through. Check the address and try again.</span>
              ) : (
                <>
                  By subscribing you agree to the{" "}
                  <Link to="/privacy-policy" className="text-link hover:underline">
                    privacy policy
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsletterPanel
