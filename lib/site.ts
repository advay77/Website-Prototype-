/** Shared site settings. */
export const SUMMIT_DATE = '2027-09-21T08:30:00-04:00'; // placeholder until DISCOVER confirms

/** Menu links that are hidden for now. The pages still exist; remove a key here to show it again. */
export const HIDDEN_NAV = ['pro', 'co', 'about'];

export const NAV: [href: string, label: string, key: string][] = [
  ['/professionals', 'For Professionals', 'pro'],
  ['/sponsors', 'For Companies', 'co'],
  ['/summit', 'Summit 2027', 'summit'],
  ['/events', 'Events', 'events'],
  ['/gallery', 'Gallery', 'gallery'],
  ['/about', 'About', 'about'],
  ['/contact', 'Contact', 'contact'],
];
