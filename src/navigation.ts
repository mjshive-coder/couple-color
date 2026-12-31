import { getPermalink, getBlogPermalink } from './utils/permalinks';
import { CONTACT_EMAIL } from './contact-email';

export const headerData = {
  links: [
    { text: 'Home', href: getPermalink('/') },
    { text: 'Services', href: getPermalink('/services') },
    { text: 'Pricing', href: getPermalink('/pricing') },
    { text: 'About', href: getPermalink('/about') },
    { text: 'Articles', href: getBlogPermalink() },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [{ variant: 'primary', text: 'Get a free mockup', href: getPermalink('/contact') }],
};

export const footerData = {
  links: [
    {
      title: 'Pages',
      links: [
        { text: 'Services', href: getPermalink('/services') },
        { text: 'Pricing', href: getPermalink('/pricing') },
        { text: 'About', href: getPermalink('/about') },
      ],
    },
    {
      title: 'Learn',
      links: [
        { text: 'Articles', href: getBlogPermalink() },
        { text: 'How it works', href: getPermalink('/#how-it-works') },
        { text: 'FAQ', href: getPermalink('/#faq') },
      ],
    },
    {
      title: 'Contact',
      links: [
        { text: 'Send a message', href: getPermalink('/contact') },
        { text: '(443) 832-3272', href: 'tel:+14438323272' },
        { text: CONTACT_EMAIL, href: 'mailto:' + CONTACT_EMAIL },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    // PLACEHOLDER: add real social profile links here, or leave empty.
  ],
  footNote: `
    <span class="block mb-1 italic">“For skies of couple-colour as a brinded cow” — two colors in harmony, and a website that’s cared for.</span>
    © 2026 Couple Color · All rights reserved.
  `,
};
