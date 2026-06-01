'use client';
import { useState } from 'react';
import { Calendar, MapPin, Clock, Users, ChevronLeft, ChevronRight } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  attendees: number;
  category: 'conference' | 'outreach' | 'meeting' | 'workshop';
}

const events: Event[] = [
  {
    id: 1,
    title: 'Quarterly Leadership Meeting',
    date: '2026-02-15',
    time: '10:00 AM - 2:00 PM',
    location: 'Bethel AME Churches, Miami, FL',
    description: 'Quarterly meeting for all lay organization officers and committee chairs to discuss strategic initiatives and upcoming events.',
    attendees: 45,
    category: 'meeting',
  },
  {
    id: 2,
    title: 'Annual Lay Conference',
    date: '2026-03-08',
    time: '9:00 AM - 5:00 PM',
    location: 'Convention Center, Orlando, FL',
    description: 'Our flagship annual event featuring keynote speakers, workshops, and fellowship opportunities for lay members across Florida.',
    attendees: 250,
    category: 'conference',
  },
  {
    id: 3,
    title: 'Community Outreach Day',
    date: '2026-04-20',
    time: '8:00 AM - 4:00 PM',
    location: 'Edward Waters University, Jacksonville, FL',
    description: 'Join us for a day of service in the community including food distribution, health screenings, and youth mentorship activities.',
    attendees: 120,
    category: 'outreach',
  },
  {
    id: 4,
    title: 'Financial Stewardship Workshop',
    date: '2026-05-12',
    time: '6:00 PM - 8:30 PM',
    location: 'Virtual Event (Zoom)',
    description: 'Learn practical strategies for church financial management, budgeting, and stewardship best practices.',
    attendees: 75,
    category: 'workshop',
  },
  {
    id: 5,
    title: 'Youth Leadership Summit',
    date: '2026-06-18',
    time: '1:00 PM - 6:00 PM',
    location: 'Allen Chapel AME, Tampa, FL',
    description: 'Empowering the next generation of lay leaders through interactive sessions, mentorship, and skill-building activities.',
    attendees: 90,
    category: 'conference',
  },
  {
    id: 6,
    title: 'Mid-Year Officers Retreat',
    date: '2026-07-25',
    time: 'All Day',
    location: 'Retreat Center, Tallahassee, FL',
    description: 'Two-day retreat for officers focused on spiritual renewal, team building, and strategic planning for the second half of the year.',
    attendees: 30,
    category: 'meeting',
  },
];

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function Events() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear] = useState(2026);

  const categoryColors = {
    conference: 'bg-[#0B214A] text-white',
    outreach: 'bg-gray-600 text-white',
    meeting: 'bg-[#0B214A] text-white',
    workshop: 'bg-gray-600 text-white',
  };

  const filteredEvents = events.filter((event) => {
    const eventDate = new Date(event.date);
    return eventDate.getMonth() === currentMonth;
  });

  const nextMonth = () => {
    setCurrentMonth((prev) => (prev + 1) % 12);
  };

  const prevMonth = () => {
    setCurrentMonth((prev) => (prev - 1 + 12) % 12);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <section className="bg-[#0B214A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">Events & Activities</h1>
          <p className="text-xl text-gray-200 max-w-3xl">
            Stay connected with our community through conferences, workshops, and fellowship events
          </p>
        </div>
      </section>

      {/* Calendar Navigation */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
          <div className="flex items-center justify-between">
            <button
              onClick={prevMonth}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-[#0B214A]" />
            </button>
            <h2 className="text-3xl font-bold text-[#0B214A]">
              {months[currentMonth]} {currentYear}
            </h2>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-[#0B214A]" />
            </button>
          </div>
        </div>

        {/* Events List */}
        {filteredEvents.length > 0 ? (
          <div className="space-y-6">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Date Badge */}
                  <div className="bg-[#0B214A] text-white p-8 flex flex-col items-center justify-center min-w-[160px]">
                    <div className="text-5xl font-bold">
                      {new Date(event.date).getDate()}
                    </div>
                    <div className="text-xl uppercase tracking-wide mt-1">
                      {months[new Date(event.date).getMonth()].substring(0, 3)}
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="flex-1 p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-[#0B214A] mb-2 group-hover:text-gray-600 transition-colors">
                          {event.title}
                        </h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${categoryColors[event.category]}`}>
                          {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-700 leading-relaxed mb-6">
                      {event.description}
                    </p>

                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-5 h-5 text-[#0B214A]" />
                        <span className="text-sm">{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-5 h-5 text-[#0B214A]" />
                        <span className="text-sm">{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-5 h-5 text-[#0B214A]" />
                        <span className="text-sm">{event.attendees} Expected Attendees</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button className="bg-[#0B214A] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#1a3a6b] transition-colors">
                        Register
                      </button>
                      <button className="border-2 border-[#0B214A] text-[#0B214A] px-6 py-2.5 rounded-full font-medium hover:bg-[#0B214A] hover:text-white transition-colors">
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-600">No events scheduled for {months[currentMonth]}</p>
            <p className="text-sm text-gray-500 mt-2">Check other months for upcoming events</p>
          </div>
        )}
      </section>
    </div>
  );
}