// Single source of truth for the Christmas Fellowship promo.
// After the event ends, every component that uses this hides itself.

export const CHRISTMAS_FELLOWSHIP = {
  title: 'Florida Conference Christmas Fellowship',
  tagline: 'An evening of fellowship, faith, and Christmas joy with your Florida Conference family.',
  dateLabel: 'Saturday, December 12, 2026',
  isoDate: '2026-12-12',
  startsAt: '2026-12-12T00:00:00',
  endsAt: '2026-12-12T23:59:59',
  price: '$40',
  time: '',
  location: 'Greater Tanner Chapel AME Church',
  ticketNote: 'Members are asked to purchase tickets through their District Lay President.',
  ticketHref: '/churches',
  ticketLabel: 'Find Your District Lay President',
  video: '/christmas/fellowship.mp4',
  poster: '/christmas/fellowship-poster.jpg',
} as const;

export function isChristmasActive(now = new Date()): boolean {
  return now <= new Date(CHRISTMAS_FELLOWSHIP.endsAt);
}

export function daysUntilChristmasFellowship(now = new Date()): number {
  const [y, m, d] = CHRISTMAS_FELLOWSHIP.isoDate.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}
