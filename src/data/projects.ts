import type { ImageName } from '../components/Picture'

/**
 * Projects: every image comes from the "Sample Works" slides of the Canva portfolio.
 *
 * Descriptions only state what the work itself shows (the screens, the products, the
 * text visible in the designs) or what the portfolio's experience section says.
 * Where the portfolio does not state a role or tool, the field is left out rather than guessed.
 * VERIFY: the website projects carry role "Website design" because the portfolio presents
 * them as John's sample works and his 2026 role covers website design & development;
 * adjust if any were design-only or development-only.
 */
export type Category = 'web' | 'uiux' | 'merch' | 'editorial'

export const categoryLabels: Record<Category, string> = {
  web: 'Web Design',
  uiux: 'UI/UX Design',
  merch: 'Merchandise',
  editorial: 'Graphic & Editorial',
}

export type ProjectImage = {
  name: ImageName
  alt: string
  /**
   * Show the whole image (object-contain) on a coloured backdrop instead of cropping it.
   * Used for transparent cut-outs and for screenshots whose resolution is too low to fill a large frame.
   */
  backdrop?: 'sage' | 'dark' | 'light'
}

export type Project = {
  slug: string
  title: string
  category: Category
  kicker: string
  summary: string
  details: string[]
  role?: string
  tools?: string[]
  context?: string
  link?: { href: string; label: string }
  cover: ProjectImage
  gallery: ProjectImage[]
}

export const projects: Project[] = [
  {
    slug: 'michelle-barratt-psychology',
    title: 'Michelle Barratt Psychology',
    category: 'web',
    kicker: 'Psychology practice · Brisbane',
    summary:
      'Website for a Brisbane psychology practice offering in-person appointments in Toowong and Manly West, and online therapy Australia-wide.',
    details: [
      'A calm, deep-teal hero over sunflower photography sets a warm, reassuring tone for people looking for support.',
      'Locations, phone number and opening hours sit in a slim utility bar, while “Book online” stays prominent in both the navigation and the hero.',
      'A serif headline with an italic accent pairs with clean sans-serif body copy for a professional but human voice.',
    ],
    role: 'Website design',
    cover: { name: 'web-michelle-barratt', alt: 'Michelle Barratt Psychology website hero: “Brisbane Psychologists & Online Therapy Australia-wide”' },
    gallery: [{ name: 'web-michelle-barratt', alt: 'Michelle Barratt Psychology website homepage' }],
  },
  {
    slug: 'redeemed-christian-psychology',
    title: 'Redeemed Christian Psychology',
    category: 'web',
    kicker: 'Clinical psychology · Brisbane',
    summary:
      'Website for a Brisbane Christian clinical psychology service, “Chosen for a purpose”, combining evidence-based approaches with a Christian viewpoint.',
    details: [
      'Navy and gold palette with an elegant serif headline gives the brand a composed, trustworthy feel.',
      'Navigation covers vision & purpose, therapy services, Christian topics, about, shop and contact & FAQs.',
      'Two clear calls to action, “Make an appointment” and “Explore services”, lead the hero.',
    ],
    role: 'Website design',
    cover: { name: 'web-redeemed', alt: 'Redeemed Christian Psychology website hero: “Chosen for a purpose”' },
    gallery: [{ name: 'web-redeemed', alt: 'Redeemed Christian Psychology website homepage' }],
  },
  {
    slug: 'jcj-tax-accounting',
    title: 'JCJ Tax & Accounting Services',
    category: 'web',
    kicker: 'Tax & accounting · Cagayan de Oro',
    summary:
      'Website for a BIR, CDA and BOA-accredited tax and accounting practice helping Filipino businesses and professionals stay organised, compliant and ready for growth.',
    details: [
      'A burgundy city-skyline hero with a gold italic accent on “business compliance” positions the firm as a premium, trusted partner.',
      'Accreditations are surfaced three times: in the top bar, a hero badge and a checklist under the buttons.',
      '“Get a Consultation” is the primary action throughout, supported by a free-initial-consultation note.',
    ],
    role: 'Website design',
    cover: { name: 'web-jcj-tax', alt: 'JCJ Tax and Accounting Services website hero: “Your trusted partner in tax, accounting & business compliance”' },
    gallery: [{ name: 'web-jcj-tax', alt: 'JCJ Tax and Accounting Services website homepage' }],
  },
  {
    slug: 'golden-nest-realty',
    title: 'Golden Nest Realty',
    category: 'web',
    kicker: 'Real estate · Cagayan de Oro',
    summary:
      'Website for a real-estate service offering homes, lots and investment properties across Cagayan de Oro, Bukidnon and Misamis Oriental.',
    details: [
      'An aerial photograph of Cagayan de Oro anchors the headline “Find your place in the City of Golden Friendship”.',
      'Dark charcoal and muted gold carry the brand’s “golden” name without becoming loud.',
      '“Explore properties” and “Talk to an advisor” split the audience into browsers and ready buyers.',
    ],
    role: 'Website design',
    cover: { name: 'web-golden-nest', alt: 'Golden Nest Realty website hero over an aerial view of Cagayan de Oro' },
    gallery: [{ name: 'web-golden-nest', alt: 'Golden Nest Realty website homepage' }],
  },
  {
    slug: 'cj-car-rentals',
    title: 'CJ Car Rentals',
    category: 'web',
    kicker: 'Car rental · Iligan City',
    summary:
      'Website for a car-rental business in Iligan City offering sedans, SUVs, 7-seater MPVs, pickups and 15-seater vans, self-drive or with a driver.',
    details: [
      'A bold “Your Journey Starts Here.” headline in navy and yellow matches the brand mark.',
      'An inquiry bar sits directly in the hero (vehicle, rental type, pick-up and return dates), so visitors can start a booking immediately.',
      'Key service points (self-drive or with driver, airport pick-up, opening hours) are listed as quick-scan icons.',
    ],
    role: 'Website design',
    cover: { name: 'web-cj-car-rentals', alt: 'CJ Car Rentals website hero: “Your Journey Starts Here.” with an inquiry form' },
    gallery: [{ name: 'web-cj-car-rentals', alt: 'CJ Car Rentals website homepage' }],
  },
  {
    slug: 'kioscorp-inventory-system',
    title: 'KiosCorp Inventory Management System',
    category: 'uiux',
    kicker: 'Desktop system · Internship project',
    summary:
      'Inventory and sales management system for an auto-supply and bolt business, designed and delivered during my UI/UX internship, where I also led the project team.',
    details: [
      'Mapped the system into four areas (Dashboard, Inventory, Sales and History) and prototyped every screen and flow.',
      'The dashboard brings monthly sales, recent orders, today’s overview, stock levels, low-stock and high-demand items into one view.',
      'Led developers and QA through build and deployment, and managed UI/UX testing, accessibility, responsiveness and quality assurance for release.',
    ],
    role: 'UI/UX Designer & Project Lead (internship, 2025)',
    tools: ['Figma', 'Canva'],
    cover: { name: 'kioscorp-dashboard', alt: 'KiosCorp inventory management dashboard with monthly sales chart and stock overview' },
    gallery: [
      { name: 'kioscorp-dashboard', alt: 'KiosCorp dashboard screen' },
      { name: 'kioscorp-screens', alt: 'KiosCorp screens grouped into Dashboard, Inventory, Sales and History' },
      { name: 'kioscorp-prototype', alt: 'KiosCorp Figma prototype with interaction flows' },
      { name: 'kioscorp-welcome', alt: 'KiosCorp welcome and login screens', backdrop: 'dark' },
    ],
  },
  {
    slug: 'ecotechrecycle',
    title: 'EcoTechRecycle',
    category: 'uiux',
    kicker: 'E-waste platform · Web app concept',
    summary:
      'Web platform concept that connects people with certified e-waste recycling centres, lists electronic repair shops and promotes repair, reuse and recycling.',
    details: [
      'Full page set: register, profile, homepage with a recycling-centre map, solution, product view, pick-up scheduling, the EcoShop store and meet-the-team.',
      'A step-by-step “eWaste Process” illustration explains what happens after a pick-up is scheduled.',
      'Fresh greens and hand-drawn environmental illustrations give the cause an optimistic tone; screens are linked into a clickable prototype.',
    ],
    role: 'UI design (team project)',
    tools: ['Figma'],
    cover: { name: 'ecotech-screens', alt: 'EcoTechRecycle page designs: register, profile, product view, pick-up, homepage, solution, shop and team' },
    gallery: [
      { name: 'ecotech-screens', alt: 'EcoTechRecycle full page set' },
      { name: 'ecotech-prototype', alt: 'EcoTechRecycle Figma prototype connections' },
      { name: 'ecotech-pages', alt: 'EcoTechRecycle about, home and solution pages', backdrop: 'dark' },
      { name: 'ecotech-process', alt: 'EcoTechRecycle “The eWaste Process” step illustration', backdrop: 'dark' },
      { name: 'ecotech-ecoshop', alt: 'EcoShop page header: “Your one stop shop for electronic materials”', backdrop: 'dark' },
    ],
  },
  {
    slug: 'cookingina',
    title: 'Cookingina',
    category: 'uiux',
    kicker: 'Recipe app · Mobile UI',
    summary:
      'Mobile recipe app for Filipino home cooking. Browse by breakfast, lunch and dinner, save favourites and follow recipes with ingredients, cooking time, calories and servings.',
    details: [
      'Covers onboarding, login, registration and password recovery, category browsing, favourites and recipe detail screens.',
      'Deep green with warm yellow accents and food photography front and centre.',
      'Designed in Figma as a group project, with screens wired into a full prototype.',
    ],
    role: 'UI design (group project)',
    tools: ['Figma'],
    cover: { name: 'cookingina-board', alt: 'Cookingina Figma board showing every screen of the recipe app', backdrop: 'dark' },
    gallery: [
      { name: 'cookingina-screens-a', alt: 'Cookingina recipe detail screens', backdrop: 'dark' },
      { name: 'cookingina-screens-b', alt: 'Cookingina register, forgot-password and home screens', backdrop: 'dark' },
      { name: 'cookingina-menus', alt: 'Cookingina lunch, dinner and breakfast lists', backdrop: 'dark' },
      { name: 'cookingina-board', alt: 'Cookingina Figma board with all screens', backdrop: 'dark' },
      { name: 'cookingina-prototype', alt: 'Cookingina Figma prototype connections', backdrop: 'dark' },
    ],
  },
  {
    slug: 'aguasol-merchandise',
    title: 'Aguasol Merchandise',
    category: 'merch',
    kicker: 'Branded merchandise collection',
    summary:
      'A full merchandise range for the Aguasol brand, built around its sun, wave and agave motifs and a hand-drawn wordmark.',
    details: [
      'Premium pieces such as golf balls, compacts, bolo ties, wine stoppers and bottle charms use fine gold and black linework.',
      'Playful pieces such as acrylic keychains, bottle openers, drink stirrers and stickers switch to bold black-and-white illustration.',
      'Bandanas and tees extend the system to apparel with pattern and embroidery-scale marks.',
    ],
    role: 'Merchandise design',
    cover: { name: 'aguasol-golf-balls', alt: 'Aguasol golf balls with gold and black sun and wave line designs', backdrop: 'sage' },
    gallery: [
      { name: 'aguasol-golf-balls', alt: 'Aguasol golf balls', backdrop: 'sage' },
      { name: 'aguasol-compacts', alt: 'Aguasol compacts: Sun, Water, Agave, Balance', backdrop: 'sage' },
      { name: 'aguasol-bandanas', alt: 'Aguasol bandanas', backdrop: 'sage' },
      { name: 'aguasol-wine-stoppers', alt: 'Aguasol wine stoppers', backdrop: 'sage' },
      { name: 'aguasol-bolo-ties', alt: 'Aguasol bolo ties', backdrop: 'sage' },
      { name: 'aguasol-charms', alt: 'Aguasol bottle charms', backdrop: 'sage' },
      { name: 'aguasol-keychains', alt: 'Aguasol acrylic keychains', backdrop: 'sage' },
      { name: 'aguasol-bottle-openers', alt: 'Aguasol bottle-opener keychains', backdrop: 'sage' },
      { name: 'aguasol-stirrers', alt: 'Aguasol drink stirrers', backdrop: 'sage' },
      { name: 'aguasol-stickers', alt: 'Aguasol bottle stickers', backdrop: 'sage' },
      { name: 'aguasol-tees', alt: 'Aguasol black tees, front and back', backdrop: 'sage' },
      { name: 'aguasol-tee-embroidered', alt: 'Aguasol tee with small embroidered bottle', backdrop: 'sage' },
      { name: 'aguasol-wordmark', alt: 'Aguasol hand-drawn wordmark', backdrop: 'sage' },
      { name: 'aguasol-sun-mark', alt: 'Aguasol sun mark', backdrop: 'sage' },
    ],
  },
  {
    slug: 'apparel-headwear',
    title: 'Apparel & Headwear',
    category: 'merch',
    kicker: 'Print designs for tees and caps',
    summary:
      'A set of t-shirt and cap designs mixing typographic statements with hand-drawn illustration, from “Progress Beat Perfection” to “Growth comes from action”.',
    details: [
      'Typographic pieces play with script-and-sans pairings and stacked, sticker-like lettering.',
      'Illustrated pieces use hearts, tic-tac-toe grids and doodled marks for a softer, giftable line.',
      'Each design is shown on garment mockups in white, cream, forest green and black.',
    ],
    role: 'Merchandise design',
    cover: { name: 'apparel-tee-progress', alt: 'Forest green tee printed with “Progress Beat Perfection”', backdrop: 'sage' },
    gallery: [
      { name: 'apparel-tee-progress', alt: '“Progress Beat Perfection” tee', backdrop: 'sage' },
      { name: 'apparel-tee-growth', alt: '“Growth comes from action” tee', backdrop: 'sage' },
      { name: 'apparel-cap-black', alt: 'Black cap with gold doodle embroidery', backdrop: 'sage' },
      { name: 'apparel-cap-hearts', alt: 'White cap with red hand-drawn hearts', backdrop: 'sage' },
      { name: 'apparel-tee-tictactoe', alt: 'Tic-tac-toe hearts tee', backdrop: 'sage' },
      { name: 'apparel-tee-ripe', alt: '“Our love is ripe and ready” tee', backdrop: 'sage' },
      { name: 'apparel-tee-heart', alt: 'Arrow-through-heart tee', backdrop: 'sage' },
      { name: 'apparel-tee-xo', alt: 'XO hearts tee', backdrop: 'sage' },
      { name: 'apparel-tee-green', alt: 'Green tee with arrow and stacked mark', backdrop: 'sage' },
      { name: 'apparel-tee-cream', alt: 'Cream tee with small stacked mark', backdrop: 'sage' },
    ],
  },
  {
    slug: 'indigenous-people-of-luzon',
    title: 'Indigenous People of Luzon',
    category: 'editorial',
    kicker: 'Editorial layout · Academic group project',
    summary:
      'Magazine cover and feature spread on the Indigenous peoples of Luzon: Ifugao, Bontoc, Kankanaey, Ibaloi, Kalinga, Tinguian, Isneg, Gaddang, Ivatan and Negrito.',
    details: [
      'Terracotta red and black geometric bands echo traditional woven textiles.',
      'A condensed, all-caps masthead gives the cover a strong editorial voice above a six-photo grid.',
      'The inside spread balances long-form text columns with portrait photography.',
    ],
    context: 'Group 2 · BSIT-3R6',
    cover: { name: 'luzon-cover', alt: 'Magazine cover: “Indigenous People of Luzon”', backdrop: 'light' },
    gallery: [
      { name: 'luzon-cover', alt: 'Indigenous People of Luzon magazine cover', backdrop: 'light' },
      { name: 'luzon-spread', alt: 'Indigenous People of Luzon feature spread', backdrop: 'light' },
    ],
  },
  {
    slug: 'brat-album-presentation',
    title: 'The Brat Album',
    category: 'editorial',
    kicker: 'Presentation design',
    summary:
      'Presentation deck about the album Brat, styled in the record’s signature acid green with loose hand-drawn scribbles.',
    details: [
      'Cover and “Inside the Album” track-list slides keep to bold black type on flat green, true to the album’s minimal look.',
      'Freehand line work adds movement without competing with the type.',
    ],
    role: 'Presentation design',
    cover: { name: 'brat-cover', alt: '“The Brat Album” presentation cover slide in acid green', backdrop: 'dark' },
    gallery: [
      { name: 'brat-cover', alt: 'The Brat Album cover slide' },
      { name: 'brat-tracklist', alt: '“Inside The Album” track-list slide' },
    ],
  },
]
