/** Shared site settings. */
export const SUMMIT_DATE = '2027-09-21T08:30:00-04:00'; // placeholder until DISCOVER confirms

/** Menu links that are hidden for now. The pages still exist; remove a key here to show it again. */
export const HIDDEN_NAV: string[] = [];

export const NAV: [href: string, label: string, key: string][] = [
  ['/', 'Home', 'home'],
  ['/about', 'About', 'about'],
  ['/events', 'Events', 'events'],
  ['/summit', 'Summit', 'summit'],
  ['/sponsors', 'Sponsors', 'co'],
  ['/gallery', 'Gallery', 'gallery'],
  ['/contact', 'Contact', 'contact'],
];
// The For Professionals page (/professionals) is kept but not in the menu.
