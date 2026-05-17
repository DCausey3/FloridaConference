"use client";
import Link from 'next/link';
import {
  HandHeart,
  Calendar,
  Users,
  Heart,
  BookOpen,
  ChevronRight,
  Star,
  Church,
  Megaphone,
  Globe,
} from 'lucide-react';

const opportunities = [
  {
    icon: Users,
    category: 'Leadership',
    title: 'Become a Lay Leader',
    description:
      'Serve on committees, run for an officer position, or volunteer as a committee chair. The Lay Organization runs on the dedication of its members.',
    action: 'Learn More',
    href: '/about/lay-mission',
    featured: true,
  },
  {
    icon: HandHeart,
    category: 'Volunteer',
    title: 'Community Service Volunteer',
    description:
      'Join our hands-on service initiatives including food drives, school supply collections, health fairs, and neighborhood clean-up projects.',
    action: 'Sign Up',
    href: '/contact',
    featured: false,
  },
  {
    icon: Calendar,
    category: 'Events',
    title: 'Host or Help at Events',
    description:
      'Volunteer at our quarterly meetings, annual conference, and special events. We need hospitality teams, ushers, media volunteers, and more.',
    action: 'View Events',
    href: '/events',
    featured: false,
  },
  {
    icon: BookOpen,
    category: 'Education',
    title: 'Christian Education Ministry',
    description:
      'Lead a Bible study group, facilitate a workshop, or support Sunday school programs within your local congregation.',
    action: 'Get Involved',
    href: '/contact',
    featured: false,
  },
  {
    icon: Megaphone,
    category: 'Outreach',
    title: 'Civic Engagement Team',
    description:
      'Help organize voter registration drives, civic education workshops, and community advocacy efforts across North Florida.',
    action: 'Join the Team',
    href: '/contact',
    featured: false,
  },
  {
    icon: Globe,
    category: 'Missions',
    title: 'Missions & Community Outreach',
    description:
      'Participate in local and regional mission projects that address hunger, poverty, education disparities, and healthcare access.',
    action: 'Learn More',
    href: '/contact',
    featured: false,
  },
];

const programs = [
  {
    title: 'Annual Lay Conference',
    description: 'Our signature yearly gathering for all lay members across the Florida Conference.',
    icon: Church,
    date: 'November 2026',
  },
  {
    title: 'Leadership Training Weekend',
    description: 'Two-day intensive training for committee leaders and officers.',
    icon: Star,
    date: 'April 2026',
  },
  {
    title: 'Youth Empowerment Summit',
    description: 'A full day of workshops and mentoring designed for young church members.',
    icon: Users,
    date: 'June 2026',
  },
  {
    title: 'Community Health Fair',
    description: 'Free health screenings, resources, and wellness education for the community.',
    icon: Heart,
    date: 'August 2026',
  },
];

const donationTiers = [
  {
    amount: '$25',
    label: 'Supporter',
    description: 'Covers printing and materials for one educational workshop.',
    color: 'border-gray-200',
  },
  {
    amount: '$100',
    label: 'Friend',
    description: 'Helps fund a community outreach event or school supply drive.',
    color: 'border-gray-200',
  },
  {
    amount: '$250',
    label: 'Partner',
    description: 'Sponsors one student scholarship application process.',
    color: 'border-[#0B214A] bg-[#0B214A]/5',
    featured: true,
  },
  {
    amount: '$500+',
    label: 'Champion',
    description: 'Fully funds a scholarship award or major community program.',
    color: 'border-gray-200',
  },
];

export default function GetInvolved() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#0B214A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Get Involved</span>
          </div>
          <h1 className="text-5xl mb-5 max-w-2xl">Get Involved with the Lay Organization</h1>
          <p className="text-xl text-gray-200 max-w-3xl leading-relaxed">
            Whether through volunteering, attending events, or giving, every act of engagement
            strengthens the mission of the Florida Conference Lay Organization.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              href="/contact"
              className="bg-white text-[#0B214A] px-8 py-3.5 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Get in hreguch
            </Link>
            <Link
              href="/events"
              className="bg-white/10 border border-white/30 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/20 transition-colors"
            >
              Upcoming Events
            </Link>
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl text-[#0B214A] mb-4">Ways to Get Involved</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find the right opportunity to use your gifts and passions in service of the church and community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((opp, i) => (
            <div
              key={i}
              className={`rounded-2xl p-7 border transition-all hover:shadow-lg group ${
                opp.featured
                  ? 'bg-[#0B214A] text-white border-[#0B214A]'
                  : 'bg-white border-gray-200 hover:border-[#0B214A]/20'
              }`}
            >
              <span
                className={`text-xs font-semibold uppercase tracking-widest mb-3 block ${
                  opp.featured ? 'text-white/60' : 'text-[#0B214A]/60'
                }`}
              >
                {opp.category}
              </span>
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  opp.featured ? 'bg-white/20' : 'bg-[#0B214A]/10'
                }`}
              >
                <opp.icon className={`w-6 h-6 ${opp.featured ? 'text-white' : 'text-[#0B214A]'}`} />
              </div>
              <h3
                className={`font-semibold text-lg mb-2 ${
                  opp.featured ? 'text-white' : 'text-[#0B214A]'
                }`}
              >
                {opp.title}
              </h3>
              <p
                className={`text-sm leading-relaxed mb-5 ${
                  opp.featured ? 'text-white/80' : 'text-gray-600'
                }`}
              >
                {opp.description}
              </p>
              <Link
                href={opp.href}
                className={`inline-flex items-center gap-2 text-sm font-medium transition-all group-hover:gap-3 ${
                  opp.featured
                    ? 'text-white hover:underline'
                    : 'text-[#0B214A] hover:underline'
                }`}
              >
                {opp.action}
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Programs */}
      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl text-[#0B214A] mb-3">Upcoming Programs</h2>
              <p className="text-gray-600">Join us at one of our upcoming events and programs.</p>
            </div>
            <Link
              href="/events"
              className="hidden md:flex items-center gap-2 text-[#0B214A] font-medium hover:underline"
            >
              View Full Calendar <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {programs.map((program, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B214A]/10 flex items-center justify-center mb-4">
                  <program.icon className="w-5 h-5 text-[#0B214A]" />
                </div>
                <span className="text-xs text-[#0B214A] font-semibold bg-[#0B214A]/10 px-2.5 py-1 rounded-full mb-3 inline-block">
                  {program.date}
                </span>
                <h3 className="font-semibold text-[#0B214A] mb-2">{program.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-[#0B214A] font-medium hover:underline"
            >
              View Full Calendar <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lay Mission Participation */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl text-[#0B214A] mb-6">Participate in the Lay Mission</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                The Lay Organization is only as strong as its members. Every lay person in an AME
                congregation within the Florida Conference is eligible to participate in the
                organizational life of the Lay Organization.
              </p>
              <p>
                Participation can start at the local church level — every church has its own Lay
                Organization that connects to the Conference body. Attend your local meetings,
                engage with district-level activities, and grow into leadership roles that shape
                the direction of the organization.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {[
                'Attend local church Lay Organization meetings',
                'Participate in district and conference sessions',
                'Volunteer for committees and working groups',
                'Run for elected office within the organization',
                'Support fellow churches through shared ministry',
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#0B214A] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-gray-700 text-sm">{step}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about/lay-mission"
                className="inline-flex items-center gap-2 bg-[#0B214A] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#1a3a6b] transition-colors"
              >
                Learn About the Lay Mission
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="bg-[#F5F5F5] rounded-3xl p-8 space-y-5">
            <h3 className="font-semibold text-[#0B214A] text-lg">Membership Benefits</h3>
            {[
              { title: 'Voice & Vote', desc: 'Participate in decisions that shape the organization.' },
              { title: 'Leadership Opportunities', desc: 'Develop skills through service and elected roles.' },
              { title: 'Spiritual Growth', desc: 'Access workshops, retreats, and study programs.' },
              { title: 'Fellowship', desc: 'Build lasting relationships with members across North Florida.' },
              { title: 'Community Impact', desc: 'Make a difference through organized outreach and service.' },
            ].map((benefit, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#0B214A] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Star className="w-3 h-3 text-white" />
                </div>
                <div>
                  <span className="font-medium text-[#0B214A] text-sm">{benefit.title}</span>
                  <span className="text-gray-600 text-sm"> — {benefit.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Support */}
      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-[#0B214A] mb-4">Support Through Giving</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Financial contributions fuel our programs, scholarships, and community outreach
              initiatives. Every gift matters.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {donationTiers.map((tier, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl p-6 border-2 text-center transition-all hover:shadow-md ${tier.color} ${
                  (tier as { featured?: boolean }).featured ? 'shadow-md' : ''
                }`}
              >
                {(tier as { featured?: boolean }).featured && (
                  <span className="inline-block bg-[#0B214A] text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    Most Popular
                  </span>
                )}
                <div className="text-3xl font-bold text-[#0B214A] mb-1">{tier.amount}</div>
                <div className="font-semibold text-[#0B214A] mb-3">{tier.label}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{tier.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 bg-[#0B214A] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#1a3a6b] transition-colors text-lg"
            >
              <Heart className="w-5 h-5" />
              Make a Donation
            </Link>
            <p className="text-gray-500 text-sm mt-3">
              All donations support the Florida Conference Lay Organization's mission.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-[#0B214A] rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Contact us today to find out how you can connect with the Florida Conference Lay
            Organization and start making an impact.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#0B214A] px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors text-lg"
          >
            Contact Us Today
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
