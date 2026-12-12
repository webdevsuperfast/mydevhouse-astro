export const site = {
  name: 'MyDevHouse HQ',
  title: 'MyDevHouse HQ — Web & Systems Development',
  description:
    'MyDevHouse HQ — a team of developers in the Philippines with over 10 years of experience building websites and application software.',
  url: 'https://mydevhouse.dev',
  themeColor: '#eef0ea',
  /** Add only real, controlled contact details; empty values are omitted from schema. */
  email: 'info@mydevhouse.dev',
  telephone: '',
  socialLinks: [] as string[],
};

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#team', label: 'Team' },
  { href: '#testimonials', label: 'Testimonials' },
] as const;

export const departmentLabels: Record<string, string> = {
  'web-development': 'Web',
  'application-development': 'App',
  'mobile-development': 'Mobile',
};

/** Confirmed studio figures for the hero record. Pinned (not CMS lengths) so feed drift cannot rewrite them. */
export const studioStats = { specialists: 9, projects: 22 };

/** Team member featured above the roster; matched by WordPress slug. */
export const featuredTeamMemberSlug = 'czar';

/** Testimonial featured above the wall; matched by WordPress slug. */
export const featuredTestimonialSlug = 'tim-marrow';

/**
 * Portfolio entries shown in the featured contact-sheet view.
 * Matched against the WordPress post title; unmatched titles are ignored.
 */
export const featuredPortfolioTitles = [
  'Cristina Coelho',
  'DevAV',
  'Kalinga Health & Wellness',
  'Meaco UK Limited',
  'Research Quest',
  'Valley Outdoor Power Equipment',
];

export const featuredPortfolioLimit = 6;
