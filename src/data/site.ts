export const site = {
  name: 'Great Lakes Immigration Services',
  regions: ['Ontario, Canada', 'Punjab, India'],
  phones: [
    { region: 'Canada', label: '+1 416-624-1997', href: 'tel:+14166241997' },
    { region: 'India', label: '+91 70875-60317', href: 'tel:+917087560317' },
  ],
  hours: 'Daily, 10 a.m. to 9 p.m. Eastern Time',
  timeZone: 'America/Toronto',
  bookingUrl: 'https://greatlakesimmigrationservices.setmore.com/',
  experience: {
    years: 20,
    team: 'Ankur Gupta and Chakshu Aggarwal',
  },
};

export const navigation = [
  { href: '/services/', label: 'Services' },
  { href: '/destinations/', label: 'Destinations' },
  { href: '/refusals-and-appeals/', label: 'Refusals & Appeals' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export const booking = {
  minimumNoticeHours: 24,
  changeCutoffHours: 12,
  advanceWindow: 'one month',
  appointments: [
    {
      name: 'Free Consultation',
      duration: '15 minutes',
      format: 'By phone',
      price: 'Free',
      description: 'Discuss your destination, goal and timeline. We’ll explain the general process and discuss whether a referral to an authorized professional would be appropriate.',
      preparation: 'Have your destination, main question and any important dates ready.',
    },
    {
      name: 'Consultation with File & Document Review',
      duration: '60 minutes',
      format: 'By phone',
      price: 'CAD $100',
      description: 'Go through how your file is organized and compare your document inventory with a checklist you provide.',
      preparation: 'Have your document inventory and the checklist you’re working from at hand during the call.',
    },
  ],
};
