/**
 * Content shared by the homepage options (/home-a, /home-b, /home-c).
 * People and organisations come from the About page; years from lib/years.ts.
 */

export const person = (f: string) => `/assets/people/${f}`;
export const logo = (f: string) => `/assets/logos/${f}`;

export type Person = { n: string; r?: string; o: string; img: string };

export const BOARD: Person[] = [
  { n: 'Yahne Henry', r: 'President', o: 'Johnson & Johnson', img: 'yh3.png' },
  { n: 'Odi Ikpe', r: 'Past President', o: 'Elite Prep Center', img: 'portrait_sharpened_original.png' },
  { n: 'Gagan Dep Prabhu', o: 'EY', img: 'gagan.jpg' },
  { n: 'Regina Barcena', o: 'Hershey', img: 'R_Barcena.jpg' },
  { n: 'Randy Desir', o: 'Johnson & Johnson', img: 'randy.jpg' },
  { n: 'Deborah Gross', o: 'BCG', img: 'Deb.png' },
  { n: 'Minu Patel', o: 'DISCOVER Board', img: 'minu.jpg' },
  { n: 'Jovonsia Guidry', o: 'Walmart', img: 'jon.jpg' },
  { n: 'Candace Renfrow', o: 'Flex', img: 'CR.jpeg' },
];

export const MEMBERS: Person[] = [
  { n: 'Roderico "Ricco" Estanislao', o: 'Johnson & Johnson', img: 'image002.jpg' },
  { n: 'Alicia Petross', o: 'Hershey', img: 'Alicia-Petross.jpg' },
  { n: 'Jim Cafone', o: 'Pfizer', img: 'Picture1.jpg' },
  { n: 'Brittany Walker', o: 'Walker SCM', img: 'B.Walker_Headshot.jpg' },
  { n: 'Lu Chen', o: 'BCG', img: 'Lu-Chen.jpg' },
  { n: 'Amol Jawale', o: 'GEP', img: 'Amol-Jawale.png' },
  { n: 'Bala Sreenivasan', o: 'Merck', img: 'B_Sreenivi.jpg' },
  { n: 'Geno Bell', o: 'Walmart', img: 'g_bell.jpg' },
  { n: 'Kelly Boyle', o: 'Walmart', img: 'k_boyle.jpg' },
  { n: 'Lynn Cinelli', o: 'Bristol Myers Squibb', img: 'CINELLI_LYNN2.jpg' },
];

export const ADVISORY: Person[] = [
  { n: 'Anu Hans', o: 'Johnson & Johnson', img: 'Anu-Hans.jpg' },
  { n: 'Laverne Bastress', o: 'Johnson & Johnson', img: 'laverne-bastress.png' },
  { n: 'Steve Tracey', o: 'Penn State University', img: 'S.Tracy_.jpg' },
  { n: 'Felisa Higgins', o: 'Penn State University', img: 'felisa_higgins_271x281.png' },
  { n: 'Anita Ricketts', o: 'DiversityInc', img: 'Anita-Ricketts.jpg' },
  { n: 'Michelle Dilley', o: 'AWESOMELeaders', img: 'michelle_dilley_271_281.png' },
  { n: 'Nick Vyas', o: 'University of Southern California', img: 'nick_vyas_271x281.png' },
  { n: 'Barry Blake', o: 'Gartner', img: 'barry_blake_271x281.png' },
];

export type Org = { n: string; f: string; group: 'Pharma & health' | 'Consumer & retail' | 'Advisory & tech' | 'Universities & community' };

export const ORGS: Org[] = [
  { n: 'Johnson & Johnson', f: 'jnj-classic.jpg', group: 'Pharma & health' },
  { n: 'Pfizer', f: 'pfizer.png', group: 'Pharma & health' },
  { n: 'Merck', f: 'merck.png', group: 'Pharma & health' },
  { n: 'Bristol Myers Squibb', f: 'BMS.jpg', group: 'Pharma & health' },
  { n: 'Organon', f: 'Organon-Sponsor-Logo-210x130-1.png', group: 'Pharma & health' },
  { n: 'Sanofi', f: 'sanofi.png', group: 'Pharma & health' },
  { n: 'Walmart', f: 'WM_Logo.png', group: 'Consumer & retail' },
  { n: 'Hershey', f: 'Hershey.jpg', group: 'Consumer & retail' },
  { n: '3M', f: '3M.jpg', group: 'Consumer & retail' },
  { n: "Land O'Lakes", f: 'Land-o-Lankes-Sponsor-Logo.png', group: 'Consumer & retail' },
  { n: 'BCG', f: 'bcg.jpg', group: 'Advisory & tech' },
  { n: 'EY', f: 'EY.jpg', group: 'Advisory & tech' },
  { n: 'Gartner', f: 'gartner.jpg', group: 'Advisory & tech' },
  { n: 'GEP', f: 'GEP-Sponsor-Logo.png', group: 'Advisory & tech' },
  { n: 'Rutgers', f: 'Rutgers-Sponsor-Logo_210x130.png', group: 'Universities & community' },
  { n: 'Penn State', f: 'Penn-State-Sponsor-Logo-210x130-1.png', group: 'Universities & community' },
  { n: 'Walker SCM', f: 'Walker.jpg', group: 'Universities & community' },
  { n: 'DiversityInc', f: 'diversity-inc.jpg', group: 'Universities & community' },
];

export const PROGRAMS = [
  { t: 'Annual Summit', d: 'Two days of keynotes, panels, a career fair and the DISCOVER Gala. The flagship since 2017.', when: 'Every year, 2027 date to be announced', img: '/assets/summit/keynote-1600.jpg', href: '/summit' },
  { t: 'Career Development Chats', d: 'One-hour live conversations with supply chain executives on leadership and careers.', when: 'Monthly, online', img: '/assets/img/DISCOVER_Ridgwell_Chat_Series.png', href: '/events' },
  { t: 'Earth Day Sustainability Summit', d: 'Responsible leadership across supply chains, with students and emerging leaders.', when: 'April, Newark NJ', img: '/assets/summit/panel-women-1600.jpg', href: '/events' },
  { t: 'Diverse Talent Network', d: 'Students and early-career talent from Rutgers, Penn State and partner universities, introduced to partner companies.', when: 'For partner companies', img: '/assets/summit/career-fair-1600.jpg', href: '/sponsors' },
  { t: 'Lead and volunteer', d: 'Join a workstream or committee and lead alongside executives from partner companies.', when: 'Year-round, members', img: '/assets/summit/breakouts-1600.jpg', href: '/contact' },
  { t: 'Member community', d: 'Member directory, the Career Chat replay library and member pricing on events.', when: 'Membership from $99 a year', img: '/assets/summit/networking-1600.jpg', href: '/professionals' },
];

export const DECADE: [year: string, where: string][] = [
  ['2017', 'First Summit'], ['2018', 'First sponsor cohort'], ['2019', 'Summit III'], ['2020', 'Online'], ['2021', 'Career Chats begin'],
  ['2022', 'Hotel Hershey, PA'], ['2023', 'Philadelphia, PA'], ['2024', 'New York, hosted by Pfizer'], ['2025', 'Jersey City, NJ'], ['2026', 'New Brunswick, NJ'],
];

/** Short real clips of attendees and speakers from the Summit page. */
export const VOICES = [1, 4, 7, 10].map((n) => ({ src: `/assets/summit/stories/v${n}.mp4`, poster: `/assets/summit/stories/v${n}.jpg` }));
