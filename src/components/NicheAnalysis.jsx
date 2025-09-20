import React, { useState, useEffect } from 'react'
import { TrendingUp, Users, DollarSign, AlertTriangle, Target, Eye } from 'lucide-react'
import Card from './ui/Card'
import Chart from './ui/Chart'
import Button from './ui/Button'

const NicheAnalysis = ({ niche, onViewChange }) => {
  const [analysisData, setAnalysisData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (niche) {
      setIsLoading(true)
      // Simulate detailed analysis loading
      setTimeout(() => {
        setAnalysisData({
          demandTrend: [
            { month: 'Jan', demand: 65, searches: 12000 },
            { month: 'Feb', demand: 72, searches: 14500 },
            { month: 'Mar', demand: 78, searches: 16800 },
            { month: 'Apr', demand: 85, searches: 19200 },
            { month: 'May', demand: 89, searches: 21500 },
            { month: 'Jun', demand: 95, searches: 24000 }
          ],
          competitionAnalysis: [
            { name: 'Direct Competitors', value: 35 },
            { name: 'Indirect Competitors', value: 45 },
            { name: 'Market Gap', value: 20 }
          ],
          demographics: {
            ageGroups: [
              { group: '18-24', percentage: 15 },
              { group: '25-34', percentage: 35 },
              { group: '35-44', percentage: 28 },
              { group: '45-54', percentage: 15 },
              { group: '55+', percentage: 7 }
            ],
            geography: ['North America: 45%', 'Europe: 30%', 'Asia: 20%', 'Other: 5%'],
            income: ['$50k-$100k: 40%', '$100k+: 35%', '$25k-$50k: 25%']
          },
          insights: [
            'Strong seasonal demand peaks in Q2 and Q4',
            'Growing interest from millennial demographics',
            'Limited competition in premium segment',
            'High customer lifetime value potential',
            'Strong social media engagement rates'
          ]
        })
        setIsLoading(false)
      }, 2000)
    }
  }, [niche])

  if (!niche) {
    return (
      <div className="text-center py-12">
        <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">No Niche Selected</h2>
        <p className="text-gray-600 mb-6">Please select a niche from the discovery page to view detailed analysis</p>
        <Button onClick={() => onViewChange('discovery')}>
          Go to Discovery
        </Button>
      </div>
    )
  }

  if (isLoading) {
    return (
      <Card>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-custom-primary border-t-transparent mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Analyzing {niche.name}</h3>
          <p className="text-gray-600">Generating comprehensive market analysis and insights...</p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">{niche.name}</h1>
          <p className="text-gray-600 mt-2">{niche.description}</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <Button onClick={() => onViewChange('risk')} variant="outline">
            <AlertTriangle className="w-4 h-4 mr-2" />
            View Risks
          </Button>
          <Button onClick={() => onViewChange('profitability')}>
            <DollarSign className="w-4 h-4 mr-2" />
            Profitability
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Demand Score</p>
              <p className="text-3xl font-bold text-green-600">{niche.demandScore}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Risk Level</p>
              <p className="text-3xl font-bold text-red-600">{niche.riskScore}%</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Market Size</p>
              <p className="text-3xl font-bold text-gray-900">{niche.marketSize}</p>
            </div>
            <Users className="w-8 h-8 text-custom-primary" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Growth Rate</p>
              <p className="text-3xl font-bold text-custom-accent">{niche.growthRate}</p>
            </div>
            <DollarSign className="w-8 h-8 text-custom-accent" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Demand Trend */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Demand Trend Analysis</h3>
          <Chart data={analysisData.demandTrend} type="line" />
        </Card>

        {/* Competition Analysis */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Competition Landscape</h3>
          <Chart data={analysisData.competitionAnalysis} type="pie" />
        </Card>
      </div>

      {/* Demographics */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Target Demographics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Age Distribution</h4>
            <div className="space-y-2">
              {analysisData.demographics.ageGroups.map((group, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{group.group}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-custom-primary h-2 rounded-full"
                        style={{ width: `${group.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-8">{group.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-3">Geographic Distribution</h4>
            <div className="space-y-2">
              {analysisData.demographics.geography.map((region, index) => (
                <div key={index} className="text-sm text-gray-600">
                  {region}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-3">Income Levels</h4>
            <div className="space-y-2">
              {analysisData.demographics.income.map((income, index) => (
                <div key={index} className="text-sm text-gray-600">
                  {income}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Key Insights */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {analysisData.insights.map((insight, index) => (
            <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
              <Eye className="w-5 h-5 text-custom-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-gray-700">{insight}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Keywords */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Related Keywords</h3>
        <div className="flex flex-wrap gap-2">
          {niche.keywords.map((keyword, index) => (
            <span
              key={index}
              className="px-3 py-2 bg-custom-primary text-white text-sm rounded-lg"
            >
              {keyword}
            </span>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default NicheAnalysis