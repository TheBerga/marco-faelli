export const nav = [
  { href: '/biografia/', label: 'Biografia' },
  { href: '/libri/', label: 'Libri' },
  { href: '/blog/', label: 'Blog' },
  { href: '/eventi/', label: 'Eventi' },
  { href: '/un-secolo-denso-di-eventi/', label: 'Il secolo di Verdi' },
  { href: '/contatti/', label: 'Contatti' },
];

/** Links typed in the CMS without the protocol ("www.example.it") still need to work. */
export const externalUrl = (url: string) => (/^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`);
