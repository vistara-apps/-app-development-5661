import React, { useState, useEffect } from 'react'
import { AlertTriangle, Shield, TrendingDown, Users, DollarSign, Clock } from 'lucide-react'
import Card from './ui/Card'
import Chart from './ui/Chart'

const RiskAssessment = ({ niche }) => {
  const [riskData, setRiskData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (niche) {
      setIsLoading(true)
      setTimeout(() => {
        setRiskData({
          overallRisk: niche.riskScore,
          riskCategories: [
            { category: 'Market Saturation', score: 45, level: 'Medium', description: 'Moderate competition with room for differentiation' },
            { category: 'Economic Factors', score: 25, level: 'Low', description: 'Recession-resistant market with stable demand' },
            { category: 'Regulatory Risk', score: 30, level: 'Low', description: 'Minimal regulatory barriers in most regions' },
            { category: 'Technology Disruption', score: 55, level: 'Medium', description: 'Potential for automation to impact market' },
            { category: 'Supply Chain', score: 35, level: 'Medium', description: 'Some dependency on specialized suppliers' },
          ],
          mitigationStrategies: [
            {
              risk: 'Market Saturation',
              strategy: 'Focus on premium segment with unique value proposition',
              impact: 'High',
              effort: 'Medium'
            },
            {
              risk: 'Technology Disruption',
              strategy: 'Invest in technology partnerships and R&D',
              impact: 'High',
              effort: 'High'
            },
            {
              risk: 'Supply Chain',
              strategy: 'Diversify supplier base and build strategic partnerships',
              impact: 'Medium',
              effort: 'Medium'
            }
          ],
          riskTrend: [
            { month: 'Jan', risk: 42 },
            { month: 'Feb', risk: 38 },
            { month: 'Mar', risk: 35 },
            { month: 'Apr', risk: 32 },
            { month: 'May', risk: 30 },
            { month: 'Jun', risk: 28 }
          ]
        })
        setIsLoading(false)
      }, 2000)
    }
  }, [niche])

  if (!niche) {
    return (
      <div className="text-center py-12">
        <AlertTriangle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">No Niche Selected</h2>
        <p className="text-gray-600">Please select a niche to view risk assessment</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <Card>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-custom-primary border-t-transparent mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Analyzing Risks for {niche.name}</h3>
          <p className="text-gray-600">Evaluating potential business risks and mitigation strategies...</p>
        </div>
      </Card>
    )
  }

  const getRiskColor = (level) => {
    switch (level) {
      case 'Low': return 'text-green-600 bg-green-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'High': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Risk Assessment</h1>
          <p className="text-gray-600 mt-2">Comprehensive risk analysis for {niche.name}</p>
        </div>
      </div>

      {/* Overall Risk Score */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Overall Risk Score</h3>
            <p className="text-4xl font-bold text-red-600">{riskData.overallRisk}%</p>
            <p className="text-sm text-gray-600 mt-1">
              {riskData.overallRisk < 30 ? 'Low Risk' : riskData.overallRisk < 60 ? 'Medium Risk' : 'High Risk'}
            </p>
          </div>
          <div className="p-4 bg-red-100 rounded-lg">
            <Shield className="w-12 h-12 text-red-600" />
          </div>
        </div>
      </Card>

      {/* Risk Categories */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Risk Categories</h3>
        <div className="space-y-4">
          {riskData.riskCategories.map((risk, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{risk.category}</h4>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getRiskColor(risk.level)}`}>
                  {risk.level} Risk
                </span>
              </div>
              
              <div className="flex items-center space-x-3 mb-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      risk.score < 30 ? 'bg-green-500' : 
                      risk.score < 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${risk.score}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium w-8">{risk.score}%</span>
              </div>
              
              <p className="text-sm text-gray-600">{risk.description}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Trend */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Risk Trend Over Time</h3>
          <Chart data={riskData.riskTrend} type="line" />
          <p className="text-sm text-gray-600 mt-3">
            Risk levels have been declining due to market stabilization and improved conditions.
          </p>
        </Card>

        {/* Mitigation Strategies */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Mitigation Strategies</h3>
          <div className="space-y-4">
            {riskData.mitigationStrategies.map((strategy, index) => (
              <div key={index} className="border-l-4 border-custom-primary pl-4">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-gray-900 text-sm">{strategy.risk}</h4>
                  <div className="flex space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      strategy.impact === 'High' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {strategy.impact} Impact
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      strategy.effort === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {strategy.effort} Effort
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{strategy.strategy}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Risk Factors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center space-x-3">
            <TrendingDown className="w-8 h-8 text-red-500" />
            <div>
              <h4 className="font-medium text-gray-900">Market Volatility</h4>
              <p className="text-sm text-gray-600">Low to Medium</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-blue-500" />
            <div>
              <h4 className="font-medium text-gray-900">Competition</h4>
              <p className="text-sm text-gray-600">Moderate</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Clock className="w-8 h-8 text-purple-500" />
            <div>
              <h4 className="font-medium text-gray-900">Time to Market</h4>
              <p className="text-sm text-gray-600">6-12 months</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Risk Summary */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Risk Summary</h3>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-2">Key Takeaways</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Market shows moderate risk levels with good mitigation potential</li>
                <li>• Primary concerns around market saturation can be addressed through differentiation</li>
                <li>• Economic factors pose minimal risk due to market resilience</li>
                <li>• Technology disruption requires proactive investment in innovation</li>
                <li>• Overall risk profile is manageable with proper strategy execution</li>
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default RiskAssessment