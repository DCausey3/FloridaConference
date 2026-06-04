import type { Metadata } from 'next';
import Donate from '../pages/Donate';

export const metadata: Metadata = {
  title: 'Donate | Support the Florida Conference Lay Organization',
  description: 'Support the mission of the Florida Conference Lay Organization with a donation.',
};

export default function Page() {
  return <Donate />;
}

