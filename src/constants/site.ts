export const site = {
  title: 'Neat Notes',
  author: 'Your Name',
  tagline: 'A neat, academic-flavored Astro theme for notes, writing, and reading.',
  url: 'https://example.com',
  locale: 'en',
  nav: [
    { label: 'Notes', href: '/posts' },
    { label: 'Tags', href: '/tags' },
    { label: 'About', href: '/about' },
    { label: 'RSS', href: '/rss.xml' },
  ],
  social: {
    github: 'https://github.com/your-handle',
    email: 'mailto:you@example.com',
  },
} as const;
