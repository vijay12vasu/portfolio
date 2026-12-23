import type { MouseEvent } from 'react';

export const sectionNavigation = [
  { id: 'hero', number: '00', label: 'SYSTEM' },
  { id: 'about', number: '01', label: 'IDENTITY' },
  { id: 'stack', number: '02', label: 'TOOLS' },
  { id: 'projects', number: '03', label: 'WORK' },
  { id: 'beyond', number: '04', label: 'BEYOND' },
  { id: 'contact', number: '05', label: 'CONTACT' },
] as const;

const primaryNavigationIds = ['about', 'stack', 'projects', 'contact'] as const;

export const primaryNavigation = sectionNavigation.filter(({ id }) =>
  primaryNavigationIds.includes(id as (typeof primaryNavigationIds)[number]),
);

export function stripHeroHash() {
  if (typeof window === 'undefined') return;
  if (window.location.hash === '#hero') {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

export function handleHeroLinkClick(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  stripHeroHash();

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // When Lenis is active (`html.lenis`), let the click bubble to Lenis's anchor
  // handler so it scrolls smoothly without fighting native window.scrollTo.
  if (!document.documentElement.classList.contains('lenis')) {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }
}
