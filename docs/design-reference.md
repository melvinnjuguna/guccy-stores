# Design reference

Visual rules for Faith Store's UI. The patterns are adapted from Gucci's website; nothing of Gucci's own is used.

## Provenance

- **Source:** Gucci's US website as known from Claude's training data, up to mid-2026. On 2026-12-03 gucci.com blocked automated access, so **none of this was checked against the live site**. Items marked _(unsure)_ are the weakest recollections.
- **Status: adopted.** On 2026-12-03 these rules became the project's design baseline without further verification. Follow the rules as written; the "Reference" lines are background only. Change a rule deliberately, not because the live site differs.

## Not taken from the reference

The name, wordmark, monogram and patterns; the web stripe and the signature deep red; proprietary typefaces; photography, video and icons; any copy, product names or navigation labels.

## Principles

1. Products and photography carry the colour; the interface is ink on paper.
2. Small, quiet type. Large type is for editorial moments only.
3. Hairlines, not boxes: no shadows, no rounded corners, no cards.
4. Generous space between modules, tight space inside them.
5. One primary action per view.

## Typography

**Reference:** one proprietary grotesk for all UI text; serif only in the logo. Small sizes overall (about 12–14px). Navigation, buttons and eyebrows are uppercase with open tracking. Product names and prices are sentence case at body size and the same weight. Editorial titles are short (2–4 words) and often white over images. Very few weights.

**Rules**

- One family: Hanken Grotesk (OFL), loaded with `next/font` in `src/app/layout.tsx` and exposed as `font-sans`.
- Use type roles, not raw sizes:

  | Role           | Size                | Use                                                |
  | -------------- | ------------------- | -------------------------------------------------- |
  | `text-label`   | 12px, +0.08em, 500  | Nav, buttons, eyebrows. Always with `uppercase`.   |
  | `text-caption` | 12px                | Colour names, helper and legal text                |
  | `text-body`    | 14px                | Default (set on `body`); product name and price    |
  | `text-body-lg` | 16px                | Long-form copy, product descriptions               |
  | `text-title`   | 20px                | Section titles, product name on the detail page    |
  | `text-headline`| 28→44px, fluid      | Editorial module titles                            |
  | `text-display` | 40→80px, fluid      | Hero only, at most one per page                    |

- Weights 400 and 500 only. No italics in UI.
- Product name and price share size and weight. Hierarchy comes from order and position, not bold.
- Uppercase only with `text-label`, never for sentences or product names.
- Secondary text uses `text-muted`, not a lighter weight.

## Colour

**Reference:** white page, black text, greys for secondary text and dividers, a very light neutral behind product shots. One signature brand colour (a deep red) used sparingly for campaign and gifting moments.

**Rules**

| Token          | Value     | Use                                                       |
| -------------- | --------- | --------------------------------------------------------- |
| `ink`          | `#111111` | Text, primary buttons, selected states                    |
| `paper`        | `#ffffff` | Page background, text on images                           |
| `mist`         | `#f4f3f1` | Product image backdrop, image placeholders, quiet panels  |
| `line`         | `#e2e0dc` | Every border and divider (the default border colour)      |
| `muted`        | `#6e6b66` | Secondary text (5.3:1 on paper, 4.8:1 on mist)            |
| `accent`       | `#7a5c3e` | Bronze. At most one editorial element per page            |
| `danger`       | `#a4262c` | Form errors only                                          |

- We keep the "one sparing accent" idea but use our own colour. Never use the accent for buttons, prices or large fills.
- No sale red: show discounts as text.
- Light theme only.

## Spacing

**Reference:** large vertical gaps between homepage modules; tight grouping inside a product card; narrow side margins on mobile that widen on desktop; some modules run full-bleed.

**Rules**

- Inside components use Tailwind's 4px scale, mostly `gap-1` to `gap-6`.
- Page side padding: `.page-container` or `px-gutter` (fluid 16px → 40px).
- Between modules: `py-section` / `gap-section` (fluid 48px → 96px).
- Product card: image, `mt-3`, name, then price directly under it (`gap-0.5` at most).

## Layout

**Reference:** the homepage is a vertical stack of full-width editorial modules. A full-viewport hero comes first, then split two-up image tiles alternate with product carousels; each module has a short title and one call to action. The header sits over the hero and turns solid on scroll. Images often run edge to edge.

**Rules**

- Pages are stacks of modules separated by `section` spacing. Each module carries one message and at most one CTA.
- Full-bleed media ignores `.page-container`. Text and grids sit inside it (max 1600px).
- Hero: full viewport height (`min-h-svh`), image `object-cover`, paper-coloured text at bottom-left or centre. Add a scrim only when contrast needs it.
- Split modules: one column below `md`, two equal columns from `md`, no gap.
- Header: `h-header` (56px, 64px from `md`), sticky. It is transparent over a hero and turns paper with a bottom hairline once scrolled. Use `top-header` / `scroll-mt-header` for sticky offsets.

## Navigation

**Reference:** a menu trigger at top-left opens a full-height drawer of about ten uppercase top-level categories. Choosing one slides in its sub-list (drill-down) rather than opening a hover mega-menu _(unsure on desktop)_. The logo is centred; search, account, wishlist and bag icons sit on the right, the bag with a count. Search opens a full-screen overlay. The footer has service and company link columns, a newsletter sign-up and a country selector.

**Rules**

- **Header:** three zones: menu trigger (left), wordmark (centre), utilities (right: search, account, bag with count). The structure is the same at every width; on desktop the left zone may add one or two text links.
- **Menu:** a left drawer, full height, full width on mobile and at most 480px on desktop. Top-level items use `text-label uppercase`; sub-levels slide in with a back control. No hover-triggered menus.
- **Search:** a full-screen overlay with the input at the top; Esc closes it.
- **Icons:** 20px line icons, 1.5px stroke, no fills, hit area at least 44px.
- **Footer:** paper background with a hairline top border. Link columns use `text-caption` and collapse to accordions on mobile.

## Product presentation

**Reference, listing page:** product shots on a uniform light backdrop with no card borders or shadows. Two columns on mobile, 3–4 on desktop, with an occasional editorial image spanning two columns. A sticky filter/sort bar shows the item count. Each card has a wishlist heart on the image and name and price below; no ratings and no add-to-bag. Hover shows a second view.

**Reference, product page:** on desktop, large stacked images scroll on the left (about 60%) beside a sticky info panel on the right. The panel holds name, price, colour swatches, size selector and a full-width add-to-bag button. Below that come service links (store availability, appointments, contact) and accordions (details, materials and care, shipping and returns), then recommendations. On mobile, a swipeable full-width gallery with a position indicator sits above the info, and add-to-bag stays fixed at the bottom.

**Rules**

- **Listing:** use `.product-grid` (2 / 3 / 4 columns, 4px column gap, 40–56px row gap). Editorial tiles may span two columns.
- **Card:** an image (`aspect-product`, `bg-mist`) plus name and price, with an optional colour count in `text-caption text-muted`.
- **Card restraint:** no borders, shadows or quick-add. One small `text-label` tag at most.
- **Wishlist toggle:** top-right of the image, icon only.
- **Hover (pointer devices only):** crossfade to the second image over 300ms with `ease-standard`.
- **Filter/sort bar:** sticky under the header, with a hairline bottom border and the item count in `text-caption`.
- **Product page from `lg`:** a 7/5 column split. Images stack in the left column; the right column is sticky at `top-header`. Order: name (`text-title`), price, colour, size, primary button, secondary actions, accordions.
- **Product page below `lg`:** the gallery is a horizontal scroll-snap strip, and a sticky bottom bar holds the primary button.

## Imagery

**Reference:** two kinds of image. Campaign photography and video are full-bleed and cinematic, with crops chosen per screen size. Product packshots sit on a clean neutral backdrop with consistent light, scale and centring. No illustration, gradients, drop shadows or stickers.

**Rules**

- Packshots are 4:5 with the product centred, on a backdrop matching `mist` so images and placeholders blend.
- Editorial images are full-bleed with `object-cover`. Provide separate portrait (mobile) and landscape (desktop) crops through `<picture>` art direction.
- Text goes over images only in editorial modules, in paper colour.
- Always use `next/image` with `sizes`. Placeholders are `bg-mist`, never spinners.

## Buttons and links

**Reference:** the primary button is solid black with a small, tracked, uppercase white label and square corners, full width on the product page _(corners: unsure)_. Secondary buttons are outlined. Calls to action on images are white outline buttons or underlined text links. Icon buttons are bare glyphs.

**Rules** (classes in `src/app/globals.css`)

- `.btn` plus one variant:
  - `.btn-primary`: ink fill.
  - `.btn-secondary`: ink outline that inverts on hover.
  - `.btn-inverse`: paper outline, for use over images.
- 48px minimum height, 24px side padding, `text-label` uppercase, square corners. Use `w-full` on the product page and in forms.
- One `.btn-primary` per view. Disabled buttons sit at 40% opacity.
- Use `.link` for inline links: a 1px underline that clears on hover. Navigation links have no underline.

## Borders and surfaces

**Reference:** 1px light grey hairlines for dividers (accordions, filter bar, footer). No shadows. No rounded corners except circular colour swatches.

**Rules**

- Borders default to `line` (set in the base layer), so plain `border` or `border-b` draws a hairline.
- Borders are 1px only. Use `border-ink` only for selected states, such as the chosen size.
- No `shadow-*`. No `rounded-*` except `rounded-full` for colour swatches and the bag count.
- Surfaces are paper by default and `mist` for quiet panels. No cards.
- Focus ring: a 2px ink outline with a 2px offset, set in the base layer.

## Responsive behaviour

**Reference:** mobile-first. The drawer menu is used at all widths. The listing grows from 2 to 3–4 columns, and the product page goes from stacked to split with a sticky panel. Hero crops swap between portrait and landscape. Type grows only modestly, and the header is shorter on mobile.

**Rules** (Tailwind's default breakpoints: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536)

|                  | below `md`                 | `md`    | `lg`                   | `xl` and up |
| ---------------- | -------------------------- | ------- | ---------------------- | ----------- |
| Header height    | 56px                       | 64px    | 64px                   | 64px        |
| Page gutter      | 16px, fluid                | fluid   | fluid                  | up to 40px  |
| Listing columns  | 2                          | 3       | 3                      | 4           |
| Product page     | stacked, sticky bottom CTA | stacked | 7/5 split, sticky info | same        |
| Split modules    | 1 column                   | 2       | 2                      | 2           |

- Headline and display sizes are fluid (`clamp`), so don't add breakpoint overrides for them.
- Hover styles apply only on devices that can hover. Tailwind's `hover:` and the component classes already do this.
- Touch targets are at least 44px.

## Motion

Short transitions (200–300ms) with `ease-standard`, animating opacity and transform only: the drawer slides and images crossfade. Reduced-motion preferences are honoured in the base layer.
