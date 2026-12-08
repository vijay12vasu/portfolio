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
