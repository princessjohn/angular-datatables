export interface NavGroup {
  heading: string;
  links: { label: string; path: string }[];
}

export const NAVIGATION: NavGroup[] = [
  {
    heading: 'Getting started',
    links: [
      { label: 'Installation', path: '/getting-started' },
      { label: 'Quickstart', path: '/basic/with-ajax' }
    ]
  },
  {
    heading: 'Basic examples',
    links: [
      { label: 'Zero configuration', path: '/basic/zero-config' },
      { label: 'With options', path: '/basic/with-options' },
      { label: 'AJAX with a callback', path: '/basic/with-ajax-callback' },
      { label: 'Server-side processing', path: '/basic/new-server-side' }
    ]
  },
  {
    heading: 'Support',
    links: [
      { label: 'FAQ', path: '/faq' },
      { label: 'Resources', path: '/more-help' }
    ]
  }
];
