import React, { useState } from 'react';
import { Calendar, MapPin, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: 'Conference' | 'Workshop' | 'Service' | 'Social';
}

const events: Event[] = [
  {
    id: 1,
    title: 'Annual Lay Conference',
    date: 'March 15, 2026',
    time: '9:00 AM - 5:00 PM',
    location: 'Miami Convention Center',
    description: 'Join us for our annual conference featuring workshops, speakers, and fellowship.',
    category: 'Conference',
  },
  {
    id: 2,
    title: 'Leadership Training Workshop',
    date: 'April 8, 2026',
    time: '10:00 AM - 2:00 PM',
    location: 'Orlando Regional Office',
    description: 'Develop your leadership skills and learn best practices for lay ministry.',
    category: 'Workshop',
  },
  {
    id: 3,
    title: 'Community Outreach Day',
    date: 'April 22, 2026',
    time: '8:00 AM - 12:00 PM',
    location: 'Various Locations Statewide',
    description: 'Serve our communities through various outreach initiatives.',
    category: 'Service',
  },
  {
    id: 4,
    title: 'Youth Empowerment Summit',
    date: 'May 6, 2026',
    time: '1:00 PM - 6:00 PM',
    location: 'Tampa Youth Center',
    description: 'Engaging young people in lay ministry and leadership development.',
    category: 'Conference',
  },
  {
    id: 5,
    title: 'Spring Fellowship Dinner',
    date: 'May 20, 2026',
    time: '6:00 PM - 9:00 PM',
    location: 'Jacksonville Banquet Hall',
    description: 'An evening of fellowship, celebration, and community building.',
    category: 'Social',
  },
  {
    id: 6,
    title: 'Prayer & Meditation Retreat',
    date: 'June 10, 2026',
    time: 'All Day',
    location: 'Gainesville Retreat Center',
    description: 'A day of spiritual renewal, prayer, and meditation.',
    category: 'Service',
  },
];

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function Events() {
  const [currentMonth, setCurrentMonth] = useState(2); // March (0-indexed)
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Conference', 'Workshop', 'Service', 'Social'];

  const filteredEvents = events.filter(event => 
    selectedCategory === 'All' || event.category === selectedCategory
  );

  const categoryColors: Record<string, string> = {
    Conference: 'bg-[#0B214A] text-white',
    Workshop: 'bg-[#4B2E83] text-white',
    Service: 'bg-[#D4AF37] text-[#0B214A]',
    Social: 'bg-[#F5F5F5] text-[#0B214A]',
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl text-[#0B214A] mb-4">Upcoming Events</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join us for conferences, workshops, and community gatherings throughout the year
          </p>
        </div>

        {/* Month Selector */}
        <div className="bg-white rounded-2xl p-6 mb-12 border border-gray-200">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentMonth((prev) => (prev > 0 ? prev - 1 : 11))}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-[#0B214A]" />
            </button>
            
            <div className="flex items-center gap-3">
              <Calendar className="w-6 h-6 text-[#D4AF37]" />
              <h2 className="text-2xl font-bold text-[#0B214A]">{months[currentMonth]} 2026</h2>
            </div>
            
            <button
              onClick={() => setCurrentMonth((prev) => (prev < 11 ? prev + 1 : 0))}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-[#0B214A]" />
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                selectedCategory === category
                  ? 'bg-[#0B214A] text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-[#D4AF37]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-[#D4AF37] hover:shadow-xl transition-all group"
            >
              {/* Date Badge */}
              <div className="bg-gradient-to-br from-[#0B214A] to-[#4B2E83] p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37] rounded-full opacity-20 blur-2xl"></div>
                <div className="relative">
                  <div className="text-sm font-semibold opacity-90 mb-1">EVENT</div>
                  <div className="text-2xl font-bold">{event.date.split(',')[0]}</div>
                  <div className="text-sm opacity-90">{event.date.split(',')[1]}</div>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[event.category]}`}>
                    {event.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0B214A] mb-3 group-hover:text-[#4B2E83] transition-colors">
                  {event.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {event.description}
                </p>

                <div className="space-y-2 text-sm text-gray-600 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#D4AF37]" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <button className="w-full bg-[#F5F5F5] text-[#0B214A] py-3 rounded-xl font-semibold hover:bg-[#D4AF37] hover:text-[#0B214A] transition-colors">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
