import React, { useState, useEffect } from 'react'
import { TrendingUp, Users, DollarSign, Target, ArrowUpRight, Eye } from 'lucide-react'
import Card from './ui/Card'
import Chart from './ui/Chart'

const Dashboard = ({ onViewChange, selectedNiche }) => {
  const [stats, setStats] = useState({
    totalNiches: 0,
    avgDemandScore: 0,
    potentialRevenue: 0,
    riskScore: 0
  })

  useEffect(() => {
    // Simulate loading stats
    setTimeout(() => {
      setStats({
        totalNiches: 24,
        avgDemandScore: 78,
        potentialRevenue: 125000,
        riskScore: 32
      })
    }, 1000)
  }, [])

  const recentNiches = [
    {
      id: 1,
      name: 'Sustainable Pet Products',
      demandScore: 85,
      riskScore: 28,
      profitability: 'High',
      trend: 'up'
    },
    {
      id: 2,
      name: 'Remote Work Wellness',
      demandScore: 76,
      riskScore: 35,
      profitability: 'Medium',
      trend: 'up'
    },
    {
      id: 3,
      name: 'Plant-Based Skincare',
      demandScore: 92,
      riskScore: 42,
      profitability: 'High',
      trend: 'up'
    }
  ]

  const chartData = [
    { month: 'Jan', demand: 65, competition: 45 },
    { month: 'Feb', demand: 72, competition: 48 },
    { month: 'Mar', demand: 78, competition: 52 },
    { month: 'Apr', demand: 85, competition: 55 },
    { month: 'May', demand: 89, competition: 58 },
    { month: 'Jun', demand: 95, competition: 62 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Monitor your niche opportunities and insights</p>
        </div>
        <button
          onClick={() => onViewChange('discovery')}
          className="mt-4 sm:mt-0 bg-custom-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Target className="w-4 h-4" />
          <span>Discover New Niches</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Niches</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalNiches}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Target className="w-6 h-6 text-custom-primary" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Demand Score</p>
              <p className="text-3xl font-bold text-gray-900">{stats.avgDemandScore}%</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Potential Revenue</p>
              <p className="text-3xl font-bold text-gray-900">${stats.potentialRevenue.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-custom-accent" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Risk Score</p>
              <p className="text-3xl font-bold text-gray-900">{stats.riskScore}%</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <Users className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Market Trends</h3>
          </div>
          <Chart data={chartData} type="line" />
        </Card>

        {/* Recent Niches */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Recent Discoveries</h3>
            <button
              onClick={() => onViewChange('discovery')}
              className="text-custom-primary hover:text-blue-700 font-medium text-sm"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentNiches.map((niche) => (
              <div key={niche.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{niche.name}</h4>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span>Demand: {niche.demandScore}%</span>
                    <span>Risk: {niche.riskScore}%</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      niche.profitability === 'High' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {niche.profitability}
                    </span>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {selectedNiche && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Current Analysis: {selectedNiche.name}</h3>
            <button
              onClick={() => onViewChange('analysis')}
              className="bg-custom-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{selectedNiche.demandScore}%</p>
              <p className="text-sm text-gray-600">Demand Score</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">{selectedNiche.riskScore}%</p>
              <p className="text-sm text-gray-600">Risk Score</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-custom-accent">{selectedNiche.profitability}</p>
              <p className="text-sm text-gray-600">Profitability</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Dashboard