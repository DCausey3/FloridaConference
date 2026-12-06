import type { Metadata } from 'next';
import Elections from '../components/Elections';

export const metadata: Metadata = {
  title: '2027 Conference Elections | Florida Conference Lay Organization',
  description:
    'Letters of Intent are open for Florida Conference Lay Organization offices. Download the LOI, see the offices, and learn how to submit by February 1, 2027.',
};

export default function Page() {
  return <Elections />;
}
