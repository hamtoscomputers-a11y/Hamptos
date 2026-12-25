import { fitName, H1_MAX_CHARS } from "@/lib/textFit"
import type { ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  BadgeCheck,
  Boxes,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileText,
  ShieldCheck,
  Tag,
  Truck,
} from "lucide-react";
import Seo, { SITE_URL } from "@/components/Seo";
import PdpSection from "@/components/products/PdpSection";
import { countryRangePath } from "@/content/countryBrandNotes";
import { COUNTRY_INDEX } from "@/content/countryIndex";
import {
  REYEE_BUYING,
  REYEE_PRODUCTS,
  RUIJIE_BRAND,
  RUIJIE_PATH,
  findReyeeProduct,
  relatedReyee,
  reyeePath,
  reyeeQuoteHref,
  type ReyeeProduct,
} from "@/content/ruijieReyee";

/**
 * Ruijie Reyee brand page and model pages. Static content (Ruijie has no ERP
 * products): plain markup with no browser-only APIs, so the prerender renders
 * exactly what the browser shows.
 */

const PROSE = "max-w-[80ch] text-[15.5px] leading-[1.7] text-ink-body";
const CTA =
  "inline-flex h-10 items-center rounded-full bg-brand-700 px-5 text-[14px] font-semibold text-white hover:bg-brand-600";
const COUNTRIES = COUNTRY_INDEX.map((c) => c.country);
const COUNTRY_LIST = `${COUNTRIES.slice(0, -1).join(", ")} and ${COUNTRIES.at(-1)}`;

const brandUrl = `${SITE_URL}${RUIJIE_PATH}`;

const Breadcrumb = ({ product }: { product?: ReyeeProduct }) => (
  <nav aria-label="Breadcrumb" className="text-[13px] text-ink-grey">
    <Link to="/" className="hover:text-ink">
      Home
    </Link>{" "}
    &rsaquo;{" "}
    <Link to="/partners" className="hover:text-ink">
      Brands
    </Link>{" "}
    &rsaquo;{" "}
    {product ? (
      <>
        <Link to={RUIJIE_PATH} className="hover:text-ink">
          Ruijie Reyee
        </Link>{" "}
        &rsaquo; <span className="text-ink-body">{product.sku}</span>
      </>
    ) : (
      <span className="text-ink-body">Ruijie Reyee</span>
    )}
  </nav>
);

const Tile = ({ product }: { product: ReyeeProduct }) => (
  <li>
    <Link
      to={reyeePath(product)}
      className="group flex h-full flex-col rounded-xl bg-card p-3 ring-1 ring-line transition hover:ring-brand-300"
    >
      <span className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-white p-2">
        <img
          src={product.image}
          alt={product.alt}
          width={200}
          height={150}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="max-h-full w-auto object-contain"
        />
      </span>
      <span className="mt-2 text-[13px] font-semibold text-ink">
        {product.sku}
      </span>
      <span className="line-clamp-3 text-[13.5px] leading-[19px] text-ink-body group-hover:text-ink">
        {product.short}
      </span>
      <span className="mt-auto pt-2 text-[13px] font-semibold text-link">
        Details &amp; quotation
      </span>
    </Link>
  </li>
);

const Grid = ({
  products,
  label,
}: {
  products: ReyeeProduct[];
  label: string;
}) => (
  <ul
    aria-label={label}
    className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
  >
    {products.map((p) => (
      <Tile key={p.slug} product={p} />
    ))}
  </ul>
);

/* ------------------------------------------------------------------ brand */

export function ruijieBrandJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${brandUrl}#webpage`,
      url: brandUrl,
      name: RUIJIE_BRAND.metaTitle,
      description: RUIJIE_BRAND.metaDescription,
      inLanguage: "en",
      about: { "@type": "Brand", name: "Ruijie" },
      isPartOf: { "@type": "WebSite", name: "Hamtos Computers", url: SITE_URL },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: REYEE_PRODUCTS.length,
        itemListElement: REYEE_PRODUCTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}${reyeePath(p)}`,
          name: p.name,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Brands",
          item: `${SITE_URL}/partners`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Ruijie Reyee",
          item: brandUrl,
        },
      ],
    },
  ];
}

export const RuijieBrandBody = () => {
  const quote = reyeeQuoteHref("Ruijie Reyee products");
  return (
    <div className="pb-10">
      <section className="container mx-auto px-4 pt-6 md:pt-8">
        <Breadcrumb />
        <div className="mt-4 rounded-2xl bg-card px-5 py-7 ring-1 ring-line md:px-8 md:py-9">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-700/10 px-3 py-1 text-[13px] font-semibold text-link ring-1 ring-inset ring-brand-700/30">
            <BadgeCheck size={15} aria-hidden /> Authorized Ruijie partner
          </p>
          <h1 className="mt-3 text-[26px] font-bold leading-tight text-ink md:text-[32px]">
            {RUIJIE_BRAND.h1}
          </h1>
          <p className="mt-1 text-[14px] text-ink-grey">{RUIJIE_BRAND.lines}</p>
          <div className={`mt-3 ${PROSE}`}>
            {RUIJIE_BRAND.intro.map((p) => (
              <p key={p.slice(0, 32)} className="mt-2 first:mt-0">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to={quote} className={CTA}>
              Ask for Quotation
            </Link>
            <ul className="flex flex-wrap gap-2">
              {RUIJIE_BRAND.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex h-10 items-center rounded-full px-4 text-[14px] text-ink-body ring-1 ring-line hover:text-ink hover:ring-brand-300"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {RUIJIE_BRAND.sections.map((s) => {
        const products = REYEE_PRODUCTS.filter((p) =>
          s.groups.includes(p.group),
        );
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`h-${s.id}`}
            className="container mx-auto scroll-mt-24 px-4 pt-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2
                id={`h-${s.id}`}
                className="text-[20px] font-semibold text-ink"
              >
                {s.title}
                <span className="tabular ml-2 text-[13px] font-normal text-ink-grey">
                  {products.length}
                </span>
              </h2>
              <Link
                to={s.category.href}
                className="text-[14px] font-semibold text-link hover:underline"
              >
                {s.category.label}, every brand
              </Link>
            </div>
            <div className={`mt-2 ${PROSE}`}>
              {s.text.map((t) => (
                <p key={t.slice(0, 32)} className="mt-2 first:mt-0">
                  {t}
                </p>
              ))}
            </div>
            <Grid products={products} label={s.title} />
          </section>
        );
      })}

      <section
        aria-labelledby="ruijie-africa"
        className="container mx-auto px-4 pt-10"
      >
        <h2 id="ruijie-africa" className="text-[20px] font-semibold text-ink">
          Ruijie Reyee for {COUNTRY_LIST}
        </h2>
        <p className={`mt-2 ${PROSE}`}>
          <Truck
            size={16}
            className="mr-1.5 inline align-[-2px] text-link"
            aria-hidden
          />
          HamtoS delivers from Dubai to six African markets in 2–6 business
          days. Every Reyee model is priced by quotation, and bulk and project
          orders get project pricing.
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {COUNTRY_INDEX.map((c) => (
            <li key={c.slug}>
              <Link
                to={countryRangePath("ruijie-reyee", c.slug) ?? `/${c.slug}`}
                className="text-link hover:underline"
              >
                {countryRangePath("ruijie-reyee", c.slug)
                  ? `Reyee models for ${c.country}`
                  : `Networking equipment for ${c.country}`}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="ruijie-faq"
        className="container mx-auto px-4 pt-10"
      >
        <h2 id="ruijie-faq" className="text-[20px] font-semibold text-ink">
          Buying Ruijie Reyee from HamtoS
        </h2>
        <dl className="mt-3 max-w-[80ch] divide-y divide-line rounded-xl bg-card px-5 ring-1 ring-line">
          {RUIJIE_BRAND.faq.map((f) => (
            <div key={f.q} className="py-4">
              <dt className="font-semibold text-ink">{f.q}</dt>
              <dd className="mt-1 text-[15px] leading-[1.65] text-ink-body">
                {f.a}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container mx-auto px-4 pt-10">
        <div className="rounded-2xl bg-card px-5 py-6 ring-1 ring-line md:px-8">
          <p className={PROSE}>
            <FileText
              size={16}
              className="mr-1.5 inline align-[-2px] text-link"
              aria-hidden
            />
            {RUIJIE_BRAND.cta}
          </p>
          <p className="mt-4">
            <Link to={quote} className={CTA}>
              Ask for Quotation
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export const RuijieBrandPage = () => (
  <>
    <Seo
      title={RUIJIE_BRAND.metaTitle}
      description={RUIJIE_BRAND.metaDescription}
      canonical={brandUrl}
      jsonLd={ruijieBrandJsonLd()}
    />
    <RuijieBrandBody />
  </>
);

/* ---------------------------------------------------------------- product */

export function reyeeProductJsonLd(p: ReyeeProduct) {
  const url = `${SITE_URL}${reyeePath(p)}`;
  // No Product JSON-LD: quotation-only (same rule as src/lib/productSeo.ts).
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Brands",
          item: `${SITE_URL}/partners`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Ruijie Reyee",
          item: brandUrl,
        },
        { "@type": "ListItem", position: 4, name: p.sku, item: url },
      ],
    },
  ];
}

const SECTION_NAV = [
  ["features", "Features"],
  ["specifications", "Specifications"],
  ["order", "Order information"],
  ["resources", "Resources"],
  ["faq", "FAQs"],
] as const;

const SpecTable = ({
  title,
  rows,
}: {
  title: string;
  rows: [string, string][];
}) =>
  rows.length ? (
    <div className="overflow-hidden rounded-xl ring-1 ring-line">
      <h3 className="border-b border-line bg-black/[0.03] px-4 py-2.5 text-[14px] font-semibold text-ink">
        {title}
      </h3>
      <table className="w-full text-[14px]">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b border-line last:border-0">
              <th
                scope="row"
                className="w-[42%] px-4 py-2.5 text-left align-top font-medium text-ink-grey"
              >
                {k}
              </th>
              <td className="px-4 py-2.5 align-top text-ink-body">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : null;

const SectionTitle = ({
  id,
  children,
  aside,
}: {
  id: string;
  children: ReactNode;
  aside?: ReactNode;
}) => (
  <div className="flex flex-wrap items-baseline justify-between gap-3">
    <h2
      id={`${id}-heading`}
      className="text-[20px] font-semibold text-ink md:text-[22px]"
    >
      {children}
    </h2>
    {aside}
  </div>
);

export const ReyeeProductBody = ({ product: p }: { product: ReyeeProduct }) => {
  const quote = reyeeQuoteHref(p.sku);
  const related = relatedReyee(p);
  const keyFacts = [
    ...p.hardware.slice(0, 2),
    ...p.productInfo.filter(([k]) => /^(Ports|PoE)$/.test(k)),
  ].slice(0, 4);
  const buying = [
    { ...REYEE_BUYING.bulk, icon: Boxes },
    { ...REYEE_BUYING.price, icon: Tag },
    { ...REYEE_BUYING.partner, icon: ShieldCheck },
  ];
  return (
    <div className="pb-12">
      {/* Hero */}
      <section className="container mx-auto px-4 pt-6 md:pt-8">
        <Breadcrumb product={p} />
        <div className="mt-4 grid gap-8 rounded-2xl bg-card p-5 ring-1 ring-line md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:p-8">
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-white p-6 ring-1 ring-line md:sticky md:top-24 md:self-start">
            <img
              src={p.image}
              alt={p.alt}
              width={520}
              height={520}
              referrerPolicy="no-referrer"
              className="max-h-full w-auto object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-700/10 px-3 py-1 text-[13px] font-semibold text-link ring-1 ring-inset ring-brand-700/30">
              <BadgeCheck size={15} aria-hidden /> Authorized Ruijie partner
            </p>
            <h1 className="mt-3 text-[24px] font-bold leading-tight text-ink md:text-[30px]">
              {reyeeH1(p.name)}
            </h1>
            <p className="mt-2 text-[14px] text-ink-grey">
              Model <span className="font-semibold text-ink-body">{p.sku}</span>{" "}
              · {p.group} ·{" "}
              <Link to={RUIJIE_PATH} className="text-link hover:underline">
                Ruijie Reyee
              </Link>
            </p>
            <p className="mt-1 text-[14px] text-ink-grey">For: {p.use}</p>
            <p className={`mt-4 ${PROSE}`}>{p.short}</p>

            <dl className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {keyFacts.map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-lg bg-black/[0.03] px-3 py-2 ring-1 ring-line"
                >
                  <dt className="text-[12px] font-medium uppercase tracking-wide text-ink-grey">
                    {k}
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-medium text-ink">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 rounded-xl p-4 ring-1 ring-line">
              <p className="text-[15px] font-semibold text-ink">
                Price: Ask for Quotation
              </p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-ink-body">
                Bulk and project pricing on request. Delivery from Dubai to{" "}
                {COUNTRY_LIST} in 2–6 business days.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to={quote} className={CTA}>
                  Ask for Quotation
                </Link>
                <a
                  href={p.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-[14px] font-semibold text-ink ring-1 ring-line hover:ring-brand-300"
                >
                  <FileText size={15} aria-hidden /> Datasheet
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In-page navigation */}
      <nav aria-label="On this page" className="container mx-auto px-4 pt-5">
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {SECTION_NAV.map(([id, label]) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                className="inline-flex h-9 items-center rounded-full bg-card px-4 text-[14px] text-ink-body ring-1 ring-line hover:text-ink hover:ring-brand-300"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container mx-auto space-y-5 px-4 pt-5">
        {/* Overview + features */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="scroll-mt-24 rounded-2xl bg-card p-5 ring-1 ring-line md:p-8"
        >
          <SectionTitle id="features">{p.sku} features</SectionTitle>
          <div className={`mt-3 ${PROSE}`}>
            {p.description.map((t) => (
              <p key={t.slice(0, 32)} className="mt-3 first:mt-0">
                {t}
              </p>
            ))}
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f) => (
              <li
                key={f.title}
                className="flex gap-3 rounded-xl p-4 ring-1 ring-line"
              >
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-link"
                  aria-hidden
                />
                <div>
                  <h3 className="text-[15px] font-semibold text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink-body">
                    {f.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Specifications */}
        <section
          id="specifications"
          aria-labelledby="specifications-heading"
          className="scroll-mt-24 rounded-2xl bg-card p-5 ring-1 ring-line md:p-8"
        >
          <SectionTitle id="specifications">{p.sku} key specifications</SectionTitle>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <SpecTable title="Product information" rows={p.productInfo} />
            <div className="space-y-4">
              <SpecTable title="Hardware specifications" rows={p.hardware} />
              <SpecTable title="Software specifications" rows={p.software} />
            </div>
          </div>
          <p className="mt-4 text-[13px] text-ink-grey">
            Specifications from{" "}
            <a
              href={p.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link hover:underline"
            >
              Ruijie's official {p.sku} page{" "}
              <ExternalLink
                size={12}
                className="inline align-[-1px]"
                aria-hidden
              />
            </a>
            . We confirm the exact hardware version on your quotation.
          </p>
        </section>

        {/* Order information */}
        <section
          id="order"
          aria-labelledby="order-heading"
          className="scroll-mt-24 rounded-2xl bg-card p-5 ring-1 ring-line md:p-8"
        >
          <SectionTitle id="order">{p.sku} order information</SectionTitle>
          <div className="mt-4 overflow-x-auto rounded-xl ring-1 ring-line">
            <table className="w-full min-w-[520px] text-[14px]">
              <thead className="bg-black/[0.03] text-left text-ink">
                <tr>
                  <th scope="col" className="px-4 py-2.5 font-semibold">
                    Model
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">
                    Description
                  </th>
                  <th scope="col" className="px-4 py-2.5 font-semibold">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-3 align-top font-semibold text-ink">
                    {p.sku}
                  </td>
                  <td className="px-4 py-3 align-top text-ink-body">
                    {p.short}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <Link
                      to={quote}
                      className="font-semibold text-link hover:underline"
                    >
                      Ask for Quotation
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {p.inBox.length > 0 && (
            <div className="mt-5">
              <h3 className="text-[15px] font-semibold text-ink">In the box</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {p.inBox.map(([item, qty]) => (
                  <li
                    key={item}
                    className="rounded-full px-3 py-1 text-[13.5px] text-ink-body ring-1 ring-line"
                  >
                    {item} <span className="text-ink-grey">× {qty}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className={`mt-5 ${PROSE}`}>
            To order, send the model and quantity through the quotation form. We
            reply with price, availability and lead time, and confirm the
            warranty that applies to your unit.
          </p>
        </section>

        {/* Resources */}
        <section
          id="resources"
          aria-labelledby="resources-heading"
          className="scroll-mt-24 rounded-2xl bg-card p-5 ring-1 ring-line md:p-8"
        >
          <SectionTitle id="resources">{p.sku} datasheet and resources</SectionTitle>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {p.resources.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-center gap-3 rounded-xl p-4 text-[14.5px] font-medium text-ink ring-1 ring-line hover:ring-brand-300"
                >
                  <FileText
                    size={20}
                    className="shrink-0 text-link"
                    aria-hidden
                  />
                  <span className="flex-1">{r.label}</span>
                  <ExternalLink
                    size={14}
                    className="shrink-0 text-ink-grey"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] text-ink-grey">
            Documents open on Ruijie's website.
          </p>
        </section>

        {/* FAQs */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="scroll-mt-24 rounded-2xl bg-card p-5 ring-1 ring-line md:p-8"
        >
          <SectionTitle id="faq">{p.sku} FAQs</SectionTitle>
          <div className="mt-3 divide-y divide-line">
            {[
              ...p.faqs,
              {
                q: `Can I order the ${p.sku} in bulk?`,
                a: "Yes. Send the quantity with your request and we price the order as a project, with lower unit prices for larger quantities.",
              },
              {
                q: `Do you deliver the ${p.sku} to Africa?`,
                a: `Yes. We ship from Dubai to ${COUNTRY_LIST}, with delivery in 2–6 business days.`,
              },
            ].map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[15.5px] font-semibold text-ink">
                  {f.q}
                  <ChevronDown
                    size={18}
                    className="mt-0.5 shrink-0 text-ink-grey transition group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="mt-2 max-w-[80ch] text-[15px] leading-[1.65] text-ink-body">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Buying with HamtoS */}
        <section
          aria-label="Buying Ruijie Reyee from HamtoS"
          className="grid gap-4 md:grid-cols-3"
        >
          {buying.map((b) => (
            <div
              key={b.title}
              className="flex flex-col rounded-2xl bg-card p-5 ring-1 ring-line md:p-6"
            >
              <b.icon size={24} className="text-link" aria-hidden />
              <h3 className="mt-3 text-[17px] font-semibold text-ink">
                {b.title}
              </h3>
              {b.text.map((t) => (
                <p
                  key={t.slice(0, 32)}
                  className="mt-2 text-[14.5px] leading-relaxed text-ink-body"
                >
                  {t}
                </p>
              ))}
            </div>
          ))}
        </section>

        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-brand-700 p-6 text-white md:flex-row md:items-center md:p-8">
          <div>
            <h2 className="text-[20px] font-semibold">
              Get a quotation for the {p.sku}
            </h2>
            <p className="mt-1 text-[14.5px] text-white/85">
              Send the quantity and delivery country. One reply covers price,
              stock and lead time.
            </p>
          </div>
          <Link
            to={quote}
            className="inline-flex h-11 shrink-0 items-center rounded-full bg-white px-6 text-[14.5px] font-semibold text-brand-700 hover:bg-white/90"
          >
            Ask for Quotation
          </Link>
        </section>
      </div>

      {related.length > 0 && (
        <section
          aria-labelledby="related-reyee"
          className="container mx-auto px-4 pt-10"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2
              id="related-reyee"
              className="text-[20px] font-semibold text-ink"
            >
              Other Reyee models like the {p.sku}
            </h2>
            <Link
              to={RUIJIE_PATH}
              className="text-[14px] font-semibold text-link hover:underline"
            >
              All {REYEE_PRODUCTS.length} Ruijie Reyee models
            </Link>
          </div>
          <Grid products={related} label="Related Reyee models" />
        </section>
      )}
    </div>
  );
};

export const ReyeeProductPage = () => {
  const { model } = useParams<{ model: string }>();
  const product = findReyeeProduct(model);
  if (!product) return <Navigate to={RUIJIE_PATH} replace />;
  return (
    <>
      <Seo
        title={product.metaTitle}
        description={product.metaDescription}
        canonical={`${SITE_URL}${reyeePath(product)}`}
        image={product.image}
        type="product"
        jsonLd={reyeeProductJsonLd(product)}
      />
      <ReyeeProductBody product={product} />
    </>
  );
};

export default RuijieBrandPage;

/** Model page H1 at most 70 characters: long names drop the "Reyee" sub-brand first. */
function reyeeH1(name: string): string {
  return fitName(name.length > H1_MAX_CHARS ? name.replace(/^Ruijie Reyee /, "Ruijie ") : name, H1_MAX_CHARS)
}
