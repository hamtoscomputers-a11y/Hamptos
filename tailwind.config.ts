import type { Config } from "tailwindcss";

/**
 * The accent blue the product page's lower sections run on — Customer Reviews'
 * stars and bars, and the Resources Downloads links. Distinct from `brand-700`.
 */
const ACCENT_BLUE = '#6CB6F5';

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
					100: '#13304F',
					200: '#184068',
					300: '#4DA3F0',
					400: '#1C8ACF',
					// Newsletter panel: the Subscribe button.
					450: '#2486D3',
					500: '#1985C9',
					600: '#147FC2',
					700: '#1A74BB',
					800: '#07619A',
					// Newsletter panel fill. Within four steps of `800` per channel
					// but specified separately in the Figma, so kept exact.
					850: '#0A5D9E',
					900: '#0A2E4D',
					950: '#EAF0F8',
				},
				// Dark-only storefront (Dec 2026). Page canvas, raised panels (menus,
				// hover) and hairlines. Cards use shadcn's `card` token.
				canvas: '#070E1A',
				raised: '#14213A',
				line: '#22314C',
				// The light well product photos sit in. The ERP's shots are products
				// on white, so a near-white well keeps them crisp on the dark page.
				well: '#F3F5F8',
				// Deal prices and badges.
				deal: '#F5A524',
				// Inverted for the dark theme: low numbers are dark fills, high
				// numbers are light text, so `text-gray-900` still means "strongest".
				gray: {
					50: '#111C2E', 100: '#15213A', 200: '#22314C', 300: '#33445F', 400: '#6F8099',
					500: '#8293AB', 600: '#A2B1C5', 700: '#B9C5D6', 800: '#D3DCE8', 900: '#EAF0F8',
				},
				// Active-filter chip on the product listing toolbar.
				highlight: '#FF9C56',
				// Resources Downloads: the file links.
				link: ACCENT_BLUE,
				// Customer Reviews runs on its own palette in the Figma, distinct
				// from the brand blue used everywhere else on the page.
				review: {
					star: ACCENT_BLUE,
					meta: '#8896A1',
					verified: '#34CF00',
				},
				// Filled portion of each bar in the review histogram.
				star: '#FFBE63',
				// Product detail: the "FLASH SALE" badge and header rating stars.
				flash: '#F59E0B',
				surface: {
					DEFAULT: '#0E1828',
					line: '#22314C',
					// Product detail: the Quick Specs table's cell grid.
					grid: '#2A3A57',
					// Product detail: the specification table's alternate stripe,
					// laid down at 20%.
					mist: '#1A2740',
					accent: '#122640',
					// Collapse-toggle chip on the filter sidebar.
					chip: '#1C3A5E',
					// Product-card image well.
					placeholder: '#1A2740',
					// Purchase rail: payment-partner card outline, quantity control outline.
					card: '#26354F',
					// Product detail: the active tab's fill.
					tab: '#183A5E',
					// Product detail header: the light-blue trust-badge band.
					trust: '#13324F',
					control: '#3A4A66',
					muted: '#22314C',
					subtle: '#111C2E',
					// Full-bleed band holding the brand wall and the servers rail.
					band: '#0A1322',
					// Placeholder fill behind the promo tiles on the blue band.
					tile: '#1A2740',
					// Off-white. Used as a foreground, on the newsletter panel.
					paper: '#EAF0F8',
					// "Shop In Best Pricing" panel between the homepage rails.
					panel: '#0C2238',
					// Product card: "Fulfilled by Hamtos" chip, and the quotation
					// button on an out-of-stock card.
					badge: '#15335A',
					quote: '#1C4675',
					// Ring around the carousel's prev/next arrows.
					arrow: '#3A4A66',
					// Pastel washes behind the homepage category mosaic tiles.
					'tint-blue': '#102238',
					'tint-mint': '#0F2421',
					'tint-cream': '#221C16',
					'tint-lilac': '#171C33',
				},
				// Stock / delivery affirmatives, sampled from the Figma product card.
				success: {
					DEFAULT: '#2BA459',
					dark: '#00650C',
					light: '#B8E9BD',
					// Product detail purchase rail: "In Stock" and the Add To Cart fill.
					bright: '#1E9F17',
					deep: '#169A48',
				},
				ink: {
					DEFAULT: '#EAF0F8',
					// "Shop By Categories" heading.
					jet: '#F2F6FB',
					// Product detail page: the product title.
					title: '#EAF0F8',
					// Product detail: label on the active tab.
					midnight: '#DCE8F5',
					// Reviews: star-level labels and their counts.
					coal: '#C9D4E3',
					// Nav bar / category dropdown fill, per the Figma nav frame.
					navy: '#0A1A2E',
					// Filter sidebar: section headings, option labels, secondary text.
					deep: '#D5DFEC',
					body: '#B3C0D3',
					charcoal: '#B3C0D3',
					// Pagination: inactive page numbers, and the Next button fill.
					pewter: '#9FB0C6',
					graphite: '#C9D4E3',
					grey: '#8293AB',
					// Product detail: the +/- glyphs in the quantity stepper.
					pebble: '#8293AB',
					// Product detail: the FLASH SALE ribbon's label, which the Figma
					// sets dark on the amber fill rather than white.
					ribbon: '#0F172A',
					// Product detail: the "Q" marker in Questions & Answers.
					ash: '#8293AB',
					// Footer category rail links.
					stone: '#8293AB',
					// Product card: the struck-through pre-discount price.
					silver: '#7A8CA6',
					slate: '#C9D4E3',
					steel: '#8293AB',
					muted: '#9FB0C6',
					soft: '#8FA3BC',
					faint: '#7A8CA6',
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
