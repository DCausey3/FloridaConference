import React, { useState } from 'react';
import { Mail, Phone, X } from 'lucide-react';

interface Officer {
  id: number;
  name: string;
  title: string;
  image: string;
  email: string;
  phone: string;
  bio: string;
}

const officers: Officer[] = [
  {
    id: 1,
    name: 'Dr. Patricia Williams',
    title: 'President',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    email: 'president@flconferencelay.org',
    phone: '(555) 123-4567',
    bio: 'Dr. Williams has served the AME Churches for over 20 years, bringing dedication and leadership to the Florida Conference Lay Organization.',
  },
  {
    id: 2,
    name: 'Rev. Michael Thompson',
    title: 'Vice President',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    email: 'vp@flconferencelay.org',
    phone: '(555) 234-5678',
    bio: 'Rev. Thompson is committed to strengthening the connection between clergy and laity throughout Florida.',
  },
  {
    id: 3,
    name: 'Sister Angela Davis',
    title: 'Secretary',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=400&fit=crop',
    email: 'secretary@flconferencelay.org',
    phone: '(555) 345-6789',
    bio: 'Sister Davis ensures all organizational records are maintained with precision and care.',
  },
  {
    id: 4,
    name: 'Deacon Robert Johnson',
    title: 'Treasurer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    email: 'treasurer@flconferencelay.org',
    phone: '(555) 456-7890',
    bio: 'Deacon Johnson brings financial expertise and stewardship to manage the organization\'s resources.',
  },
  {
    id: 5,
    name: 'Sister Maria Rodriguez',
    title: 'Chaplain',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    email: 'chaplain@flconferencelay.org',
    phone: '(555) 567-8901',
    bio: 'Sister Rodriguez provides spiritual guidance and support to all members of the organization.',
  },
  {
    id: 6,
    name: 'Brother James Anderson',
    title: 'Director of Outreach',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    email: 'outreach@flconferencelay.org',
    phone: '(555) 678-9012',
    bio: 'Brother Anderson leads community engagement and outreach initiatives across Florida.',
  },
];

export function Officers() {
  const [selectedOfficer, setSelectedOfficer] = useState<Officer | null>(null);

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl text-[#0B214A] mb-4">Our Leadership</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the dedicated officers serving the Florida Conference Lay Organization
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {officers.map((officer) => (
            <button
              key={officer.id}
              onClick={() => setSelectedOfficer(officer)}
              className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all group border border-gray-200 hover:border-[#D4AF37]"
            >
              <div className="aspect-square overflow-hidden bg-gray-200">
                <img
                  src={officer.image}
                  alt={officer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-[#0B214A] mb-1">{officer.name}</h3>
                <p className="text-[#4B2E83] font-semibold text-sm">{officer.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedOfficer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <button
                onClick={() => setSelectedOfficer(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors z-10"
              >
                <X className="w-6 h-6 text-[#0B214A]" />
              </button>
              
              <div className="aspect-[2/1] overflow-hidden bg-gradient-to-br from-[#0B214A] to-[#4B2E83]">
                <img
                  src={selectedOfficer.image}
                  alt={selectedOfficer.name}
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              
              <div className="p-8">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-[#0B214A] mb-2">{selectedOfficer.name}</h2>
                  <p className="text-xl text-[#4B2E83] font-semibold">{selectedOfficer.title}</p>
                </div>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {selectedOfficer.bio}
                </p>
                
                <div className="space-y-3 pt-6 border-t border-gray-200">
                  <a
                    href={`mailto:${selectedOfficer.email}`}
                    className="flex items-center gap-3 text-[#0B214A] hover:text-[#4B2E83] transition-colors"
                  >
                    <div className="w-10 h-10 bg-[#F5F5F5] rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span>{selectedOfficer.email}</span>
                  </a>
                  <a
                    href={`tel:${selectedOfficer.phone}`}
                    className="flex items-center gap-3 text-[#0B214A] hover:text-[#4B2E83] transition-colors"
                  >
                    <div className="w-10 h-10 bg-[#F5F5F5] rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span>{selectedOfficer.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
