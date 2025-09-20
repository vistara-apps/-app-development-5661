import React, { useState, useEffect } from 'react'
import { DollarSign, TrendingUp, Target, Lightbulb, PieChart } from 'lucide-react'
import Card from './ui/Card'
import Chart from './ui/Chart'
import Button from './ui/Button'

const ProfitabilityOptimization = ({ niche }) => {
  const [profitData, setProfitData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedStrategy, setSelectedStrategy] = useState(null)

  useEffect(() => {
    if (niche) {
      setIsLoading(true)
      setTimeout(() => {
        setProfitData({
          revenueProjection: [
            { month: 'Month 1', revenue: 5000, costs: 3000, profit: 2000 },
            { month: 'Month 2', revenue: 8000, costs: 4000, profit: 4000 },
            { month: 'Month 3', revenue: 12000, costs: 5500, profit: 6500 },
            { month: 'Month 4', revenue: 18000, costs: 7000, profit: 11000 },
            { month: 'Month 5', revenue: 25000, costs: 9000, profit: 16000 },
            { month: 'Month 6', revenue: 35000, costs: 12000, profit: 23000 }
          ],
          pricingStrategies: [
            {
              name: 'Premium Positioning',
              description: 'Target high-end customers with premium pricing',
              expectedMargin: '45-60%',
              customerBase: 'Smaller, high-value',
              risk: 'Medium',
              timeToImplement: '2-3 months',
              pros: ['Higher margins', 'Brand prestige', 'Lower competition'],
              cons: ['Smaller market', 'Higher marketing costs', 'Brand positioning required']
            },
            {
              name: 'Value-Based Pricing',
              description: 'Price based on customer perceived value',
              expectedMargin: '35-50%',
              customerBase: 'Moderate size',
              risk: 'Low',
              timeToImplement: '1-2 months',
              pros: ['Customer-centric', 'Flexible pricing', 'Good margins'],
              cons: ['Complex to implement', 'Requires customer research', 'Market education needed']
            },
            {
              name: 'Competitive Pricing',
              description: 'Match or slightly undercut competitor prices',
              expectedMargin: '25-35%',
              customerBase: 'Large',
              risk: 'Low',
              timeToImplement: '1 month',
              pros: ['Quick market entry', 'Large customer base', 'Easy to implement'],
              cons: ['Lower margins', 'Price wars risk', 'Commoditization']
            }
          ],
          optimizationTactics: [
            {
              category: 'Cost Reduction',
              tactics: [
                'Negotiate better supplier rates',
                'Automate repetitive processes',
                'Optimize inventory management',
                'Reduce overhead expenses'
              ]
            },
            {
              category: 'Revenue Enhancement',
              tactics: [
                'Upsell and cross-sell strategies',
                'Subscription or recurring revenue models',
                'Geographic expansion',
                'Product line extensions'
              ]
            },
            {
              category: 'Operational Efficiency',
              tactics: [
                'Streamline fulfillment processes',
                'Implement customer self-service',
                'Optimize marketing spend',
                'Improve conversion rates'
              ]
            }
          ],
          keyMetrics: {
            breakEvenPoint: '3.2 months',
            paybackPeriod: '8 months',
            projectedROI: '285%',
            customerLifetimeValue: '$850',
            customerAcquisitionCost: '$120'
          }
        })
        setIsLoading(false)
      }, 2000)
    }
  }, [niche])

  if (!niche) {
    return (
      <div className="text-center py-12">
        <DollarSign className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">No Niche Selected</h2>
        <p className="text-gray-600">Please select a niche to view profitability optimization strategies</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <Card>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-custom-primary border-t-transparent mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Optimizing Profitability for {niche.name}</h3>
          <p className="text-gray-600">Analyzing revenue models and cost optimization strategies...</p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Profitability Optimization</h1>
          <p className="text-gray-600 mt-2">Maximize revenue and optimize costs for {niche.name}</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Break-Even Point</p>
            <p className="text-2xl font-bold text-custom-primary">{profitData.keyMetrics.breakEvenPoint}</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Payback Period</p>
            <p className="text-2xl font-bold text-custom-accent">{profitData.keyMetrics.paybackPeriod}</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Projected ROI</p>
            <p className="text-2xl font-bold text-green-600">{profitData.keyMetrics.projectedROI}</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Customer LTV</p>
            <p className="text-2xl font-bold text-purple-600">{profitData.keyMetrics.customerLifetimeValue}</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">CAC</p>
            <p className="text-2xl font-bold text-red-600">{profitData.keyMetrics.customerAcquisitionCost}</p>
          </div>
        </Card>
      </div>

      {/* Revenue Projection */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">6-Month Revenue Projection</h3>
        <Chart data={profitData.revenueProjection} type="bar" />
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-sm text-gray-600">Total Revenue (6M)</p>
            <p className="text-lg font-bold text-green-600">$103,000</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Costs (6M)</p>
            <p className="text-lg font-bold text-red-600">$40,500</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Net Profit (6M)</p>
            <p className="text-lg font-bold text-custom-primary">$62,500</p>
          </div>
        </div>
      </Card>

      {/* Pricing Strategies */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Pricing Strategy Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {profitData.pricingStrategies.map((strategy, index) => (
            <div
              key={index}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                selectedStrategy === index
                  ? 'border-custom-primary bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedStrategy(selectedStrategy === index ? null : index)}
            >
              <h4 className="font-semibold text-gray-900 mb-2">{strategy.name}</h4>
              <p className="text-sm text-gray-600 mb-3">{strategy.description}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Expected Margin:</span>
                  <span className="font-medium">{strategy.expectedMargin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Customer Base:</span>
                  <span className="font-medium">{strategy.customerBase}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Risk Level:</span>
                  <span className={`font-medium ${
                    strategy.risk === 'Low' ? 'text-green-600' : 
                    strategy.risk === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {strategy.risk}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Implementation:</span>
                  <span className="font-medium">{strategy.timeToImplement}</span>
                </div>
              </div>

              {selectedStrategy === index && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-green-800 mb-2">Pros:</h5>
                      <ul className="text-xs text-green-700 space-y-1">
                        {strategy.pros.map((pro, i) => (
                          <li key={i}>• {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-red-800 mb-2">Cons:</h5>
                      <ul className="text-xs text-red-700 space-y-1">
                        {strategy.cons.map((con, i) => (
                          <li key={i}>• {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Optimization Tactics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {profitData.optimizationTactics.map((category, index) => (
          <Card key={index}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-custom-primary bg-opacity-10 rounded-lg">
                {category.category === 'Cost Reduction' && <DollarSign className="w-5 h-5 text-custom-primary" />}
                {category.category === 'Revenue Enhancement' && <TrendingUp className="w-5 h-5 text-custom-primary" />}
                {category.category === 'Operational Efficiency' && <Target className="w-5 h-5 text-custom-primary" />}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{category.category}</h3>
            </div>
            <div className="space-y-2">
              {category.tactics.map((tactic, tacticIndex) => (
                <div key={tacticIndex} className="flex items-start space-x-2">
                  <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{tactic}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Action Plan */}
      <Card>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">90-Day Action Plan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs mr-2">1</div>
              Days 1-30: Foundation
            </h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Set up pricing structure</li>
              <li>• Establish cost tracking systems</li>
              <li>• Define key performance metrics</li>
              <li>• Launch initial marketing campaigns</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs mr-2">2</div>
              Days 31-60: Optimization
            </h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Analyze customer feedback</li>
              <li>• Optimize conversion rates</li>
              <li>• Implement cost reduction tactics</li>
              <li>• Test pricing strategies</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs mr-2">3</div>
              Days 61-90: Scaling
            </h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Scale successful campaigns</li>
              <li>• Expand product offerings</li>
              <li>• Implement automation</li>
              <li>• Plan next quarter growth</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ProfitabilityOptimization