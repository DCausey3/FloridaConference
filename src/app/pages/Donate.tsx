'use client';
import { useState } from 'react';
import { Heart, CreditCard, DollarSign, Users, Church, HandHeart, Check } from 'lucide-react';

const donationAmounts = [25, 50, 100, 250, 500];

const purposes = [
  {
    icon: Users,
    title: 'Events & Conferences',
    description: 'Support our annual conference and quarterly gatherings',
    color: 'bg-[#0B214A]',
  },
  {
    icon: HandHeart,
    title: 'Community Outreach',
    description: 'Fund missions and service projects throughout Florida',
    color: 'bg-gray-600',
  },
  {
    icon: Church,
    title: 'General Operations',
    description: 'Support day-to-day operations and administration',
    color: 'bg-[#0B214A]',
  },
];

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [selectedPurpose, setSelectedPurpose] = useState(0);

  const donationAmount = customAmount ? parseFloat(customAmount) : selectedAmount || 0;

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <section className="bg-[#0B214A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <Heart className="w-12 h-12 text-white" />
            <h1 className="text-5xl font-bold">Support Our Mission</h1>
          </div>
          <p className="text-xl text-gray-200 max-w-3xl">
            Your generous contribution helps us continue serving communities across Florida
          </p>
        </div>
      </section>

      {/* Donation Form */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-[2fr_1fr] gap-8">
          {/* Main Form */}
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-[#0B214A] mb-6">Make Your Donation</h2>

            {/* Donation Type */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Donation Frequency
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setIsRecurring(false)}
                  className={`py-4 px-6 rounded-xl border-2 font-medium transition-all ${
                    !isRecurring
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#0B214A]'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  One-Time
                </button>
                <button
                  onClick={() => setIsRecurring(true)}
                  className={`py-4 px-6 rounded-xl border-2 font-medium transition-all ${
                    isRecurring
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#0B214A]'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  Monthly
                </button>
              </div>
            </div>

            {/* Amount Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Donation Amount
              </label>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {donationAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }}
                    className={`py-4 px-6 rounded-xl border-2 font-semibold transition-all ${
                      selectedAmount === amount && !customAmount
                        ? 'border-[#0B214A] bg-[#0B214A]/10 text-[#0B214A]'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-[#0B214A] focus:outline-none text-lg"
                />
              </div>
            </div>

            {/* Purpose Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Donation Purpose
              </label>
              <div className="space-y-3">
                {purposes.map((purpose, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedPurpose(index)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      selectedPurpose === index
                        ? 'border-[#0B214A] bg-[#0B214A]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`${purpose.color} text-white p-3 rounded-lg flex-shrink-0`}>
                        <purpose.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#0B214A] mb-1">{purpose.title}</h3>
                        <p className="text-sm text-gray-600">{purpose.description}</p>
                      </div>
                      {selectedPurpose === index && (
                        <Check className="w-6 h-6 text-[#0B214A] flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Information */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-[#0B214A] mb-4">Payment Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0B214A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Card Number
                  </label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0B214A] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0B214A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0B214A] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button className="w-full bg-[#0B214A] text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:bg-[#1a3a6b] transition-all">
              {isRecurring ? 'Start Monthly Donation' : 'Complete Donation'}
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              🔒 Your payment information is secure and encrypted
            </p>
          </div>

          {/* Summary Sidebar */}
          <div>
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <h3 className="font-bold text-lg text-[#0B214A] mb-4">Donation Summary</h3>
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-700">
                  <span>Type:</span>
                  <span className="font-semibold">{isRecurring ? 'Monthly' : 'One-Time'}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Purpose:</span>
                  <span className="font-semibold text-sm text-right">
                    {purposes[selectedPurpose].title}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-baseline mb-6">
                <span className="text-gray-700">Total:</span>
                <span className="text-3xl font-bold text-[#0B214A]">
                  ${donationAmount > 0 ? donationAmount.toFixed(2) : '0.00'}
                </span>
              </div>

              {isRecurring && donationAmount > 0 && (
                <div className="bg-[#F5F5F5] rounded-xl p-4 mb-6">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Monthly Impact:</span> ${(donationAmount * 12).toFixed(2)} per year
                  </p>
                </div>
              )}

              <div className="text-xs text-gray-600 space-y-2">
                <p className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#0B214A] flex-shrink-0 mt-0.5" />
                  Tax-deductible to the extent allowed by law
                </p>
                <p className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#0B214A] flex-shrink-0 mt-0.5" />
                  Receipt sent to your email
                </p>
                <p className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#0B214A] flex-shrink-0 mt-0.5" />
                  Cancel recurring donations anytime
                </p>
              </div>
            </div>

            {/* Impact Statement */}
            <div className="bg-[#0B214A] text-white rounded-2xl p-6 mt-6">
              <Heart className="w-8 h-8 mb-3 text-white" />
              <h4 className="font-bold mb-2">Your Impact</h4>
              <p className="text-sm text-gray-200">
                Every donation directly supports our mission to serve, educate, and empower communities across Florida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Donation Methods */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-[#0B214A] mb-6">Other Ways to Give</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-[#F5F5F5] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Church className="w-8 h-8 text-[#0B214A]" />
              </div>
              <h3 className="font-semibold text-[#0B214A] mb-2">Mail a Check</h3>
              <p className="text-sm text-gray-600">
                Florida Conference Lay Organization<br />
                P.O. Box 12345<br />
                Orlando, FL 32801
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#F5F5F5] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <DollarSign className="w-8 h-8 text-[#0B214A]" />
              </div>
              <h3 className="font-semibold text-[#0B214A] mb-2">Bank Transfer</h3>
              <p className="text-sm text-gray-600">
                Contact our treasurer for wire transfer details and information
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#F5F5F5] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <HandHeart className="w-8 h-8 text-[#0B214A]" />
              </div>
              <h3 className="font-semibold text-[#0B214A] mb-2">Planned Giving</h3>
              <p className="text-sm text-gray-600">
                Learn about legacy gifts and estate planning options
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}