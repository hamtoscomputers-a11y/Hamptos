/**
 * The prerendered page this visit started on, kept from before React replaces
 * it. A product page needs the ERP; when the ERP does not answer, the page
 * falls back to this text instead of telling visitors and search engines that
 * the product does not exist.
 */
export interface PrerenderedPage {
  html: string
  title: string
  description: string
  canonical: string
  image: string
  jsonLd: Record<string, unknown>[]
}

const samePath = (path: string) => path.replace(/\/+$/, "")

let captured: { path: string; page: PrerenderedPage } | null = null

/** Called once by main.tsx, before the first render. */
export function capturePrerendered(): void {
  const main = document.querySelector<HTMLElement>("#root > main")
  // A div, because the app shell has its own <main>.
  const html = main ? `<div style="${main.style.cssText}">${main.innerHTML}</div>` : ""
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href
  // No canonical: the plain app shell or a noindex page, neither worth keeping.
  if (!html || !canonical) return
  const meta = (selector: string) => document.querySelector<HTMLMetaElement>(selector)?.content ?? ""
  const jsonLd: Record<string, unknown>[] = []
  for (const script of document.querySelectorAll('script[type="application/ld+json"][data-rh]')) {
    try {
      jsonLd.push(JSON.parse(script.textContent ?? ""))
    } catch {
      // A block that does not parse is left out.
    }
  }
  captured = {
    path: samePath(window.location.pathname),
    page: {
      html,
      title: document.title,
      description: meta('meta[name="description"]'),
      canonical,
      image: meta('meta[property="og:image"]'),
      jsonLd,
    },
  }
}

/** The prerendered page for a path, when that is where the visit started. */
export const prerenderedFor = (pathname: string): PrerenderedPage | null =>
  captured?.path === samePath(pathname) ? captured.page : null
