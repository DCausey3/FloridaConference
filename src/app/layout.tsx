import type { Metadata } from 'next';
import Header from './components/Header';
import Footer from './components/Footer';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Florida Conference Lay Organization',
  description: 'Empowering lay members to serve, lead, and strengthen the African Methodist Episcopal Churches throughout the 11th Episcopal District.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#FFFFFF]">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

