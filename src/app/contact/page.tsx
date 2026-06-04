import type { Metadata } from 'next';
import Contact from '../pages/Contact';

export const metadata: Metadata = {
  title: 'Contact Us | Florida Conference Lay Organization',
  description: 'Get in touch with the Florida Conference Lay Organization. Find contact information and ways to reach us.',
};

export default function Page() {
  return <Contact />;
}

