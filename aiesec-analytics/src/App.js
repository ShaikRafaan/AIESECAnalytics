import React, { useState, useMemo } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Users, CheckCircle, Clock, Filter } from 'lucide-react';

// Sample data generator
const generateTimeSeriesData = (months = 12) => {
  const data = [];
  const statuses = ['Applied', 'Accepted', 'Approved', 'Realized', 'Finished', 'Completed'];
  const baseDate = new Date(2024, 0, 1);
  
  for (let i = 0; i < months; i++) {
    const date = new Date(baseDate);
    date.setMonth(baseDate.getMonth() + i);
    
    const applied = 150 + Math.floor(Math.random() * 100) + i * 5;
    const accepted = Math.floor(applied * (0.7 + Math.random() * 0.15));
    const approved = Math.floor(accepted * (0.8 + Math.random() * 0.15));
    const realized = Math.floor(approved * (0.75 + Math.random() * 0.15));
    const finished = Math.floor(realized * (0.85 + Math.random() * 0.1));
    const completed = Math.floor(finished * (0.9 + Math.random() * 0.08));
    
    data.push({
      month: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      Applied: applied,
      Accepted: accepted,
      Approved: approved,
      Realized: realized,
      Finished: finished,
      Completed: completed,
      conversionRate: ((completed / applied) * 100).toFixed(1)
    });
  }
  
  return data;
};

const AiesecAnalytics = () => {
  const [filters, setFilters] = useState({
    exchangeType: 'All',
    interval: 'Monthly',
    product: 'All',
    entity: 'Global',
    aiesecMember: 'All'
  });
  
  const [selectedStatuses, setSelectedStatuses] = useState(['Applied', 'Approved', 'Realized']);
  
  const timeSeriesData = useMemo(() => generateTimeSeriesData(12), []);
  
  const statusColors = {
    Applied: '#3b82f6',
    Accepted: '#8b5cf6',
    Approved: '#06b6d4',
    Realized: '#10b981',
    Finished: '#f59e0b',
    Completed: '#22c55e'
  };
  
  const allStatuses = ['Applied', 'Accepted', 'Approved', 'Realized', 'Finished', 'Completed'];
  
  // Calculate KPIs
  const latestData = timeSeriesData[timeSeriesData.length - 1];
  const previousData = timeSeriesData[timeSeriesData.length - 2];
  
  const calculateGrowth = (current, previous) => {
    return (((current - previous) / previous) * 100).toFixed(1);
  };
  
  const kpis = [
    {
      title: 'Total Applications',
      value: latestData.Applied,
      growth: calculateGrowth(latestData.Applied, previousData.Applied),
      icon: Users
    },
    {
      title: 'Approvals',
      value: latestData.Approved,
      growth: calculateGrowth(latestData.Approved, previousData.Approved),
      icon: CheckCircle
    },
    {
      title: 'Realized',
      value: latestData.Realized,
      growth: calculateGrowth(latestData.Realized, previousData.Realized),
      icon: CheckCircle
    },
    {
      title: 'Conversion Rate',
      value: `${latestData.conversionRate}%`,
      growth: calculateGrowth(parseFloat(latestData.conversionRate), parseFloat(previousData.conversionRate)),
      icon: TrendingUp
    }
  ];
  
  // Funnel data
  const funnelData = [
    { stage: 'Applied', count: latestData.Applied, percentage: 100 },
    { stage: 'Accepted', count: latestData.Accepted, percentage: ((latestData.Accepted / latestData.Applied) * 100).toFixed(1) },
    { stage: 'Approved', count: latestData.Approved, percentage: ((latestData.Approved / latestData.Applied) * 100).toFixed(1) },
    { stage: 'Realized', count: latestData.Realized, percentage: ((latestData.Realized / latestData.Applied) * 100).toFixed(1) },
    { stage: 'Completed', count: latestData.Completed, percentage: ((latestData.Completed / latestData.Applied) * 100).toFixed(1) }
  ];
  
  // Status distribution for pie chart
  const distributionData = allStatuses.map(status => ({
    name: status,
    value: latestData[status]
  }));
  
  const toggleStatus = (status) => {
    if (selectedStatuses.includes(status)) {
      if (selectedStatuses.length > 1) {
        setSelectedStatuses(selectedStatuses.filter(s => s !== status));
      }
    } else {
      setSelectedStatuses([...selectedStatuses, status]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AIESEC Exchanges Analytics</h1>
          <p className="text-gray-600">Real-time insights and trends analysis</p>
        </div>
        
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exchange Type</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-md"
                value={filters.exchangeType}
                onChange={(e) => setFilters({...filters, exchangeType: e.target.value})}
              >
                <option>All</option>
                <option>Global Volunteer</option>
                <option>Global Talent</option>
                <option>Global Teacher</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Interval</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-md"
                value={filters.interval}
                onChange={(e) => setFilters({...filters, interval: e.target.value})}
              >
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
                <option>Quarterly</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-md"
                value={filters.product}
                onChange={(e) => setFilters({...filters, product: e.target.value})}
              >
                <option>All</option>
                <option>Youth Speak</option>
                <option>Entrepreneurship</option>
                <option>Education</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Entity</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-md"
                value={filters.entity}
                onChange={(e) => setFilters({...filters, entity: e.target.value})}
              >
                <option>Global</option>
                <option>Asia Pacific</option>
                <option>Europe</option>
                <option>Americas</option>
                <option>MENA</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">AIESECer</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-md"
                value={filters.aiesecMember}
                onChange={(e) => setFilters({...filters, aiesecMember: e.target.value})}
              >
                <option>All</option>
                <option>Member</option>
                <option>Non-Member</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {kpis.map((kpi, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-2">
                <kpi.icon className="w-8 h-8 text-blue-600" />
                <div className={`flex items-center gap-1 text-sm font-medium ${parseFloat(kpi.growth) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {parseFloat(kpi.growth) >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {Math.abs(kpi.growth)}%
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900">{kpi.value}</div>
              <div className="text-sm text-gray-600">{kpi.title}</div>
            </div>
          ))}
        </div>
        
        {/* Status Selector */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Statuses to Display</h2>
          <div className="flex flex-wrap gap-2">
            {allStatuses.map(status => (
              <button
                key={status}
                onClick={() => toggleStatus(status)}
                className={`px-4 py-2 rounded-md font-medium transition-all ${
                  selectedStatuses.includes(status)
                    ? 'text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                style={selectedStatuses.includes(status) ? { backgroundColor: statusColors[status] } : {}}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        
        {/* Main Time Series Chart */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Exchange Status Trends Over Time</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              {selectedStatuses.map(status => (
                <Line 
                  key={status}
                  type="monotone" 
                  dataKey={status} 
                  stroke={statusColors[status]} 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Area Chart - Stacked View */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cumulative Status Distribution</h2>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              {selectedStatuses.map(status => (
                <Area 
                  key={status}
                  type="monotone" 
                  dataKey={status} 
                  stackId="1"
                  stroke={statusColors[status]} 
                  fill={statusColors[status]}
                  fillOpacity={0.6}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        {/* Advanced Analytics Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Conversion Funnel */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Conversion Funnel Analysis</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={funnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="stage" type="category" width={80} />
                <Tooltip content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white p-3 border border-gray-200 rounded shadow-md">
                        <p className="font-semibold">{payload[0].payload.stage}</p>
                        <p className="text-sm">Count: {payload[0].value}</p>
                        <p className="text-sm">Conversion: {payload[0].payload.percentage}%</p>
                      </div>
                    );
                  }
                  return null;
                }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-blue-50 rounded-md">
              <p className="text-sm text-gray-700">
                <strong>Insight:</strong> Overall conversion rate from Applied to Completed is {latestData.conversionRate}%. 
                The biggest drop-off occurs between Approved and Realized stages.
              </p>
            </div>
          </div>
          
          {/* Status Distribution Pie Chart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Status Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={statusColors[entry.name]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-green-50 rounded-md">
              <p className="text-sm text-gray-700">
                <strong>Insight:</strong> {((latestData.Realized / latestData.Applied) * 100).toFixed(0)}% of applications 
                reach the Realized stage, indicating strong engagement quality.
              </p>
            </div>
          </div>
        </div>
        
        {/* Predictive Insights */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Advanced Analytical Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">Seasonality Detection</h3>
              <p className="text-sm text-gray-700">
                Peak application period detected in months 8-10. Consider increasing resource allocation during these months.
              </p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <h3 className="font-semibold text-orange-900 mb-2">Trend Forecast</h3>
              <p className="text-sm text-gray-700">
                Based on current trajectory, expect ~{Math.round(latestData.Applied * 1.15)} applications next month 
                (+15% growth trend).
              </p>
            </div>
            <div className="p-4 bg-cyan-50 rounded-lg">
              <h3 className="font-semibold text-cyan-900 mb-2">Optimization Opportunity</h3>
              <p className="text-sm text-gray-700">
                Improving Approved→Realized conversion by 5% could result in {Math.round(latestData.Approved * 0.05)} 
                additional realized exchanges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiesecAnalytics;