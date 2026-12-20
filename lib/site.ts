/** Shared site settings. */
export const SUMMIT_DATE = '2027-09-21T08:30:00-04:00'; // placeholder until DISCOVER confirms

/**
 * The 2027 Summit date and venue are not confirmed yet, so the site shows no
 * specific date and no countdown. When they are confirmed: set this to true,
 * update SUMMIT_DATE and SUMMIT_WHEN, and the countdowns come back.
 */
export const SUMMIT_DATE_CONFIRMED = false;
export const SUMMIT_WHEN = 'Date and venue to be announced';

/** "Member login" opens DISCOVER OS, the internal dashboard for the board, workstream leads and volunteers. */
export const MEMBER_LOGIN_URL = 'https://discover-os-chi.vercel.app/login';

/** DISCOVER's LinkedIn company page (linked from discover-org.us). */
export const LINKEDIN_URL = 'https://www.linkedin.com/company/discover-org/';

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
