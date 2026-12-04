/**
 * Every Summit sponsor, year by year, exactly as listed on the original
 * discover-org.us/sponsors page (2018 to 2026). "collab" are the organisations
 * listed there under "In Collaboration with".
 */
export type Logo = { name: string; src: string };

const L = (name: string, file: string): Logo => ({ name, src: `/assets/logos/${file}` });
export const LOGO = {
  hershey: L('Hershey', 'Hershey.jpg'),
  jj: L('Johnson & Johnson', 'jj.png'),
  pfizer: L('Pfizer', 'pfizer.png'),
  merck: L('Merck', 'merck.png'),
  walker: L('Walker SCM', 'Walker.jpg'),
  sanofi: L('Sanofi', 'sanofi.png'),
  bcg: L('BCG', 'bcg.jpg'),
  gep: L('GEP', 'GEP-Sponsor-Logo.png'),
  walmart: L('Walmart', 'WM_Logo.png'),
  bms: L('Bristol Myers Squibb', 'BMS.jpg'),
  nous: L('NOUS Infosystems', 'nous.png'),
  apollo: L('Apollo Pharma', 'apollo-pharma.jpg'),
  lol: L("Land O'Lakes", 'Land-o-Lankes-Sponsor-Logo.png'),
  ey: L('EY', 'EY.jpg'),
  m3: L('3M', '3M.jpg'),
  patheon: L('Patheon', 'Patheon.jpg'),
  diversity: L('DiversityInc', 'diversity-inc.jpg'),
  gartner: L('Gartner', 'gartner.jpg'),
  awesome: L('AWESOME', 'aw.jpg'),
  pennstate: L('Penn State', 'Penn-State-Sponsor-Logo-210x130-1.png'),
  rutgers: L('Rutgers', 'Rutgers-Sponsor-Logo_210x130.png'),
  organon: L('Organon', 'Organon-Sponsor-Logo-210x130-1.png'),
  equity: L('Equity at Work', 'equity-at-work.png'),
};
const S = LOGO;

export type SponsorYear = { year: string; sponsors: Logo[]; collab?: Logo[] };
export const SPONSOR_YEARS: SponsorYear[] = [
  { year: '2026', sponsors: [S.hershey, S.jj, S.pfizer, S.merck, S.walker] },
  { year: '2025', sponsors: [S.hershey, S.jj, S.pfizer, S.merck, S.walker] },
  { year: '2024', sponsors: [S.hershey, S.jj, S.pfizer, S.sanofi, S.walker, S.bcg, S.gep, S.merck, S.walmart, S.bms] },
  { year: '2023', sponsors: [S.hershey, S.jj, S.walker, S.nous, S.sanofi, S.bcg, S.gep, S.merck, S.walmart] },
  { year: '2022', sponsors: [S.hershey, S.jj, S.walker, S.bms, S.sanofi, S.bcg, S.gep, S.merck, S.walmart] },
  { year: '2021', sponsors: [S.hershey, S.jj, S.walker, S.bms, S.apollo, S.bcg, S.lol, S.gep, S.merck, S.walmart],
    collab: [S.diversity, S.gartner, S.awesome, S.pennstate, S.rutgers, S.organon, S.equity, S.ey] },
  { year: '2020', sponsors: [S.ey, S.hershey, S.jj, S.walker, S.bms, S.apollo], collab: [S.diversity, S.gartner, S.bcg, S.awesome] },
  { year: '2019', sponsors: [S.ey, S.hershey, S.jj, S.walker, S.bms] },
  { year: '2018', sponsors: [S.ey, S.jj, S.m3, S.patheon, S.hershey] },
];

/** Every distinct organisation that has sponsored or collaborated. */
export const ALL_PARTNERS: Logo[] = Array.from(
  new Map(SPONSOR_YEARS.flatMap((y) => [...y.sponsors, ...(y.collab ?? [])]).map((l) => [l.name, l])).values(),
);

/** Years each organisation has backed the Summit (sponsor or collaborator). */
export const YEARS_WITH = (name: string) =>
  SPONSOR_YEARS.filter((y) => [...y.sponsors, ...(y.collab ?? [])].some((l) => l.name === name)).length;

/** Why sponsor: the four returns, as used across the site. */
export const WHY = [
  { k: 'Talent', h: 'Build your diverse pipeline', p: 'Meet emerging talent through the Diverse Talent Network, the career fair and our university partners, Rutgers and Penn State among them.' },
  { k: 'Development', h: 'Grow your own leaders', p: 'Summit seats, executive coaching sessions and panel spots that stretch your high-potentials.' },
  { k: 'Visibility', h: 'Be seen leading the industry', p: 'Keynotes, signage, social recognition and a showcase in front of peers from 25+ companies.' },
  { k: 'Influence', h: 'Shape the agenda', p: 'Champion and Guardian partners take a seat on the Advisory Council and help set what the industry talks about next.' },
];

export const BROCHURE = '/assets/DISCOVER-Sponsorship-Brochure-2027.pdf';
export const SPONSOR_EMAIL = 'info@discover-org.us';
