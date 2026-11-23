export interface InternProfile {
  id: string
  order: number
  name: string
  role: string
  branch: string
  year: string
  university: string
  logo: string
  logoAlt: string
  description: string
}

export const interns: InternProfile[] = [
  {
    id: 'shabbir-khan',
    order: 1,
    name: 'Shabbir Khan',
    role: 'AI Model Developer',
    branch: 'Artificial Intelligence and Data Science',
    year: '3rd Year',
    university: 'MBM University',
    logo: '/img/MBM-256.png',
    logoAlt: 'MBM University logo',
    description:
      'Third-year Artificial Intelligence and Data Science student at MBM University, interning with AVIKRAT as an AI Model Developer.',
  },
  {
    id: 'hemender-chaudhary',
    order: 2,
    name: 'Hemender Chaudhary',
    role: 'AI Model Developer',
    branch: 'Computer Science Engineering',
    year: '4th Year',
    university: 'JIET University',
    logo: '/img/JIET-256.png',
    logoAlt: 'JIET University logo',
    description:
      'Fourth-year Computer Science Engineering student at JIET University, interning with AVIKRAT as an AI Model Developer.',
  },
]
