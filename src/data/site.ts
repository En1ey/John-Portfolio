/**
 * Personal and contact details.
 * Source: Canva portfolio "Creative Portfolio | John Henley" (contact + intro slides),
 * LinkedIn URL from the existing site johnhenley.vercel.app.
 */
export const profile = {
  name: 'John Henley Llamos',
  fullName: 'John Henley S. Llamos',
  firstName: 'John Henley',
  lastName: 'Llamos',
  title: 'Business Development Representative & Web Designer',
  /** Intro from the Canva portfolio, lightly copy-edited. */
  intro:
    'I’m passionate about designing websites, products and digital content. I turn ideas into digital experiences through innovative, eye-catching work, blending technical skill with artistic insight to deliver high-quality results on every project.',
}

export const contact = {
  email: 'llamosjohnhenleyseno@gmail.com',
  phoneDisplay: '+63 965 876 1741',
  phoneHref: 'tel:+639658761741',
}

export type Social = {
  id: 'linkedin' | 'instagram' | 'facebook' | 'discord'
  label: string
  handle: string
  /** null = no public URL was provided; shown as text only (never guessed). */
  href: string | null
}

export const socials: Social[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'John Henley Llamos',
    href: 'https://www.linkedin.com/in/john-henley-llamos-93667a336/',
  },
  { id: 'instagram', label: 'Instagram', handle: '@__henley', href: 'https://www.instagram.com/__henley/' },
  // The Canva portfolio lists the Facebook name but no profile URL. Add it here when available.
  { id: 'facebook', label: 'Facebook', handle: 'John Henley Llamos', href: null },
  { id: 'discord', label: 'Discord', handle: '_enley_', href: null },
]

export const education = [
  {
    period: '2021–2025',
    title: 'Bachelor of Science in Information Technology',
    school: 'University of Science and Technology of Southern Philippines',
  },
  {
    period: '2019–2021',
    title: 'General Academic Strand, Information Technology',
    school: 'PHINMA Cagayan de Oro College, Puerto Campus',
  },
]

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const
