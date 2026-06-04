import type { Metadata } from 'next';
import AboutAME from '../../pages/AboutAME';

export const metadata: Metadata = {
  title: 'About the AME Church | Florida Conference',
  description: 'Learn about the African Methodist Episcopal Church, its history, values, and presence in the Florida Conference.',
};

export default function Page() {
  return <AboutAME />;
}

