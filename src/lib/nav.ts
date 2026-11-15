export const nav = [
  { href: '/biografia/', label: 'Biografia' },
  { href: '/libri/', label: 'Libri' },
  { href: '/eventi/', label: 'Eventi' },
  { href: '/blog/', label: 'Blog' },
  { href: '/un-secolo-denso-di-eventi/', label: 'Verdi' },
  { href: '/contatti/', label: 'Contatti' },
];

/** Links typed in the CMS without the protocol ("www.example.it") still need to work. */
export const externalUrl = (url: string) => (/^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`);
