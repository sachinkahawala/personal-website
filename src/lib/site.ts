export const site = {
  name: 'Sachin Kahawala',
  shortName: 'sachin',
  role: 'Senior Data Scientist & AI Architect',
  tagline: 'Building AI systems that ship.',
  description:
    'Senior Data Scientist & AI Architect. PhD in AI. Writing about LLMs, multi-agent systems, and the engineering behind production AI.',
  url: 'https://www.coldforge.me',
  email: 'S.Kahawala@latrobe.edu.au',
  location: 'Melbourne, AU',
  socials: {
    github: 'https://github.com/sachinkahawala',
    linkedin: 'https://www.linkedin.com/in/sachinkahawala/',
    scholar: 'https://scholar.google.com/citations?user=h80_3PcAAAAJ&hl=en',
  },
  // Update by hand from Google Scholar when refreshing the site.
  scholarStats: {
    citations: 224,
    hIndex: 7,
    i10Index: 7,
    asOf: 'July 2026',
  },
  nav: [
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Writing' },
    { href: '/projects', label: 'Projects' },
    { href: '/research', label: 'Research' },
    // The book is a page of its own with its own scripts, so it needs a full page load.
    { href: '/inside-the-models', label: 'Book', reload: true },
  ] as { href: string; label: string; reload?: boolean }[],
};
