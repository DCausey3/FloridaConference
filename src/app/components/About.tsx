import React from 'react';
import { Book, Users, Heart, Award } from 'lucide-react';

const timeline = [
  {
    year: '1816',
    title: 'AME Churches Founded',
    description: 'The African Methodist Episcopal Churches was founded in Philadelphia by Richard Allen, establishing the first independent Black denomination in the United States.',
    icon: Book,
  },
  {
    year: '1868',
    title: 'Florida Conference Established',
    description: 'The Florida Conference was organized, bringing the AME Churches ministry to communities throughout the state.',
    icon: Users,
  },
  {
    year: '1932',
    title: 'Lay Organization Formed',
    description: 'The Lay Organization was created to empower laity participation in church governance and ministry.',
    icon: Heart,
  },
  {
    year: '2026',
    title: 'Continuing the Legacy',
    description: 'Today, the Florida Conference Lay Organization continues to serve with excellence, reaching communities across the state.',
    icon: Award,
  },
];

const layRoles = [
  {
    title: 'Governance & Leadership',
    description: 'Lay members participate in church governance, serving on boards and committees to guide church decisions.',
    icon: '⚖️',
  },
  {
    title: 'Community Outreach',
    description: 'The Lay Organization leads service initiatives, connecting the church with community needs.',
    icon: '🤝',
  },
  {
    title: 'Education & Training',
    description: 'Providing workshops and resources to equip members for effective ministry and leadership.',
    icon: '📚',
  },
  {
    title: 'Spiritual Development',
    description: 'Fostering spiritual growth through prayer, study, and fellowship opportunities.',
    icon: '🙏',
  },
];

export function About() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-4xl lg:text-5xl text-[#0B214A] mb-4">About the AME Church & The Lay</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A rich heritage of faith, service, and empowerment spanning over two centuries
          </p>
        </div>

        {/* Timeline Section */}
        <div className="mb-32">
          <h2 className="text-3xl font-bold text-[#0B214A] text-center mb-16">Our History</h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#0B214A] via-[#4B2E83] to-[#D4AF37] hidden lg:block"></div>
            
            <div className="space-y-16">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`flex flex-col lg:flex-row gap-8 items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#D4AF37] hover:shadow-xl transition-all">
                      <div className={`inline-block bg-[#D4AF37] text-[#0B214A] px-4 py-2 rounded-full font-bold mb-4`}>
                        {item.year}
                      </div>
                      <h3 className="text-2xl font-bold text-[#0B214A] mb-3">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0B214A] to-[#4B2E83] rounded-full flex items-center justify-center border-4 border-white shadow-lg flex-shrink-0 z-10">
                    <item.icon className="w-8 h-8 text-[#D4AF37]" />
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden lg:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Role of the Lay Section */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Role of the Lay Organization</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The Lay Organization serves as the voice and hands of the laity, working alongside clergy to fulfill the church's mission
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {layRoles.map((role, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#D4AF37] hover:shadow-xl transition-all"
              >
                <div className="text-4xl mb-4">{role.icon}</div>
                <h3 className="text-xl font-bold text-[#0B214A] mb-3">{role.title}</h3>
                <p className="text-gray-600 leading-relaxed">{role.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20">
          <div className="bg-gradient-to-br from-[#0B214A] to-[#4B2E83] rounded-3xl p-12 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37] rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4AF37] rounded-full opacity-10 blur-3xl"></div>
            <div className="relative">
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl leading-relaxed max-w-4xl mx-auto opacity-95">
                To empower the laity of the Florida Conference to serve with purpose, dedication, and faith; 
                to strengthen the connection between church and community; and to advance the kingdom of God 
                through service, education, and spiritual development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
