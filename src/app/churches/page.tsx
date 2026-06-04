import type { Metadata } from 'next';
import Churches from '../pages/Churches';

export const metadata: Metadata = {
  title: 'AME Churches Directory | Florida Conference',
  description: 'Find African Methodist Episcopal churches throughout the Florida Conference 11th Episcopal District. Directory of churches, locations, and contact information.',
};

export default function Page() {
  return <Churches />;
}

