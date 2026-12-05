/**
 * Skills: instead of self-rated percentage bars, each skill is mapped to the roles
 * and projects in the Canva portfolio where it was actually used.
 */
export const contexts = [
  { id: 'bdr', short: 'BDR & Web', long: 'Business Development Representative & Web Designer · 2026' },
  { id: 'ops', short: 'Ops Expert', long: 'Operations Customer Expert I · 2025' },
  { id: 'chat', short: 'Chat & Merch', long: 'Chat Support & Merch Design · 2025' },
  { id: 'intern', short: 'Internship', long: 'UI/UX Designer & Project Lead internship · 2025' },
  { id: 'study', short: 'BSIT', long: 'BS Information Technology projects · 2021–2025' },
] as const

export type ContextId = (typeof contexts)[number]['id']

export type SkillGroup = {
  title: string
  skills: { name: string; used: ContextId[] }[]
}

/** The five headline skills listed on the "Skills & Expertise" slide. */
export const coreSkills = [
  'Computer Literacy',
  'Project Management',
  'Design & Prototyping',
  'Communication & Collaboration',
  'Critical Thinking',
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Design',
    skills: [
      { name: 'Website design', used: ['bdr'] },
      { name: 'Wireframing & prototyping', used: ['intern', 'study'] },
      { name: 'Mobile & desktop UI', used: ['intern', 'study'] },
      { name: 'Merchandise design', used: ['chat'] },
      { name: 'Brand-aligned visuals', used: ['bdr', 'chat'] },
      { name: 'Editorial & presentation design', used: ['study'] },
    ],
  },
  {
    title: 'Technical',
    skills: [
      { name: 'Website development', used: ['bdr'] },
      { name: 'UI/UX testing', used: ['intern'] },
      { name: 'Accessibility & responsiveness', used: ['intern'] },
      { name: 'Front-end support', used: ['intern'] },
      { name: 'Quality assurance & release', used: ['intern'] },
      { name: 'Data entry', used: ['intern'] },
    ],
  },
  {
    title: 'Business & Communication',
    skills: [
      { name: 'Lead generation', used: ['bdr'] },
      { name: 'Market research', used: ['bdr'] },
      { name: 'B2B outreach', used: ['bdr'] },
      { name: 'Client relationship management', used: ['bdr', 'chat'] },
      { name: 'Team leadership & task tracking', used: ['intern'] },
      { name: 'Team collaboration', used: ['intern', 'study'] },
    ],
  },
  {
    title: 'Customer Support',
    skills: [
      { name: 'Handling inquiries', used: ['ops', 'chat'] },
      { name: 'Resolving concerns', used: ['chat'] },
      { name: 'Reservations & bookings', used: ['ops'] },
      { name: 'Changes & payment processing', used: ['ops'] },
      { name: 'Sales & service targets', used: ['ops'] },
    ],
  },
]

/** From the "Tools used" slide. */
export const toolGroups = [
  { title: 'Design', tools: ['Figma', 'Adobe Photoshop', 'Canva', 'Kittl'] },
  { title: 'Video', tools: ['CapCut'] },
  { title: 'Development', tools: ['React', 'Next.js'] },
  { title: 'Productivity', tools: ['Google Workspace', 'Microsoft Office'] },
  { title: 'AI assistants', tools: ['ChatGPT', 'Claude'] },
]
