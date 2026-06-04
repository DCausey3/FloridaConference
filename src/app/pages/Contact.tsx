'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  // Facebook, // COMMENTED OUT - Social media section disabled
  // Twitter,  // COMMENTED OUT - Social media section disabled
  // Instagram, // COMMENTED OUT - Social media section disabled
  // Youtube,   // COMMENTED OUT - Social media section disabled
  ChevronRight,
  Send,
  CheckCircle,
} from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'info@floridaconferencelay.org',
    href: 'mailto:info@floridaconferencelay.org',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '(850) 555-0100',
    href: 'tel:+18505550100',
  },
  {
    icon: MapPin,
    label: 'Mailing Address',
    value: 'Florida Conference Lay Organization\nP.O. Box 1234\nPensacola, FL 32501',
    href: null,
  },
  {
    icon: Clock,
    label: 'Office Hours',
    value: 'Monday – Friday\n9:00 AM – 5:00 PM EST',
    href: null,
  },
];

// SOCIAL LINKS COMMENTED OUT
// const socialLinks = [
//   { icon: Facebook, label: 'Facebook', href: 'https://facebook.com', color: 'hover:bg-blue-600' },
//   { icon: Twitter, label: 'Twitter / X', href: 'https://twitter.com', color: 'hover:bg-sky-500' },
//   { icon: Instagram, label: 'Instagram', href: 'https://instagram.com', color: 'hover:bg-pink-600' },
//   { icon: Youtube, label: 'YouTube', href: 'https://youtube.com', color: 'hover:bg-red-600' },
// ];

const departments = [
  { label: 'General Inquiry', value: 'general' },
  { label: 'Event Information', value: 'events' },
  { label: 'Membership', value: 'membership' },
  { label: 'Donations & Giving', value: 'donations' },
  { label: 'Documentation Request', value: 'documents' },
  { label: 'Churches Directory', value: 'churches' },
  { label: 'Scholarships', value: 'scholarships' },
  { label: 'Media & Press', value: 'media' },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'general',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email address.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#0B214A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Contact</span>
          </div>
          <h1 className="text-5xl mb-5">Contact Us</h1>
          <p className="text-xl text-gray-200 max-w-2xl leading-relaxed">
            We'd love to hear from you. Reach out with questions, prayer requests, event inquiries,
            or to learn more about getting involved.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column – Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-[#0B214A] mb-6">Get in Touch</h2>

              <div className="space-y-5">
                {contactInfo.map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0B214A]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-[#0B214A]" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-[#0B214A] hover:underline text-sm leading-relaxed"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SOCIAL MEDIA SECTION COMMENTED OUT - Re-enable when social accounts are created
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                Follow Us
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2.5 bg-[#F5F5F5] text-gray-700 px-4 py-3 rounded-xl text-sm font-medium hover:text-white transition-all ${social.color}`}
                  >
                    <social.icon className="w-4 h-4" />
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
            */}

            {/* Map Placeholder */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                Our Region
              </h3>
              <div className="bg-[#F5F5F5] rounded-2xl overflow-hidden aspect-video flex items-center justify-center relative">
                <svg viewBox="0 0 320 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="320" height="200" fill="#F5F5F5" />
                  <path
                    d="M 20 100 L 60 75 L 100 68 L 140 72 L 180 80 L 220 84 L 260 88 L 295 98 L 290 135 L 265 150 L 210 158 L 155 162 L 100 157 L 50 143 L 22 122 Z"
                    fill="#0B214A"
                    opacity="0.15"
                    stroke="#0B214A"
                    strokeWidth="1.5"
                  />
                  {[
                    [40, 100], [80, 96], [120, 108], [160, 112], [200, 116],
                    [235, 120], [95, 135], [155, 138], [255, 106], [55, 125],
                  ].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="5" fill="#0B214A" opacity="0.8" />
                  ))}
                  <text x="160" y="180" textAnchor="middle" fontSize="11" fill="#0B214A" fontWeight="600">
                    North Florida — 10 Counties
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-end justify-center pb-2">
                  <a
                    href="https://www.google.com/maps/search/AME+Church+Pensacola+FL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#0B214A] font-medium hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column – Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-20 px-8 bg-[#F5F5F5] rounded-3xl h-full">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-semibold text-[#0B214A] mb-3">Message Sent!</h2>
                <p className="text-gray-600 max-w-md mb-8 leading-relaxed">
                  Thank you for reaching out to the Florida Conference Lay Organization. We'll get
                  back to you within 2–3 business days.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', department: 'general', subject: '', message: '' });
                  }}
                  className="bg-[#0B214A] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#1a3a6b] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-semibold text-[#0B214A] mb-8">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="name">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. James Thompson"
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors ${
                          errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-[#F5F5F5]'
                        }`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. james@example.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors ${
                          errors.email ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-[#F5F5F5]'
                        }`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="phone">
                        Phone Number <span className="text-gray-400 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. (850) 555-0100"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F5F5F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors"
                      />
                    </div>

                    {/* Department */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="department">
                        Regarding
                      </label>
                      <select
                        id="department"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F5F5F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors"
                      >
                        {departments.map((dept) => (
                          <option key={dept.value} value={dept.value}>
                            {dept.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="subject">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Brief subject of your message"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F5F5F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="message">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors resize-none ${
                        errors.message ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-[#F5F5F5]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-6">
                    <p className="text-gray-500 text-xs">
                      <span className="text-red-500">*</span> Required fields. We typically respond within 2–3 business days.
                    </p>
                    <button
                      type="submit"
                      className="flex items-center gap-2.5 bg-[#0B214A] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#1a3a6b] transition-colors flex-shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-[#F5F5F5] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-semibold text-[#0B214A] mb-8 text-center">
            Frequently Asked About
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { title: 'Find a Churches Near You', desc: 'Browse our directory of AME churches across 10 North Florida counties.', href: '/churches' },
              { title: 'Upcoming Events', desc: 'View our event calendar and register for upcoming conferences and gatherings.', href: '/events' },
              { title: 'Download Documents', desc: 'Access official policies, meeting minutes, and organizational documents.', href: '/documentation' },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="group bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-md hover:border-[#0B214A]/20 transition-all"
              >
                <h3 className="font-semibold text-[#0B214A] mb-2 group-hover:underline">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">{item.desc}</p>
                <span className="text-[#0B214A] text-sm font-medium flex items-center gap-1">
                  Learn More <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
