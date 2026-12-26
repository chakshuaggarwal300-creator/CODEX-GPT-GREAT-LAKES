export const services = [
  {
    id: 'visit',
    label: 'Visit',
    title: 'Visiting and temporary stays',
    summary: 'Short stays, family visits and questions about staying longer.',
  },
  {
    id: 'study',
    label: 'Study',
    title: 'Study and training',
    summary: 'Study abroad, training opportunities and post-study planning.',
  },
  {
    id: 'work',
    label: 'Work & hire',
    title: 'Work and employer support',
    summary: 'Working abroad, hiring across borders and moving with a partner.',
  },
  {
    id: 'settle',
    label: 'Settle permanently',
    title: 'Skilled and permanent migration',
    summary: 'Long-term relocation and skilled migration questions.',
  },
  {
    id: 'family',
    label: 'Join family',
    title: 'Family and settlement',
    summary: 'Reuniting with a partner, children, parents or grandparents.',
  },
  {
    id: 'business',
    label: 'Move a business',
    title: 'Business and investing',
    summary: 'Founder relocation and plans to expand across borders.',
  },
  {
    id: 'citizenship',
    label: 'Plan for citizenship',
    title: 'Passport and citizenship planning',
    summary: 'Citizenship research, passport applications and travel documents.',
  },
] as const;

export type ServiceId = typeof services[number]['id'];
