import type { Metadata } from 'next';
import Header from './components/Header';
import Footer from './components/Footer';
import '../styles/globals.css';
import {AnalyticsTracker} from "@/app/AnalyticsTracker";
import Script from "next/script";
import ChristmasRibbon from './components/ChristmasRibbon';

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
      <head>
          <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-QVSM6PRK01"
              strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">{`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'G-QVSM6PRK01');
                `}</Script>
      </head>

      <body className="bg-[#FFFFFF]">
      <AnalyticsTracker />
        <div className="min-h-screen flex flex-col">

          <ChristmasRibbon />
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

