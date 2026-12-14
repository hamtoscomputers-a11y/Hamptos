import { Link, Navigate, useParams } from "react-router-dom";
import { BadgeCheck, ExternalLink, FileText, Truck } from "lucide-react";
import Seo, { SITE_URL } from "@/components/Seo";
import PdpSection from "@/components/products/PdpSection";
import { COUNTRY_PAGES } from "@/content/countryPages";
import {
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
const COUNTRIES = COUNTRY_PAGES.map((c) => c.country);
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
          {COUNTRY_PAGES.map((c) => (
            <li key={c.slug}>
              <Link to={`/${c.slug}`} className="text-link hover:underline">
                Networking equipment for {c.country}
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
  return [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      image: [p.image],
      description: p.short,
      sku: p.sku,
      mpn: p.sku,
      brand: { "@type": "Brand", name: "Ruijie" },
      url,
      // No Offer: quotation-only, no price shown (same rule as src/lib/productSeo.ts).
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
        { "@type": "ListItem", position: 4, name: p.sku, item: url },
      ],
    },
  ];
}

export const ReyeeProductBody = ({ product: p }: { product: ReyeeProduct }) => {
  const quote = reyeeQuoteHref(p.sku);
  const related = relatedReyee(p);
  return (
    <div className="pb-10">
      <section className="container mx-auto px-4 pt-6 md:pt-8">
        <Breadcrumb product={p} />
        <div className="mt-4 grid gap-6 rounded-2xl bg-card px-5 py-7 ring-1 ring-line md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:px-8 md:py-9">
          <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-white p-4 ring-1 ring-line">
            <img
              src={p.image}
              alt={p.alt}
              width={480}
              height={360}
              referrerPolicy="no-referrer"
              className="max-h-full w-auto object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-700/10 px-3 py-1 text-[13px] font-semibold text-link ring-1 ring-inset ring-brand-700/30">
              <BadgeCheck size={15} aria-hidden /> Authorized Ruijie partner
            </p>
            <h1 className="mt-3 text-[24px] font-bold leading-tight text-ink md:text-[28px]">
              {p.name}
            </h1>
            <p className="mt-1 text-[14px] text-ink-grey">
              Model {p.sku} · {p.group} ·{" "}
              <Link to={RUIJIE_PATH} className="text-link hover:underline">
                Ruijie Reyee
              </Link>
            </p>
            <p className={`mt-3 ${PROSE}`}>{p.short}</p>
            <p className="mt-3 text-[15px] font-semibold text-ink">
              Price: Ask for Quotation
            </p>
            <p className="mt-1 text-[14px] text-ink-body">
              Bulk and project orders get project pricing. Delivery from Dubai
              to {COUNTRY_LIST} in 2–6 business days.
            </p>
            <p className="mt-5">
              <Link to={quote} className={CTA}>
                Ask for Quotation
              </Link>
            </p>
          </div>
        </div>
      </section>

      <PdpSection id="overview" title={`About the ${p.sku}`}>
        <div className={PROSE}>
          {p.description.map((t) => (
            <p key={t.slice(0, 32)} className="mt-3 first:mt-0">
              {t}
            </p>
          ))}
        </div>
      </PdpSection>

      <PdpSection id="specs" title="Key specifications">
        <ul
          className={`list-disc space-y-1 pl-5 marker:text-ink-grey ${PROSE}`}
        >
          {p.specs.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="mt-4 text-[13.5px] text-ink-grey">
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
          . We confirm the exact version and warranty on your quotation.
        </p>
      </PdpSection>

      {related.length > 0 && (
        <section
          aria-labelledby="related-reyee"
          className="container mx-auto px-4 pt-8"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2
              id="related-reyee"
              className="text-[20px] font-semibold text-ink"
            >
              Related Reyee models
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
