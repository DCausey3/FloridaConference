// Single source of truth for the 2027 election. Edit here; every component updates.

export const ELECTION = {
  title: '2027 Conference Elections',
  convention: 'Annual Convention · April 2027',
  deadlineLabel: 'Monday, February 1, 2027',
  deadlineNote: 'Must be postmarked by 11:59 p.m. on or before this date.',
  deadlineEnd: '2027-02-01T23:59:59',
  chair: 'Mrs. Mary Silva',
  chairTitle: 'Nomination Committee Chair',
  email: 'Mab03@aol.com',
  mailTo: ['P.O. Box 5701', 'Tallahassee, FL 32314'],
  pdf: '/documents/FCLO_Letter_of_Intent_2027.pdf',
  docx: '/documents/FCLO_Letter_of_Intent_2027.docx',
  offices: [
    'President',
    'First Vice President',
    'Second Vice President',
    'Third Vice President',
    'Recording Secretary',
    'Assistant Recording Secretary',
    'Corresponding Secretary',
    'Treasurer',
    'Financial Secretary',
    'Chaplain',
    'Historiographer',
    'Parliamentarian',
    'Director of Lay Activities',
    'Director of Public Relations',
    'Young Adult Representative',
  ],
  steps: [
    { t: 'Download the LOI', d: 'Get the Letter of Intent below (PDF to print, Word to type into).' },
    { t: 'Complete it', d: 'Name the office you seek and describe your church, district, and outside experience.' },
    { t: 'Get two signatures', d: 'Your Local Lay President (or designee) and your District Lay President must sign.' },
    { t: 'Add a photo and send', d: 'Include a photo, then email or mail it to the Nomination Committee Chair by the deadline.' },
  ],
} as const;

export function isElectionOpen(now = new Date()): boolean {
  return now <= new Date(ELECTION.deadlineEnd);
}

export function daysUntilDeadline(now = new Date()): number {
  const [y, m, d] = ELECTION.deadlineEnd.slice(0, 10).split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}
