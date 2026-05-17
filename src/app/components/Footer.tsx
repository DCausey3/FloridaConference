import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0B214A] text-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-lg mb-3">Florida Conference Lay Organization</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-5 max-w-xs">
              Serving the 11th Episcopal District of the African Methodist Episcopal Church
              across North Florida.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-400">About</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about/ame-church" className="text-gray-300 hover:text-white transition-colors">About the AME Church</Link></li>
              <li><Link href="/about/lay-mission" className="text-gray-300 hover:text-white transition-colors">About the Lay Mission</Link></li>
              <li><Link href="/churches" className="text-gray-300 hover:text-white transition-colors">Churches Directory</Link></li>
              <li><Link href="/constitution" className="text-gray-300 hover:text-white transition-colors">Constitution</Link></li>
              <li><Link href="/officers" className="text-gray-300 hover:text-white transition-colors">Officers</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-400">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/documentation" className="text-gray-300 hover:text-white transition-colors">Documentation</Link></li>
              <li><Link href="/resources" className="text-gray-300 hover:text-white transition-colors">Civic Resources</Link></li>
              <li><Link href="/events" className="text-gray-300 hover:text-white transition-colors">Events</Link></li>
              <li><Link href="/get-involved" className="text-gray-300 hover:text-white transition-colors">Get Involved</Link></li>
              <li><Link href="/donate" className="text-gray-300 hover:text-white transition-colors">Donate</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-400">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
                <span>info@floridaconferencelay.org</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
                <span>(850) 555-0100</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400" />
                <span>Pensacola, FL 32501<br />North Florida, USA</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="inline-block mt-4 bg-white/10 hover:bg-white/20 transition-colors text-white text-sm px-4 py-2 rounded-full"
            >
              Contact Us →
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Florida Conference Lay Organization — AME Church. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/constitution" className="hover:text-white transition-colors">Constitution</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/documentation" className="hover:text-white transition-colors">Documents</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
