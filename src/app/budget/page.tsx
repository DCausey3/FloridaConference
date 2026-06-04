import type { Metadata } from 'next';
import Budget from '../pages/Budget';

export const metadata: Metadata = {
  title: 'Budget | Florida Conference Lay Organization',
  description: 'View the budget and financial information of the Florida Conference Lay Organization.',
};

export default function Page() {
  return <Budget />;
}

