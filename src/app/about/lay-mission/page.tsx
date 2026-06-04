import type { Metadata } from 'next';
import AboutLay from '../../pages/AboutLay';

export const metadata: Metadata = {
  title: 'Lay Mission & Purpose | Florida Conference',
  description: 'Discover the mission and purpose of the lay organization in the Florida Conference.',
};

export default function Page() {
  return <AboutLay />;
}

