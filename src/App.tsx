import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Settings, 
  Plus, 
  ChevronUp, 
  Edit,
  AlertTriangle,
  Wifi,
  Crown,
  Battery,
  Signal,
  TrendingUp,
  BarChart3
} from 'lucide-react';

const App = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('3 Months');
  const [showAllInvoices, setShowAllInvoices] = useState(false);
  const [chartView, setChartView] = useState('bar'); // 'bar' or 'line'

  const invoices = [
    { id: 1, client: 'Client Name', amount: 25000, date: '2024-06-15', status: 'Update Status' },
    { id: 2, client: 'Client Name', amount: 25000, date: '2024-06-15', status: 'Unpaid' },
    { id: 3, client: 'Income Trend', amount: 25000, date: '2024-06-15', status: 'Overdue' },
    { id: 4, client: 'Income Trend', amount: 32000, date: '2024-06-15', status: 'Paid' },
    { id: 5, client: 'Income Trend', amount: 28000, date: '2024-06-18', status: 'Paid' },
    { id: 6, client: 'Income Trend', amount: 45000, date: '2024-06-15', status: 'Pending Due' },
    { id: 7, client: 'Income Trend', amount: 15000, date: '2024-06-15', status: 'Paid' },
    { id: 8, client: 'Income Trend', amount: 38000, date: '2024-06-15', status: 'Overdue' },
    { id: 9, client: 'Income Trend', amount: 22000, date: '2024-06-15', status: 'Warning' },
    { id: 10, client: 'Income Trend', amount: 55000, date: '2024-06-15', status: 'Draft' },
    { id: 11, client: 'Income Trend', amount: 19000, date: '2024-06-15', status: 'Paid' },
  ];

  const chartData = [
    { month: 'Jan', income: 45, overdue: 20 },
    { month: 'Feb', income: 78, overdue: 35 },
    { month: 'Mar', income: 95, overdue: 15 },
    { month: 'Apr', income: 62, overdue: 25 },
    { month: 'May', income: 88, overdue: 40 },
    { month: 'Jun', income: 72, overdue: 18 },
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'paid': return 'bg-green-500 text-white';
      case 'overdue': return 'bg-red-500 text-white';
      case 'unpaid': return 'bg-gray-400 text-white';
      case 'pending due': return 'bg-yellow-500 text-white';
      case 'warning': return 'bg-orange-500 text-white';
      case 'draft': return 'bg-gray-300 text-gray-700';
      case 'update status': return 'bg-purple-600 text-white';
      default: return 'bg-gray-400 text-white';
    }
  };

  const visibleInvoices = showAllInvoices ? invoices : invoices.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      {/* Mobile Container - Fixed Width */}
      <div className="w-full max-w-sm bg-white shadow-xl">
        {/* Status Bar */}
        <div className="bg-white px-6 py-2 flex items-center justify-between text-black text-sm font-medium">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <div className="flex gap-1">
              <div className="w-1 h-3 bg-black rounded-full"></div>
              <div className="w-1 h-3 bg-black rounded-full"></div>
              <div className="w-1 h-3 bg-gray-300 rounded-full"></div>
            </div>
            <Wifi className="w-4 h-4 ml-1" />
            <div className="w-6 h-3 border border-black rounded-sm relative ml-1">
              <div className="w-4 h-2 bg-black rounded-sm absolute top-0.5 left-0.5"></div>
              <div className="w-0.5 h-1 bg-black rounded-sm absolute -right-1 top-1"></div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-3">
            <button className="hover:bg-gray-100 p-1 rounded-full transition-colors duration-200">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
          </div>
          <button className="hover:bg-gray-100 p-2 rounded-full transition-colors duration-200">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-6 bg-gray-50">
          {/* Create New Invoice */}
          <div className="relative bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden cursor-pointer">
            {/* Curved background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-100/50 to-transparent rounded-2xl"></div>
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-200/30 rounded-full"></div>
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-purple-100/40 rounded-full"></div>
            
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-full p-[3px] bg-gradient-to-tr from-pink-500 to-blue-500 mx-auto mb-4 hover:from-pink-600 hover:to-blue-600 transition-colors duration-200">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <Plus className="w-8 h-8 text-purple-600" />
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">Create New Invoice</h3>
              <p className="text-sm text-gray-600 mb-2">Start by creating and sending new invoice</p>
              <p className="text-xs text-gray-500">Or Upload an existing invoice and set payment reminder</p>
            </div>
          </div>

          {/* Time Period */}
          <div>
            <p className="text-sm text-gray-500 mb-3">Time Period</p>
            <div className="flex bg-gray-100 rounded-xl p-1">
              {['1 Month', '3 Months', '1 Year'].map((period) => (
                <div
                  key={period}
                  className={`flex-1 px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer relative ${
                    selectedPeriod === period
                      ? 'bg-purple-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                  }`}
                  onClick={() => setSelectedPeriod(period)}
                >
                  <div className="flex items-center justify-center gap-2">
                    <span>{period}</span>
                    {period === '1 Year' && 
                        <Crown className="w-4 h-4 text-purple-500" />
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total Earnings */}
          <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <p className="text-sm text-gray-500 mb-2">Total Earnings</p>
            <p className="text-3xl font-bold text-gray-900">$1,25,000</p>
          </div>

          {/* Payment Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
              <p className="text-sm text-gray-500 mb-1">Payment Awaited</p>
              <p className="text-xl font-semibold text-gray-900">$25,000</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
              <p className="text-sm text-gray-500 mb-1">Payment Overdue</p>
              <p className="text-xl font-semibold text-gray-900">$25,000</p>
            </div>
          </div>

          {/* Income Trend Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Income Trend</h3>
            <p className="text-sm text-gray-500 mb-6">Your monthly income and growth for the last 6 months.</p>
            
            {chartView === 'bar' ? (
              <div className="flex items-end justify-between h-32 mb-4 px-2">
                {chartData.map((data, index) => (
                  <div key={index} className="flex flex-col items-center flex-1 group">
                    <div className="w-full max-w-6 flex flex-col items-center gap-0.5">
                      <div 
                        className="w-full bg-purple-600 rounded-t-sm transition-all duration-300 group-hover:bg-purple-700 hover:scale-105"
                        style={{ height: `${(data.income / 100) * 80}px` }}
                      ></div>
                      <div 
                        className="w-full bg-purple-300 rounded-b-sm transition-all duration-300 group-hover:bg-purple-400 hover:scale-105"
                        style={{ height: `${(data.overdue / 100) * 80}px` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">{data.month}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-32 mb-4 px-2 pb-4 relative">
                <svg className="w-full h-full" viewBox="0 0 300 120">
                  {/* Grid lines */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <line
                      key={i}
                      x1="0"
                      y1={i * 30}
                      x2="300"
                      y2={i * 30}
                      stroke="#f3f4f6"
                      strokeWidth="1"
                    />
                  ))}
                  
                  {/* Income line */}
                  <polyline
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={chartData.map((data, index) => 
                      `${(index * 50) + 25},${120 - (data.income / 100) * 100}`
                    ).join(' ')}
                    className="animate-pulse"
                  />
                  
                  {/* Overdue line */}
                  <polyline
                    fill="none"
                    stroke="#c084fc"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={chartData.map((data, index) => 
                      `${(index * 50) + 25},${120 - (data.overdue / 100) * 100}`
                    ).join(' ')}
                  />
                  
                  {/* Data points */}
                  {chartData.map((data, index) => (
                    <g key={index}>
                      <circle
                        cx={(index * 50) + 25}
                        cy={120 - (data.income / 100) * 100}
                        r="4"
                        fill="#7c3aed"
                        className="hover:r-6 transition-all duration-200"
                      />
                      <circle
                        cx={(index * 50) + 25}
                        cy={120 - (data.overdue / 100) * 100}
                        r="3"
                        fill="#c084fc"
                        className="hover:r-5 transition-all duration-200"
                      />
                    </g>
                  ))}
                </svg>
                
                {/* Month labels */}
                <div className="flex justify-between mt-2 px-2">
                  {chartData.map((data, index) => (
                    <p key={index} className="text-xs text-gray-500">{data.month}</p>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-center gap-6 text-xs mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                <span className="text-gray-600">Income</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-300 rounded-full"></div>
                <span className="text-gray-600">Overdue</span>
              </div>
            </div>

            <button 
              onClick={() => setChartView(chartView === 'bar' ? 'line' : 'bar')}
              className="text-center text-xs text-purple-600 hover:text-purple-800 transition-colors duration-200 flex items-center justify-center gap-1 mx-auto"
            >
              {chartView === 'bar' ? <TrendingUp className="w-3 h-3" /> : <BarChart3 className="w-3 h-3" />}
              Click to switch view
            </button>
          </div>

          {/* Your Invoices */}
          <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <div 
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 rounded-t-2xl transition-colors duration-200"
              onClick={() => setShowAllInvoices(!showAllInvoices)}
            >
              <h3 className="text-lg font-semibold text-gray-900">Your Invoices</h3>
              <ChevronUp className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${showAllInvoices ? 'rotate-180' : ''}`} />
            </div>
            
            <div className="space-y-0">
              {visibleInvoices.map((invoice, index) => (
                <div key={invoice.id} className="px-4 py-4 border-t border-gray-100 first:border-t-0 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm mb-1">{invoice.client}</p>
                      <p className="text-xs text-gray-500">${invoice.amount.toLocaleString()} Due: {invoice.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 hover:scale-105 ${getStatusColor(invoice.status)}`}>
                        {invoice.status}
                      </span>
                      {invoice.status === 'Draft' && (
                        <button className="hover:bg-gray-100 p-1 rounded-full transition-colors duration-200">
                          <Edit className="w-4 h-4 text-gray-400" />
                        </button>
                      )}
                      {invoice.status === 'Overdue' && <AlertTriangle className="w-4 h-4 text-red-500" />}
                      {invoice.status === 'Warning' && <AlertTriangle className="w-4 h-4 text-orange-500" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="text-center py-8">
            <p className="text-sm font-semibold text-gray-900">SparkleBerry</p>
            <p className="text-xs text-gray-500">Sparkling the financial experience</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;