/**
 * Everything the Events page shows. Edit this file to add a webinar,
 * change a date or point "Register" at Zoom / Eventbrite.
 *
 * - `start` is an ISO time with its UTC offset (ET is -05:00 in winter, -04:00 in summer).
 * - `registerUrl`: if set, Register goes there; if empty, the on-page form
 *   opens an email to info@discover-org.us with the details filled in.
 * - `tbc: true` shows "Speaker to be announced" / "Provisional date" labels.
 * - `dateTba: true` hides the day and time (shows "Date TBA") and the calendar button,
 *   for events whose date is not confirmed yet. `start` then only sets the order.
 */

export type Speaker = { name: string; title: string; org: string; photo?: string };

export type EventItem = {
  id: string;
  kind: 'webinar' | 'in-person';
  series: string;
  title: string;
  start: string;
  minutes: number;
  where: string;
  blurb: string;
  learn?: string[];
  speaker?: Speaker;
  partner?: string;
  href?: string;
  registerUrl?: string;
  tbc?: boolean;
  dateTba?: boolean;
};

export const EMAIL = 'info@discover-org.us';

/** Upcoming events, soonest first. The first webinar is featured at the top of the page. */
export const UPCOMING: EventItem[] = [
  {
    id: 'chat-2027-01',
    kind: 'webinar',
    series: 'Career Development Chat',
    title: 'The next Career Development Chat',
    start: '2027-01-21T13:00:00-05:00',
    minutes: 60,
    where: 'Live online · Zoom',
    blurb: 'A senior supply chain executive in an open conversation about their career, the decisions that shaped it and what they look for in future leaders. Bring your questions: half the hour is live Q&A.',
    learn: [
      'How a senior leader got to the top, and what they would do differently',
      'The skills and moves that get supply chain people promoted',
      'Your own question, answered live',
    ],
    tbc: true,
  },
  {
    id: 'earth-day-2027',
    kind: 'in-person',
    series: 'Earth Day Sustainability Summit',
    title: 'Earth Day Sustainability Summit 2027',
    start: '2027-04-22T09:00:00-04:00',
    minutes: 420,
    where: 'Newark, NJ',
    blurb: 'Responsible leadership across supply chains, with students, emerging leaders and advocates.',
    tbc: true,
  },
  {
    id: 'summit-2027',
    kind: 'in-person',
    series: 'DISCOVER Summit',
    title: 'DISCOVER Summit 2027 · 11th annual',
    start: '2027-09-21T08:30:00-04:00',
    minutes: 600,
    where: '',
    blurb: 'Two days of keynotes, executive panels, a career fair and the DISCOVER Gala, with 100+ supply chain leaders in the room.',
    href: '/summit',
    dateTba: true,
  },
];

/** Past webinars, newest first. They form the replay library and the speaker wall. */
export const PAST: EventItem[] = [
  {
    id: 'chat-2026-09-ridgwell',
    kind: 'webinar',
    series: 'Career Development Chat',
    title: 'AI, Intake & Orchestration',
    start: '2026-09-10T13:00:00-04:00',
    minutes: 60,
    where: 'Online',
    blurb: 'How AI is changing the way work comes into a supply chain organization and gets orchestrated across it, and what that means for your career.',
    speaker: { name: 'Jonathan Ridgwell', title: 'CEO', org: 'Lazard', photo: '/assets/events/ridgwell.webp' },
    partner: 'Lazard',
  },
  {
    id: 'chat-2026-08-ajayi',
    kind: 'webinar',
    series: 'Career Development Chat',
    title: 'End-to-End Supply Chain in Life Sciences',
    start: '2026-08-12T14:00:00-04:00',
    minutes: 60,
    where: 'Online',
    blurb: 'Innovation and the future of medicine supply chains, from development to the patient.',
    speaker: { name: 'Dapo Ajayi', title: 'VP, Innovation Medicine Supply Chain', org: 'Johnson & Johnson', photo: '/assets/events/ajayi.webp' },
    partner: 'Johnson & Johnson',
  },
];

/** Leaders who build DISCOVER and host its events. */
export const LEADERS: Speaker[] = [
  { name: 'Yahne Henry', title: 'President, DISCOVER', org: 'Johnson & Johnson', photo: '/assets/people/yh3.png' },
  { name: 'Jim Cafone', title: '', org: 'Pfizer', photo: '/assets/people/Picture1.jpg' },
  { name: 'Bala Sreenivasan', title: '', org: 'Merck', photo: '/assets/people/B_Sreenivi.jpg' },
  { name: 'Geno Bell', title: '', org: 'Walmart', photo: '/assets/people/g_bell.jpg' },
  { name: 'Deborah Gross', title: '', org: 'BCG', photo: '/assets/people/Deb.png' },
  { name: 'Regina Barcena', title: '', org: 'Hershey', photo: '/assets/people/R_Barcena.jpg' },
  { name: 'Lynn Cinelli', title: '', org: 'BMS', photo: '/assets/people/CINELLI_LYNN2.jpg' },
  { name: 'Gagan Dep Prabhu', title: '', org: 'EY', photo: '/assets/people/gagan.jpg' },
];

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
export const fmtTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' }) + ' ET';
export const dayMonth = (iso: string) => {
  const d = new Date(iso);
  return {
    day: d.toLocaleDateString('en-US', { day: 'numeric', timeZone: 'America/New_York' }),
    mon: d.toLocaleDateString('en-US', { month: 'short', timeZone: 'America/New_York' }).toUpperCase(),
  };
};
