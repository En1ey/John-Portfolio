import type { ImageName } from '../components/Picture'

/** Services, grounded in the experience and sample works of the Canva portfolio. */
export type Service = {
  title: string
  description: string
  points: string[]
  preview?: ImageName
  previewOnSage?: boolean
  /** Project slugs that evidence this service. */
  proof: string[]
}

export const services: Service[] = [
  {
    title: 'Website Design & Development',
    description:
      'Professional, user-friendly websites that strengthen a brand’s identity and online presence, from visual direction and layout to the finished, responsive site.',
    points: ['Responsive layouts', 'Brand-led visual direction', 'Conversion-focused calls to action'],
    preview: 'web-golden-nest',
    proof: ['golden-nest-realty', 'jcj-tax-accounting', 'cj-car-rentals'],
  },
  {
    title: 'UI/UX Design',
    description:
      'Wireframes, desktop and mobile prototypes, and UI testing with attention to accessibility, responsiveness and real user flows.',
    points: ['Wireframes & prototypes', 'Usability & accessibility testing', 'Design-to-dev handoff'],
    preview: 'kioscorp-dashboard',
    proof: ['kioscorp-inventory-system', 'ecotechrecycle', 'cookingina'],
  },
  {
    title: 'Graphic Design',
    description:
      'Editorial layouts, presentations and brand graphics that communicate clearly and look considered.',
    points: ['Editorial & magazine layout', 'Presentation design', 'Brand marks & graphics'],
    preview: 'luzon-cover',
    proof: ['indigenous-people-of-luzon', 'brat-album-presentation'],
  },
  {
    title: 'Merchandising Design',
    description:
      'Attractive, brand-aligned merchandise for promotional and business use, including apparel, headwear, accessories and gift items.',
    points: ['Apparel & headwear prints', 'Product collections', 'Mockup presentation'],
    preview: 'aguasol-golf-balls',
    previewOnSage: true,
    proof: ['aguasol-merchandise', 'apparel-headwear'],
  },
  {
    title: 'Business Development',
    description:
      'Growing a business through lead generation, market research, B2B outreach and long-term client relationship management.',
    points: ['Lead generation', 'Market research', 'B2B outreach', 'Client relationship management'],
    proof: [],
  },
  {
    title: 'Customer & Chat Support',
    description:
      'Handling inquiries, reservations and sales through support channels, processing bookings, changes and payments accurately and keeping every conversation clear and positive.',
    points: ['Inquiry & issue resolution', 'Reservations, bookings & payments', 'Sales & service targets'],
    proof: [],
  },
]
