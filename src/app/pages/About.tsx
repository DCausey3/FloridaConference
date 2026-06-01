"use client";
import { Book, Users, Heart, Award, Church, HandHeart } from 'lucide-react';

const timelineEvents = [
  {
    year: '1787',
    title: 'AME Churches Founded',
    description: 'Richard Allen and Absalom Jones lead the establishment of the African Methodist Episcopal Churches in Philadelphia.',
  },
  {
    year: '1816',
    title: 'First General Conference',
    description: 'The AME Churches holds its first General Conference, officially organizing the denomination.',
  },
  {
    year: '1865',
    title: 'Post-Civil War Expansion',
    description: 'The AME Churches expands rapidly throughout the South, establishing churches and schools.',
  },
  {
    year: '1920',
    title: 'Lay Organization Established',
    description: 'The Lay Organization is formally established as the right arm of the church.',
  },
  {
    year: '1975',
    title: 'Florida Conference Lay Organized',
    description: 'The Florida Conference Lay Organization is officially chartered.',
  },
  {
    year: '2026',
    title: 'Continuing the Legacy',
    description: 'Serving communities across Florida with renewed commitment and vision.',
  },
];

const layRoles = [
  {
    icon: Users,
    title: 'Leadership Support',
    description: 'Working alongside clergy to strengthen church administration and governance.',
  },
  {
    icon: HandHeart,
    title: 'Community Outreach',
    description: 'Engaging in missions, service projects, and social justice initiatives.',
  },
  {
    icon: Book,
    title: 'Christian Education',
    description: 'Promoting spiritual growth through Bible study, workshops, and training programs.',
  },
  {
    icon: Heart,
    title: 'Stewardship',
    description: 'Encouraging faithful giving and responsible management of church resources.',
  },
  {
    icon: Award,
    title: 'Leadership Development',
    description: 'Identifying and mentoring emerging leaders within the church.',
  },
  {
    icon: Church,
    title: 'Churches Unity',
    description: 'Building connections between congregations and fostering fellowship.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#0B214A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">About the AME Church & The Lay</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            A rich heritage of faith, service, and empowerment
          </p>
        </div>
      </section>

      {/* AME Churches Overview */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#0B214A] mb-6">The African Methodist Episcopal Church</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                The African Methodist Episcopal Church was born out of protest against racial discrimination in the church. In 1787, Richard Allen and other African Americans walked out of St. George's Methodist Episcopal Church in Philadelphia due to racial segregation during worship.
              </p>
              <p>
                From this act of courage, the AME Church emerged as the first independent Protestant denomination founded by African Americans. Today, the AME Church stands as a testament to faith, resilience, and the ongoing pursuit of justice and equality.
              </p>
              <p>
                With over 2.5 million members worldwide, the AME Church continues its mission to minister to the spiritual, intellectual, physical, emotional, and environmental needs of all people.
              </p>
            </div>
          </div>
          <div className="bg-[#F5F5F5] rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-[#0B214A] mb-6">Our Motto & Mission</h3>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border-l-4 border-[#D4AF37]">
                <p className="text-lg font-semibold text-[#4B2E83] mb-2">Motto</p>
                <p className="text-gray-700 italic">"God Our Father, Christ Our Redeemer, the Holy Spirit Our Comforter, Humankind Our Family"</p>
              </div>
              <div className="bg-white rounded-xl p-6 border-l-4 border-[#4B2E83]">
                <p className="text-lg font-semibold text-[#4B2E83] mb-2">Mission</p>
                <p className="text-gray-700">To minister to the spiritual, intellectual, physical, emotional, and environmental needs of all people by spreading Christ's liberating gospel through word and deed.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-[#0B214A] mb-4 text-center">Our History</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            From our founding to the present day, a journey of faith and service
          </p>
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-[#D4AF37]"></div>
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow">
                      <div className="text-3xl font-bold text-[#D4AF37] mb-2">{event.year}</div>
                      <h3 className="text-xl font-bold text-[#0B214A] mb-2">{event.title}</h3>
                      <p className="text-gray-700">{event.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:block w-8 h-8 rounded-full bg-[#D4AF37] border-4 border-white shadow-lg z-10"></div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Role of the Lay Organization */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#0B214A] mb-4">The Role of the Lay Organization</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The Lay Organization serves as the right arm of the church, empowering members to actively participate in the life and mission of the AME Church.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {layRoles.map((role, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-[#D4AF37] transition-all hover:shadow-lg group"
            >
              <div className="bg-gradient-to-br from-[#0B214A] to-[#4B2E83] w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <role.icon className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <h3 className="text-xl font-bold text-[#0B214A] mb-3">{role.title}</h3>
              <p className="text-gray-700 leading-relaxed">{role.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-[#4B2E83] to-[#0B214A] py-20">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Join Us in Service</h2>
          <p className="text-xl text-gray-200 mb-8">
            Be part of a legacy of faith, service, and empowerment. Connect with the Florida Conference Lay Organization today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:info@floridaconferencelay.org"
              className="bg-[#D4AF37] text-[#0B214A] px-8 py-3.5 rounded-full font-bold hover:bg-[#c49d2e] transition-colors"
            >
              Contact Us
            </a>
            <a
              href="/events"
              className="bg-white/10 backdrop-blur border-2 border-white/30 text-white px-8 py-3.5 rounded-full font-bold hover:bg-white/20 transition-colors"
            >
              Upcoming Events
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}