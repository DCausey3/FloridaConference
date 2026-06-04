import type { Metadata } from 'next';
import Resources from '../pages/Resources';

export const metadata: Metadata = {
  title: 'Resources | Florida Conference Lay Organization',
  description: 'Access resources, documents, and materials for the Florida Conference Lay Organization.',
};

export default function Page() {
  return <Resources />;
}

