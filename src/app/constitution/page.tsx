import type { Metadata } from 'next';
import Constitution from '../pages/Constitution';

export const metadata: Metadata = {
  title: 'Constitution | Florida Conference Lay Organization',
  description: 'Review the constitution and governing documents of the Florida Conference Lay Organization.',
};

export default function Page() {
  return <Constitution />;
}

