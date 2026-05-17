'use client';
import { useState } from 'react';
import { MapPin, Phone, Mail, Search, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

interface Church {
  id: number;
  name: string;
  city: string;
  county: string;
  address: string;
  phone: string;
  email: string;
  pastor: string;
}

const churches: Church[] = [
  // Escambia County
  {
    id: 1,
    name: 'Bethel AME Church',
    city: 'Pensacola',
    county: 'Escambia',
    address: '1234 W Garden Street, Pensacola, FL 32501',
    phone: '(850) 555-0101',
    email: 'bethel@amepensacola.org',
    pastor: 'Rev. Dr. James Thompson',
  },
  {
    id: 2,
    name: 'St. Paul AME Church',
    city: 'Pensacola',
    county: 'Escambia',
    address: '456 N Palafox Street, Pensacola, FL 32502',
    phone: '(850) 555-0102',
    email: 'stpaul@amepensacola.org',
    pastor: 'Rev. Patricia Williams',
  },
  // Santa Rosa County
  {
    id: 3,
    name: 'Mount Zion AME Church',
    city: 'Milton',
    county: 'Santa Rosa',
    address: '789 Stewart Street, Milton, FL 32570',
    phone: '(850) 555-0201',
    email: 'mtzion@amemilton.org',
    pastor: 'Rev. Michael Davis',
  },
  // Okaloosa County
  {
    id: 4,
    name: 'Allen Chapel AME Church',
    city: 'Fort Walton Beach',
    county: 'Okaloosa',
    address: '321 Racetrack Road NE, Fort Walton Beach, FL 32547',
    phone: '(850) 555-0301',
    email: 'allenchapel@amefwb.org',
    pastor: 'Rev. Sarah Johnson',
  },
  {
    id: 5,
    name: 'Greater Mount Olive AME',
    city: 'Crestview',
    county: 'Okaloosa',
    address: '567 Martin Luther King Jr. Ave, Crestview, FL 32536',
    phone: '(850) 555-0302',
    email: 'greatermtolive@amecrestview.org',
    pastor: 'Rev. Robert Martinez',
  },
  // Walton County
  {
    id: 6,
    name: 'First AME Church',
    city: 'DeFuniak Springs',
    county: 'Walton',
    address: '890 Live Oak Avenue, DeFuniak Springs, FL 32435',
    phone: '(850) 555-0401',
    email: 'first@amedefuniak.org',
    pastor: 'Rev. Gloria Anderson',
  },
  // Jackson County
  {
    id: 7,
    name: 'Trinity AME Church',
    city: 'Marianna',
    county: 'Jackson',
    address: '234 Jefferson Street, Marianna, FL 32446',
    phone: '(850) 555-0501',
    email: 'trinity@amemarianna.org',
    pastor: 'Rev. David Brown',
  },
  // Gadsden County
  {
    id: 8,
    name: 'St. James AME Church',
    city: 'Quincy',
    county: 'Gadsden',
    address: '678 W Washington Street, Quincy, FL 32351',
    phone: '(850) 555-0601',
    email: 'stjames@amequincy.org',
    pastor: 'Rev. Lisa Walker',
  },
  {
    id: 9,
    name: 'Mount Moriah AME Church',
    city: 'Havana',
    county: 'Gadsden',
    address: '345 E 7th Avenue, Havana, FL 32333',
    phone: '(850) 555-0602',
    email: 'mtmoriah@amehavana.org',
    pastor: 'Rev. Thomas Green',
  },
  // Leon County
  {
    id: 10,
    name: 'Bethel Missionary Baptist AME',
    city: 'Tallahassee',
    county: 'Leon',
    address: '567 S Adams Street, Tallahassee, FL 32301',
    phone: '(850) 555-0701',
    email: 'bethel@ametallahassee.org',
    pastor: 'Rev. Dr. Margaret Harris',
  },
  {
    id: 11,
    name: 'Greater Fellowship AME',
    city: 'Tallahassee',
    county: 'Leon',
    address: '890 Old Bainbridge Road, Tallahassee, FL 32303',
    phone: '(850) 555-0702',
    email: 'fellowship@ametallahassee.org',
    pastor: 'Rev. Charles Washington',
  },
  // Madison County
  {
    id: 12,
    name: 'New Hope AME Church',
    city: 'Madison',
    county: 'Madison',
    address: '123 SW Range Avenue, Madison, FL 32340',
    phone: '(850) 555-0801',
    email: 'newhope@amemadison.org',
    pastor: 'Rev. Jennifer Collins',
  },
];

const counties = ['All', 'Escambia', 'Santa Rosa', 'Okaloosa', 'Walton', 'Holmes', 'Washington', 'Jackson', 'Gadsden', 'Leon', 'Madison'];

export default function Churches() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCounty, setSelectedCounty] = useState('All');
  const [expandedCounty, setExpandedCounty] = useState<string | null>(null);

  const filteredChurches = churches.filter((church) => {
    const matchesSearch =
      church.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      church.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      church.county.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCounty = selectedCounty === 'All' || church.county === selectedCounty;
    return matchesSearch && matchesCounty;
  });

  // Group churches by county
  const churchesByCounty = counties.slice(1).reduce((acc, county) => {
    acc[county] = churches.filter(church => church.county === county);
    return acc;
  }, {} as Record<string, Church[]>);

  const toggleCounty = (county: string) => {
    setExpandedCounty(expandedCounty === county ? null : county);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <section className="bg-[#0B214A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">AME Churches of the Florida Conference</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            Connecting communities across North Florida through faith and fellowship
          </p>
        </div>
      </section>

      {/* Region Overview */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-[#0B214A] mb-4">Region Overview</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              The Florida Conference Lay Organization serves AME churches throughout <strong>North Florida</strong>, spanning from Escambia County in the west to Madison County in the east. Our conference is part of the <strong>11th Episcopal District</strong> of the African Methodist Episcopal Church.
            </p>
            <p>
              We encompass <strong>10 counties</strong> across the Florida Panhandle region, bringing together diverse communities united in faith, service, and fellowship. Our mission is to support lay members, strengthen local churches, and coordinate district-wide initiatives that advance the kingdom of God.
            </p>
          </div>
          
          <div className="mt-6 bg-[#F5F5F5] rounded-xl p-6">
            <h3 className="font-bold text-[#0B214A] mb-3">Conference Boundaries:</h3>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-2 text-gray-700">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Escambia County</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Santa Rosa County</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Okaloosa County</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Walton County</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Holmes County</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Washington County</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Jackson County</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Gadsden County</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Leon County</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0B214A]"></div>
                <span>Madison County</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-[#0B214A] mb-6">Church Directory</h2>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by church name, city, or county..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0B214A] focus:outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Filter by County</label>
              <div className="flex flex-wrap gap-2">
                {counties.map((county) => (
                  <button
                    key={county}
                    onClick={() => setSelectedCounty(county)}
                    className={`px-4 py-2 rounded-xl font-medium transition-colors text-sm ${
                      selectedCounty === county
                        ? 'bg-[#0B214A] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {county}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-[#0B214A]">{filteredChurches.length}</span> of{' '}
            <span className="font-semibold text-[#0B214A]">{churches.length}</span> churches
          </p>
        </div>

        {/* Churches Grid View */}
        {selectedCounty !== 'All' && (
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {filteredChurches.map((church) => (
              <div
                key={church.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 border-2 border-transparent hover:border-[#0B214A]"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B214A] mb-1">{church.name}</h3>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-[#F5F5F5] text-[#0B214A]">
                      {church.county} County
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3 text-gray-700">
                    <MapPin className="w-5 h-5 text-[#0B214A] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{church.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Phone className="w-5 h-5 text-[#0B214A] flex-shrink-0" />
                    <a href={`tel:${church.phone}`} className="text-sm hover:text-[#0B214A] transition-colors">
                      {church.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <Mail className="w-5 h-5 text-[#0B214A] flex-shrink-0" />
                    <a href={`mailto:${church.email}`} className="text-sm hover:text-[#0B214A] transition-colors">
                      {church.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-600 mb-1">Pastor</p>
                  <p className="font-semibold text-[#0B214A]">{church.pastor}</p>
                </div>

                <button className="mt-4 w-full bg-[#F5F5F5] text-[#0B214A] py-2.5 rounded-xl font-medium hover:bg-[#0B214A] hover:text-white transition-colors flex items-center justify-center gap-2">
                  View Details
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* County-Based Accordion View */}
        {selectedCounty === 'All' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#0B214A] mb-6">Churches by County</h2>
            
            {counties.slice(1).map((county) => {
              const countyChurches = churchesByCounty[county] || [];
              const isExpanded = expandedCounty === county;
              
              return (
                <div key={county} className="bg-white rounded-2xl shadow-md overflow-hidden">
                  <button
                    onClick={() => toggleCounty(county)}
                    className="w-full px-8 py-6 flex items-center justify-between hover:bg-[#F5F5F5] transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <h3 className="text-xl font-bold text-[#0B214A]">{county} County</h3>
                      <span className="text-sm text-gray-600">
                        ({countyChurches.length} {countyChurches.length === 1 ? 'church' : 'churches'})
                      </span>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-6 h-6 text-[#0B214A]" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-[#0B214A]" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-8 pb-6 space-y-6">
                      {countyChurches.map((church) => (
                        <div
                          key={church.id}
                          className="border-t border-gray-200 pt-6"
                        >
                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-lg font-bold text-[#0B214A] mb-3">{church.name}</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex items-start gap-2 text-gray-700">
                                  <MapPin className="w-4 h-4 text-[#0B214A] flex-shrink-0 mt-0.5" />
                                  <span>{church.address}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-700">
                                  <Phone className="w-4 h-4 text-[#0B214A] flex-shrink-0" />
                                  <a href={`tel:${church.phone}`} className="hover:text-[#0B214A] transition-colors">
                                    {church.phone}
                                  </a>
                                </div>
                                <div className="flex items-center gap-2 text-gray-700">
                                  <Mail className="w-4 h-4 text-[#0B214A] flex-shrink-0" />
                                  <a href={`mailto:${church.email}`} className="hover:text-[#0B214A] transition-colors">
                                    {church.email}
                                  </a>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col justify-between">
                              <div>
                                <p className="text-sm text-gray-600 mb-1">Pastor</p>
                                <p className="font-semibold text-[#0B214A] mb-4">{church.pastor}</p>
                              </div>
                              <button className="w-full bg-[#0B214A] text-white py-2.5 rounded-xl font-medium hover:bg-[#1a3a6b] transition-colors flex items-center justify-center gap-2">
                                View Details
                                <ExternalLink className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {filteredChurches.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-600">No churches found matching your search</p>
            <p className="text-sm text-gray-500 mt-2">Try adjusting your filters or search terms</p>
          </div>
        )}
      </section>
    </div>
  );
}
