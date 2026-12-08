import type { Config } from "tailwindcss";

/**
 * The accent blue the product page's lower sections run on — Customer Reviews'
 * stars and bars, and the Resources Downloads links. Distinct from `brand-700`.
 */
const ACCENT_BLUE = 'rgb(var(--c-accent) / <alpha-value>)';

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				// The Figma lays every section out on a 1300px column — nav
				// 215..1515, the card rails 218..1515, the mosaic 217..1514.
				// Sections pair `container` with `px-4`, so the max-width has to
				// carry that 16px either side: 1300 + 32.
				'2xl': '1332px'
			}
		},
		extend: {
			fontFamily: {
				sans: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
			},
			colors: {
				// Hamtos brand scale, sampled from the Figma header design.
				// Ordered light -> dark; `brand-700` is the primary blue.
				brand: {
					100: 'rgb(var(--c-brand-100) / <alpha-value>)',
					200: 'rgb(var(--c-brand-200) / <alpha-value>)',
					300: 'rgb(var(--c-brand-300) / <alpha-value>)',
					400: 'rgb(var(--c-brand-400) / <alpha-value>)',
					// Newsletter panel: the Subscribe button.
					450: 'rgb(var(--c-brand-450) / <alpha-value>)',
					500: 'rgb(var(--c-brand-500) / <alpha-value>)',
					600: 'rgb(var(--c-brand-600) / <alpha-value>)',
					700: 'rgb(var(--c-brand-700) / <alpha-value>)',
					800: 'rgb(var(--c-brand-800) / <alpha-value>)',
					// Newsletter panel fill. Within four steps of `800` per channel
					// but specified separately in the Figma, so kept exact.
					850: 'rgb(var(--c-brand-850) / <alpha-value>)',
					900: 'rgb(var(--c-brand-900) / <alpha-value>)',
					950: 'rgb(var(--c-brand-950) / <alpha-value>)',
				},
				// Dark-only storefront (Dec 2026). Page canvas, raised panels (menus,
				// hover) and hairlines. Cards use shadcn's `card` token.
				canvas: 'rgb(var(--c-canvas) / <alpha-value>)',
				// Header bands: the logo's own brand blue #004672, the same in both themes.
				header: {
					DEFAULT: 'rgb(var(--c-header) / <alpha-value>)',
					deep: 'rgb(var(--c-header-deep) / <alpha-value>)',
				},
				// Hover and divider washes: black at low opacity on light, white on dark.
				fg: 'rgb(var(--c-fg) / <alpha-value>)',
				raised: 'rgb(var(--c-raised) / <alpha-value>)',
				line: 'rgb(var(--c-line) / <alpha-value>)',
				// The light well product photos sit in. The ERP's shots are products
				// on white, so a near-white well keeps them crisp on the dark page.
				well: 'rgb(var(--c-well) / <alpha-value>)',
				// Deal prices and badges.
				deal: 'rgb(var(--c-deal) / <alpha-value>)',
				// Inverted for the dark theme: low numbers are dark fills, high
				// numbers are light text, so `text-gray-900` still means "strongest".
				gray: {
					50: 'rgb(var(--c-gray-50) / <alpha-value>)',
					100: 'rgb(var(--c-gray-100) / <alpha-value>)',
					200: 'rgb(var(--c-gray-200) / <alpha-value>)',
					300: 'rgb(var(--c-gray-300) / <alpha-value>)',
					400: 'rgb(var(--c-gray-400) / <alpha-value>)',
					500: 'rgb(var(--c-gray-500) / <alpha-value>)',
					600: 'rgb(var(--c-gray-600) / <alpha-value>)',
					700: 'rgb(var(--c-gray-700) / <alpha-value>)',
					800: 'rgb(var(--c-gray-800) / <alpha-value>)',
					900: 'rgb(var(--c-gray-900) / <alpha-value>)',
				},
				// Active-filter chip on the product listing toolbar.
				highlight: 'rgb(var(--c-highlight) / <alpha-value>)',
				// Resources Downloads: the file links.
				link: ACCENT_BLUE,
				// Customer Reviews runs on its own palette in the Figma, distinct
				// from the brand blue used everywhere else on the page.
				review: {
					star: ACCENT_BLUE,
					meta: 'rgb(var(--c-review-meta) / <alpha-value>)',
					verified: 'rgb(var(--c-review-verified) / <alpha-value>)',
				},
				// Filled portion of each bar in the review histogram.
				star: 'rgb(var(--c-star) / <alpha-value>)',
				// Product detail: the "FLASH SALE" badge and header rating stars.
				flash: 'rgb(var(--c-flash) / <alpha-value>)',
				surface: {
					DEFAULT: 'rgb(var(--c-surface-DEFAULT) / <alpha-value>)',
					line: 'rgb(var(--c-surface-line) / <alpha-value>)',
					// Product detail: the Quick Specs table's cell grid.
					grid: 'rgb(var(--c-surface-grid) / <alpha-value>)',
					// Product detail: the specification table's alternate stripe,
					// laid down at 20%.
					mist: 'rgb(var(--c-surface-mist) / <alpha-value>)',
					accent: 'rgb(var(--c-surface-accent) / <alpha-value>)',
					// Collapse-toggle chip on the filter sidebar.
					chip: 'rgb(var(--c-surface-chip) / <alpha-value>)',
					// Product-card image well.
					placeholder: 'rgb(var(--c-surface-placeholder) / <alpha-value>)',
					// Purchase rail: payment-partner card outline, quantity control outline.
					card: 'rgb(var(--c-surface-card) / <alpha-value>)',
					// Product detail: the active tab's fill.
					tab: 'rgb(var(--c-surface-tab) / <alpha-value>)',
					// Product detail header: the light-blue trust-badge band.
					trust: 'rgb(var(--c-surface-trust) / <alpha-value>)',
					control: 'rgb(var(--c-surface-control) / <alpha-value>)',
					muted: 'rgb(var(--c-surface-muted) / <alpha-value>)',
					subtle: 'rgb(var(--c-surface-subtle) / <alpha-value>)',
					// Full-bleed band holding the brand wall and the servers rail.
					band: 'rgb(var(--c-surface-band) / <alpha-value>)',
					// Placeholder fill behind the promo tiles on the blue band.
					tile: 'rgb(var(--c-surface-tile) / <alpha-value>)',
					// Off-white. Used as a foreground, on the newsletter panel.
					paper: 'rgb(var(--c-surface-paper) / <alpha-value>)',
					// "Shop In Best Pricing" panel between the homepage rails.
					panel: 'rgb(var(--c-surface-panel) / <alpha-value>)',
					// Product card: "Fulfilled by Hamtos" chip, and the quotation
					// button on an out-of-stock card.
					badge: 'rgb(var(--c-surface-badge) / <alpha-value>)',
					quote: 'rgb(var(--c-surface-quote) / <alpha-value>)',
					// Ring around the carousel's prev/next arrows.
					arrow: 'rgb(var(--c-surface-arrow) / <alpha-value>)',
					// Pastel washes behind the homepage category mosaic tiles.
					'tint-blue': 'rgb(var(--c-surface-tint-blue) / <alpha-value>)',
					'tint-mint': 'rgb(var(--c-surface-tint-mint) / <alpha-value>)',
					'tint-cream': 'rgb(var(--c-surface-tint-cream) / <alpha-value>)',
					'tint-lilac': 'rgb(var(--c-surface-tint-lilac) / <alpha-value>)',
				},
				// Stock / delivery affirmatives, sampled from the Figma product card.
				success: {
					DEFAULT: 'rgb(var(--c-success-DEFAULT) / <alpha-value>)',
					dark: 'rgb(var(--c-success-dark) / <alpha-value>)',
					light: 'rgb(var(--c-success-light) / <alpha-value>)',
					// Product detail purchase rail: "In Stock" and the Add To Cart fill.
					bright: 'rgb(var(--c-success-bright) / <alpha-value>)',
					deep: 'rgb(var(--c-success-deep) / <alpha-value>)',
				},
				ink: {
					DEFAULT: 'rgb(var(--c-ink-DEFAULT) / <alpha-value>)',
					// "Shop By Categories" heading.
					jet: 'rgb(var(--c-ink-jet) / <alpha-value>)',
					// Product detail page: the product title.
					title: 'rgb(var(--c-ink-title) / <alpha-value>)',
					// Product detail: label on the active tab.
					midnight: 'rgb(var(--c-ink-midnight) / <alpha-value>)',
					// Reviews: star-level labels and their counts.
					coal: 'rgb(var(--c-ink-coal) / <alpha-value>)',
					// Nav bar / category dropdown fill, per the Figma nav frame.
					navy: 'rgb(var(--c-ink-navy) / <alpha-value>)',
					// Filter sidebar: section headings, option labels, secondary text.
					deep: 'rgb(var(--c-ink-deep) / <alpha-value>)',
					body: 'rgb(var(--c-ink-body) / <alpha-value>)',
					charcoal: 'rgb(var(--c-ink-charcoal) / <alpha-value>)',
					// Pagination: inactive page numbers, and the Next button fill.
					pewter: 'rgb(var(--c-ink-pewter) / <alpha-value>)',
					graphite: 'rgb(var(--c-ink-graphite) / <alpha-value>)',
					grey: 'rgb(var(--c-ink-grey) / <alpha-value>)',
					// Product detail: the +/- glyphs in the quantity stepper.
					pebble: 'rgb(var(--c-ink-pebble) / <alpha-value>)',
					// Product detail: the FLASH SALE ribbon's label, which the Figma
					// sets dark on the amber fill rather than white.
					ribbon: 'rgb(var(--c-ink-ribbon) / <alpha-value>)',
					// Product detail: the "Q" marker in Questions & Answers.
					ash: 'rgb(var(--c-ink-ash) / <alpha-value>)',
					// Footer category rail links.
					stone: 'rgb(var(--c-ink-stone) / <alpha-value>)',
					// Product card: the struck-through pre-discount price.
					silver: 'rgb(var(--c-ink-silver) / <alpha-value>)',
					slate: 'rgb(var(--c-ink-slate) / <alpha-value>)',
					steel: 'rgb(var(--c-ink-steel) / <alpha-value>)',
					muted: 'rgb(var(--c-ink-muted) / <alpha-value>)',
					soft: 'rgb(var(--c-ink-soft) / <alpha-value>)',
					faint: 'rgb(var(--c-ink-faint) / <alpha-value>)',
				},
				border: 'hsl(var(--border) / <alpha-value>)',
				input: 'hsl(var(--input) / <alpha-value>)',
				ring: 'hsl(var(--ring) / <alpha-value>)',
				background: 'hsl(var(--background) / <alpha-value>)',
				foreground: 'hsl(var(--foreground) / <alpha-value>)',
				primary: {
					DEFAULT: 'hsl(var(--primary) / <alpha-value>)',
					foreground: 'hsl(var(--primary-foreground) / <alpha-value>)'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary) / <alpha-value>)',
					foreground: 'hsl(var(--secondary-foreground) / <alpha-value>)'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive) / <alpha-value>)',
					foreground: 'hsl(var(--destructive-foreground) / <alpha-value>)'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
					foreground: 'hsl(var(--muted-foreground) / <alpha-value>)'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent) / <alpha-value>)',
					foreground: 'hsl(var(--accent-foreground) / <alpha-value>)'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover) / <alpha-value>)',
					foreground: 'hsl(var(--popover-foreground) / <alpha-value>)'
				},
				card: {
					DEFAULT: 'hsl(var(--card) / <alpha-value>)',
					foreground: 'hsl(var(--card-foreground) / <alpha-value>)'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background) / <alpha-value>)',
					foreground: 'hsl(var(--sidebar-foreground) / <alpha-value>)',
					primary: 'hsl(var(--sidebar-primary) / <alpha-value>)',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground) / <alpha-value>)',
					accent: 'hsl(var(--sidebar-accent) / <alpha-value>)',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground) / <alpha-value>)',
					border: 'hsl(var(--sidebar-border) / <alpha-value>)',
					ring: 'hsl(var(--sidebar-ring) / <alpha-value>)'
				}
			},
			backgroundImage: {
				'brand-gradient': 'linear-gradient(90deg, #1C8ACF 0%, #1A74BB 100%)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
