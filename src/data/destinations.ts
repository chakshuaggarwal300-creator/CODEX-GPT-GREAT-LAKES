export const destinations = [
  { id: 'canada', name: 'Canada', note: undefined, summary: 'Visitor documents, study and work permits, Express Entry and family sponsorship.' },
  { id: 'united-states', name: 'United States', note: undefined, summary: 'Business and tourism visits, academic and vocational study, employer petitions and family immigration.' },
  { id: 'united-kingdom', name: 'United Kingdom', note: undefined, summary: 'Standard Visitor activities, sponsored study and work, family routes and Innovator Founder endorsement.' },
  { id: 'united-arab-emirates', name: 'United Arab Emirates', note: 'Including Dubai', summary: 'Visit and residence options, employment sponsorship and family residence, including Dubai.' },
  { id: 'germany', name: 'Germany', note: undefined, summary: 'Study and training, qualified employment, the EU Blue Card and self-employment.' },
  { id: 'australia', name: 'Australia', note: undefined, summary: 'Visitor and student visas, employer-supported work and SkillSelect expressions of interest.' },
  { id: 'new-zealand', name: 'New Zealand', note: undefined, summary: 'Visitor and student options, accredited employers, skilled residence and post-study work.' },
] as const;

export type DestinationId = typeof destinations[number]['id'];
