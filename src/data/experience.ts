/**
 * Source: "Work Experience" slide of the Canva portfolio. Descriptions are kept close
 * to the original wording. Employer names are not listed in the portfolio, so none are shown.
 * Order: newest first (the portfolio lists them oldest → newest).
 */
export type Experience = {
  year: string
  role: string
  summary: string
  focus: string[]
}

export const experience: Experience[] = [
  {
    year: '2026',
    role: 'Business Development Representative & Web Designer',
    summary:
      'Responsible for business growth through lead generation, market research, B2B outreach and client relationship management, while designing and developing professional, user-friendly websites that strengthen brand identity and online presence.',
    focus: ['Lead generation', 'Market research', 'B2B outreach', 'Client relationships', 'Website design & development'],
  },
  {
    year: '2025',
    role: 'Operations Customer Expert I',
    summary:
      'Handled US reservations and sales inquiries through customer support channels. Processed bookings, changes and payments with accuracy, and maintained clear communication while meeting sales and service targets.',
    focus: ['US reservations', 'Sales inquiries', 'Bookings & payments', 'Service targets'],
  },
  {
    year: '2025',
    role: 'Chat Support & Merch Design',
    summary:
      'Provided customer support by handling inquiries, resolving concerns and maintaining positive customer relationships, while creating attractive, brand-aligned merchandise designs for promotional and business purposes.',
    focus: ['Chat support', 'Issue resolution', 'Merchandise design', 'Brand alignment'],
  },
  {
    year: '2025',
    role: 'Internship: UI/UX Designer & Project Lead',
    summary:
      'Led developers and QA in building and deploying the KiosCorp system. Handled front-end support, data entry, wireframes and desktop prototypes using Figma and Canva, and managed UI/UX testing, accessibility, responsiveness, task tracking and quality assurance for release.',
    focus: ['Team lead', 'Wireframes & prototypes', 'UI/UX testing', 'Accessibility', 'QA & release'],
  },
]
