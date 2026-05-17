'use client';
import { useState } from 'react';
import { Mail, Phone, X } from 'lucide-react';

interface Officer {
  id: number;
  name: string;
  title: string;
  image: string;
  email: string;
  phone: string;
  bio: string;
  isVacant?: boolean;
}

const officers: Officer[] = [
  {
    id: 1,
    name: 'Donald Russell',
    title: 'President',
    image: 'https://images.unsplash.com/photo-1586232903296-47592d0438af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMHByb2Zlc3Npb25hbCUyMGxlYWRlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDAzODE4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'president@floridaconferencelay.org',
    phone: '(555) 123-4567',
    bio: 'Donald Russell serves as President of the Florida Conference Lay Organization, bringing dedicated leadership and commitment to empowering lay members throughout the 11th Episcopal District.',
  },
  {
    id: 2,
    name: 'TBD',
    title: '1st Vice President',
    image: 'https://images.unsplash.com/photo-1770363757711-aa4db84d308d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwZXhlY3V0aXZlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MDM4MTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'vp1@floridaconferencelay.org',
    phone: '(555) 234-5678',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 3,
    name: 'Vacant',
    title: '2nd Vice President',
    image: 'https://images.unsplash.com/photo-1769636930016-5d9f0ca653aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWwlMjBzbWlsaW5nfGVufDF8fHx8MTc3NDAzODE4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'vp2@floridaconferencelay.org',
    phone: '(555) 345-6789',
    bio: 'This position is currently vacant. If you are interested in serving, please contact our organization.',
    isVacant: true,
  },
  {
    id: 4,
    name: 'TBD',
    title: '3rd Vice President',
    image: 'https://images.unsplash.com/photo-1686354714854-88af03979e2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNodXJjaCUyMGxlYWRlciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzQwMzgxODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'vp3@floridaconferencelay.org',
    phone: '(555) 456-7890',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 5,
    name: 'TBD',
    title: 'Recording Secretary',
    image: 'https://images.unsplash.com/photo-1666830029618-8babbd75ee44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwc2VjcmV0YXJ5JTIwcHJvZmVzc2lvbmFsJTIwb2ZmaWNlfGVufDF8fHx8MTc3NDAzODE4OHww&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'recording@floridaconferencelay.org',
    phone: '(555) 567-8901',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 6,
    name: 'TBD',
    title: 'Corresponding Secretary',
    image: 'https://images.unsplash.com/photo-1770784829203-60c3316edb69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwZmluYW5jaWFsJTIwcHJvZmVzc2lvbmFsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzc0MDM4MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'corresponding@floridaconferencelay.org',
    phone: '(555) 678-9012',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 7,
    name: 'Vacant',
    title: 'Treasurer',
    image: 'https://images.unsplash.com/photo-1649029569294-6b7e6773c119?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwY2hhcGxhaW4lMjBzcGlyaXR1YWwlMjBsZWFkZXJ8ZW58MXx8fHwxNzc0MDM4MTg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'treasurer@floridaconferencelay.org',
    phone: '(555) 789-0123',
    bio: 'This position is currently vacant. If you are interested in serving, please contact our organization.',
    isVacant: true,
  },
  {
    id: 8,
    name: 'TBD',
    title: 'Financial Secretary',
    image: 'https://images.unsplash.com/photo-1762505464553-1f4eb1578f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwY29ycG9yYXRlJTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0MDM4MTkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'financial@floridaconferencelay.org',
    phone: '(555) 890-1234',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 9,
    name: 'TBD',
    title: 'Chaplain',
    image: 'https://images.unsplash.com/photo-1663064662504-d124b76847a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwaGlzdG9yaWFuJTIwZWR1Y2F0b3IlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MDM4MTkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'chaplain@floridaconferencelay.org',
    phone: '(555) 901-2345',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 10,
    name: 'TBD',
    title: 'Parliamentarian',
    image: 'https://images.unsplash.com/photo-1624499843552-7347d9f6d285?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwYWN0aXZpdGllcyUyMGRpcmVjdG9yJTIwY29tbXVuaXR5JTIwbGVhZGVyfGVufDF8fHx8MTc3NDAzODE5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'parliamentarian@floridaconferencelay.org',
    phone: '(555) 012-3456',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 11,
    name: 'TBD',
    title: 'Historiographer',
    image: 'https://images.unsplash.com/photo-1650066700216-5c2d4275043d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwY29tbXVuaXR5JTIwbGVhZGVyJTIwbm9ucHJvZml0fGVufDF8fHx8MTc3NDAzODE5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'historiographer@floridaconferencelay.org',
    phone: '(555) 123-4567',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 12,
    name: 'TBD',
    title: 'Director of Lay Activities',
    image: 'https://images.unsplash.com/photo-1604783020105-a1c1a856a55d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHlvdW5nJTIwYWR1cHQlMjBwcm9mZXNzaW9uYWwlMjBsZWFkZXJ8ZW58MXx8fHwxNzc0MDM4MTkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'activities@floridaconferencelay.org',
    phone: '(555) 234-5678',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 13,
    name: 'Vacant',
    title: 'Director of Public Relations',
    image: 'https://images.unsplash.com/photo-1653669486397-b802144ae64a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwcmVnaXN0cmFyJTIwYWRtaW5pc3RyYXRvciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzQwMzgxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'publicrelations@floridaconferencelay.org',
    phone: '(555) 345-6789',
    bio: 'This position is currently vacant. If you are interested in serving, please contact our organization.',
    isVacant: true,
  },
  {
    id: 14,
    name: 'TBD',
    title: 'Director of Lay Benevolent',
    image: 'https://images.unsplash.com/photo-1770363757711-aa4db84d308d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwZXhlY3V0aXZlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc0MDM4MTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'benevolent@floridaconferencelay.org',
    phone: '(555) 456-7890',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 15,
    name: 'TBD',
    title: 'Young Adult Representative',
    image: 'https://images.unsplash.com/photo-1769636930016-5d9f0ca653aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMHdvbWFuJTIwYnVzaW5lc3MlMjBwcm9mZXNzaW9uYWwlMjBzbWlsaW5nfGVufDF8fHx8MTc3NDAzODE4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'youngadult@floridaconferencelay.org',
    phone: '(555) 567-8901',
    bio: 'Information about this officer will be available soon.',
  },
  {
    id: 16,
    name: 'TBD',
    title: 'Registrar',
    image: 'https://images.unsplash.com/photo-1686354714854-88af03979e2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCbGFjayUyMG1hbiUyMGNodXJjaCUyMGxlYWRlciUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzQwMzgxODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'registrar@floridaconferencelay.org',
    phone: '(555) 678-9012',
    bio: 'Information about this officer will be available soon.',
  },
];

export default function Officers() {
  const [selectedOfficer, setSelectedOfficer] = useState<Officer | null>(null);

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <section className="bg-[#0B214A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">Our Officers</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            Meet the dedicated leaders serving the Florida Conference Lay Organization
          </p>
        </div>
      </section>

      {/* Officers Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {officers.map((officer) => (
            <div
              key={officer.id}
              onClick={() => setSelectedOfficer(officer)}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-1"
            >
              <div className="aspect-square overflow-hidden bg-gray-200">
                <img
                  src={officer.image}
                  alt={officer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0B214A] mb-1">{officer.name}</h3>
                <p className="text-gray-600 font-medium mb-4">{officer.title}</p>
                <div className="text-sm text-[#0B214A] font-medium">
                  Click to view details →
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal */}
      {selectedOfficer && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedOfficer(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedOfficer(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
              <div className="aspect-[2/1] bg-gray-200 overflow-hidden">
                <img
                  src={selectedOfficer.image}
                  alt={selectedOfficer.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-[#0B214A] mb-2">
                {selectedOfficer.name}
              </h2>
              <p className="text-xl text-gray-600 font-medium mb-6">
                {selectedOfficer.title}
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                {selectedOfficer.bio}
              </p>
              <div className="space-y-3 border-t border-gray-200 pt-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail className="w-5 h-5 text-[#0B214A]" />
                  <a
                    href={`mailto:${selectedOfficer.email}`}
                    className="hover:text-[#0B214A] transition-colors"
                  >
                    {selectedOfficer.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Phone className="w-5 h-5 text-[#0B214A]" />
                  <a
                    href={`tel:${selectedOfficer.phone}`}
                    className="hover:text-[#0B214A] transition-colors"
                  >
                    {selectedOfficer.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}