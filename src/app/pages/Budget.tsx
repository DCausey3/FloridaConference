"use client";
import { DollarSign, TrendingUp, Target, PieChart, Lock } from 'lucide-react';
import { BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const budgetData = [
  { category: 'Events & Conferences', amount: 45000, percentage: 30 },
  { category: 'Outreach & Missions', amount: 37500, percentage: 25 },
  { category: 'Education & Training', amount: 30000, percentage: 20 },
  { category: 'Operations', amount: 22500, percentage: 15 },
  { category: 'Communications', amount: 15000, percentage: 10 },
];

const quarterlyData = [
  { quarter: 'Q1', budget: 35000, actual: 32500 },
  { quarter: 'Q2', budget: 40000, actual: 38750 },
  { quarter: 'Q3', budget: 38000, actual: 0 },
  { quarter: 'Q4', budget: 37000, actual: 0 },
];

const COLORS = ['#0B214A', '#1a3a6b', '#2e4d7d', '#4a6794', '#6b84a8'];

export default function Budget() {
  const totalBudget = budgetData.reduce((sum, item) => sum + item.amount, 0);
  const totalSpent = quarterlyData.reduce((sum, item) => sum + item.actual, 0);
  const percentageSpent = ((totalSpent / totalBudget) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <section className="bg-[#0B214A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <Lock className="w-12 h-12 text-white" />
            <h1 className="text-5xl font-bold">Budget & Financial Overview</h1>
          </div>
          <p className="text-xl text-gray-200 max-w-3xl">
            Transparent stewardship of our resources for 2026
          </p>
          <div className="mt-4 bg-white/10 backdrop-blur border border-white/20 rounded-xl px-4 py-2 inline-flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span className="text-sm">For authorized members only - Contact treasurer for access</span>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-md border-l-4 border-[#0B214A]">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-6 h-6 text-[#0B214A]" />
              <span className="text-sm text-gray-600">Annual Budget</span>
            </div>
            <p className="text-3xl font-bold text-[#0B214A]">
              ${totalBudget.toLocaleString()}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border-l-4 border-[#0B214A]">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-6 h-6 text-[#0B214A]" />
              <span className="text-sm text-gray-600">YTD Spent</span>
            </div>
            <p className="text-3xl font-bold text-[#0B214A]">
              ${totalSpent.toLocaleString()}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border-l-4 border-[#0B214A]">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-6 h-6 text-[#0B214A]" />
              <span className="text-sm text-gray-600">Budget Used</span>
            </div>
            <p className="text-3xl font-bold text-[#0B214A]">
              {percentageSpent}%
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md border-l-4 border-gray-300">
            <div className="flex items-center gap-3 mb-2">
              <PieChart className="w-6 h-6 text-gray-600" />
              <span className="text-sm text-gray-600">Remaining</span>
            </div>
            <p className="text-3xl font-bold text-[#0B214A]">
              ${(totalBudget - totalSpent).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Budget Allocation Pie Chart */}
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-[#0B214A] mb-6">Budget Allocation by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RePieChart>
                <Pie
                  data={budgetData}
                  dataKey="amount"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ percentage }) => `${percentage}%`}
                >
                  {budgetData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                <Legend />
              </RePieChart>
            </ResponsiveContainer>
          </div>

          {/* Quarterly Spending Bar Chart */}
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-[#0B214A] mb-6">Quarterly Budget vs Actual</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={quarterlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                <Legend />
                <Bar dataKey="budget" fill="#0B214A" name="Budgeted" />
                <Bar dataKey="actual" fill="#4a6794" name="Actual" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Budget Breakdown Table */}
        <div className="bg-white rounded-2xl shadow-md p-8 mt-8">
          <h2 className="text-2xl font-bold text-[#0B214A] mb-6">Detailed Budget Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4 text-[#0B214A] font-semibold">Category</th>
                  <th className="text-right py-4 px-4 text-[#0B214A] font-semibold">Budget Amount</th>
                  <th className="text-right py-4 px-4 text-[#0B214A] font-semibold">Percentage</th>
                  <th className="text-right py-4 px-4 text-[#0B214A] font-semibold">Progress</th>
                </tr>
              </thead>
              <tbody>
                {budgetData.map((item, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-[#F5F5F5] transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></div>
                        <span className="font-medium text-gray-900">{item.category}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right font-semibold text-[#0B214A]">
                      ${item.amount.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right text-gray-600">
                      {item.percentage}%
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2 justify-end">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full"
                            style={{
                              width: `${item.percentage}%`,
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          ></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-200 font-bold">
                  <td className="py-4 px-4 text-[#0B214A]">Total</td>
                  <td className="py-4 px-4 text-right text-[#0B214A]">
                    ${totalBudget.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 text-right text-[#0B214A]">100%</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Conference Goals */}
        <div className="bg-[#0B214A] rounded-2xl p-8 text-white mt-8">
          <h2 className="text-2xl font-bold mb-6">2026 Conference Goals</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="font-semibold mb-2">Increase Membership</h3>
              <p className="text-3xl font-bold text-white mb-2">15%</p>
              <p className="text-sm text-gray-200">Target growth for 2026</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="font-semibold mb-2">Community Impact</h3>
              <p className="text-3xl font-bold text-white mb-2">5,000+</p>
              <p className="text-sm text-gray-200">People served through outreach</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-6">
              <h3 className="font-semibold mb-2">Leadership Training</h3>
              <p className="text-3xl font-bold text-white mb-2">200+</p>
              <p className="text-sm text-gray-200">Members trained this year</p>
            </div>
          </div>
        </div>

        {/* Access Note */}
        <div className="bg-white rounded-2xl shadow-md p-6 mt-8 border-l-4 border-[#0B214A]">
          <div className="flex items-start gap-4">
            <Lock className="w-6 h-6 text-[#0B214A] flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-[#0B214A] mb-2">Access to Detailed Reports</h3>
              <p className="text-gray-700 mb-3">
                Full financial reports, transaction details, and expense documentation are available to authorized officers and committee members.
              </p>
              <p className="text-sm text-gray-600">
                Contact the Treasurer at{' '}
                <a href="mailto:treasurer@floridaconferencelay.org" className="text-[#0B214A] hover:underline">
                  treasurer@floridaconferencelay.org
                </a>{' '}
                for access.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}