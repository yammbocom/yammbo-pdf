/**
 * Site configuration
 */
export const siteConfig = {
  name: 'Yammbo PDF',
  description: 'Private PDF tools — merge, split, compress, convert and edit PDF files entirely in your browser. Nothing is ever uploaded to a server.',
  url: 'https://pdf.yammbo.com',
  ogImage: '/images/og-image.png',
  links: {
    github: 'https://github.com/yammbocom/yammbo-pdf',
    twitter: '',
  },
  creator: 'Yammbo',
  keywords: [
    'PDF tools',
    'PDF editor',
    'merge PDF',
    'split PDF',
    'compress PDF',
    'convert PDF',
    'free PDF tools',
    'online PDF editor',
    'browser-based PDF',
    'private PDF processing',
  ],
  // SEO-related settings
  seo: {
    titleTemplate: '%s | Yammbo PDF',
    defaultTitle: 'Yammbo PDF - Private, browser-based PDF tools',
    twitterHandle: '',
    locale: 'en_US',
  },
};

/**
 * Navigation configuration
 */
export const navConfig = {
  mainNav: [
    { title: 'Home', href: '/' },
    { title: 'Tools', href: '/tools' },
    { title: 'About', href: '/about' },
    { title: 'FAQ', href: '/faq' },
  ],
  footerNav: [
    { title: 'Privacy', href: '/privacy' },
    { title: 'Terms', href: '/terms' },
    { title: 'Contact', href: '/contact' },
  ],
};
