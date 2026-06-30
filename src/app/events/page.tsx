import type { Metadata } from 'next';
import Events from '../components/Events';

export const metadata: Metadata = {
  title: 'Events & Conference | Florida Conference Lay Organization',
  description: 'Explore upcoming events, conferences, and activities organized by the Florida Conference Lay Organization.',
};

export default function Page() {
  return <Events />;
}

