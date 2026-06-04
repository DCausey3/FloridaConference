import type { Metadata } from 'next';
import Officers from '../pages/Officers';

export const metadata: Metadata = {
  title: 'Officers & Leadership | Florida Conference Lay Organization',
  description: 'Meet the officers and leadership team of the Florida Conference Lay Organization.',
};

export default function Page() {
  return <Officers />;
}

