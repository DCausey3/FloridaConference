import type { Metadata } from 'next';
import About from '../pages/About';

export const metadata: Metadata = {
  title: 'About Us | Florida Conference Lay Organization',
  description: 'Learn about the Florida Conference Lay Organization, our mission, values, and the African Methodist Episcopal Church.',
};

export default function Page() {
  return <About />;
}

