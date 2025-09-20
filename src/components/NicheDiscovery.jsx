import React, { useState } from 'react'
import { Search, Filter, Sparkles, TrendingUp, AlertCircle } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const NicheDiscovery = ({ onNicheSelect, userPreferences, setUserPreferences }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [discoveredNiches, setDiscoveredNiches] = useState([])
  const [showOnboarding, setShowOnboarding] = useState(!userPreferences.interests.length)

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockNiches = [
        {
          id: 1,
          name: 'Sustainable Pet Products',
          description: 'Eco-friendly pet accessories and food for environmentally conscious pet owners',
          demandScore: 85,
          riskScore: 28,
          profitability: 'High',
          keywords: ['eco-friendly pets', 'sustainable pet food', 'biodegradable toys'],
          marketSize: '$2.1B',
          growthRate: '+15%',
          competition: 'Medium'
        },
        {
          id: 2,
          name: 'Remote Work Wellness',
          description: 'Mental health and productivity tools for remote workers',
          demandScore: 76,
          riskScore: 35,
          profitability: 'Medium',
          keywords: ['remote work burnout', 'home office wellness', 'virtual team building'],
          marketSize: '$850M',
          growthRate: '+22%',
          competition: 'High'
        },
        {
          id: 3,
          name: 'Plant-Based Skincare',
          description: 'Natural skincare products made from botanical ingredients',
          demandScore: 92,
          riskScore: 42,
          profitability: 'High',
          keywords: ['natural skincare', 'plant-based beauty', 'organic cosmetics'],
          marketSize: '$1.8B',
          growthRate: '+18%',
          competition: 'Medium'
        }
      ]
      setDiscoveredNiches(mockNiches)
      setIsAnalyzing(false)
    }, 3000)
  }

  const handleOnboardingComplete = () => {
    setShowOnboarding(false)
    handleAnalyze()
  }

  if (showOnboarding) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-custom-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Welcome to NicheSeeker AI</h2>
            <p className="text-gray-600 mt-2">Tell us about your interests to discover personalized niche opportunities</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What are your business interests? (comma-separated)
              </label>
              <Input
                placeholder="e.g., sustainable products, technology, health & wellness"
                value={userPreferences.interests.join(', ')}
                onChange={(e) => setUserPreferences({
                  ...userPreferences,
                  interests: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your experience level
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-primary focus:border-transparent"
                value={userPreferences.experience}
                onChange={(e) => setUserPreferences({
                  ...userPreferences,
                  experience: e.target.value
                })}
              >
                <option value="">Select experience level</option>
                <option value="beginner">Beginner (0-2 years)</option>
                <option value="intermediate">Intermediate (3-5 years)</option>
                <option value="expert">Expert (5+ years)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Available budget
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-primary focus:border-transparent"
                value={userPreferences.budget}
                onChange={(e) => setUserPreferences({
                  ...userPreferences,
                  budget: e.target.value
                })}
              >
                <option value="">Select budget range</option>
                <option value="under-1k">Under $1,000</option>
                <option value="1k-5k">$1,000 - $5,000</option>
                <option value="5k-25k">$5,000 - $25,000</option>
                <option value="25k-plus">$25,000+</option>
              </select>
            </div>

            <Button
              onClick={handleOnboardingComplete}
              disabled={!userPreferences.interests.length || !userPreferences.experience}
              className="w-full"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Discover My Niches
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Niche Discovery</h1>
          <p className="text-gray-600 mt-2">Find profitable market opportunities with AI-powered insights</p>
        </div>
      </div>

      {/* Search and Filter */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search for specific industries, trends, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={Search}
            />
          </div>
          <Button onClick={handleAnalyze} disabled={isAnalyzing}>
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Analyze Market
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* User Preferences Summary */}
      {userPreferences.interests.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Preferences</h3>
          <div className="flex flex-wrap gap-2">
            {userPreferences.interests.map((interest, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-custom-primary text-white text-sm rounded-full"
              >
                {interest}
              </span>
            ))}
          </div>
          <div className="mt-3 text-sm text-gray-600">
            Experience: {userPreferences.experience} • Budget: {userPreferences.budget}
          </div>
        </Card>
      )}

      {/* Results */}
      {isAnalyzing ? (
        <Card>
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-custom-primary border-t-transparent mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Analyzing Market Opportunities</h3>
            <p className="text-gray-600">Our AI is processing market data, trends, and competition analysis...</p>
          </div>
        </Card>
      ) : discoveredNiches.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {discoveredNiches.map((niche) => (
            <Card key={niche.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{niche.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{niche.description}</p>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-medium ${
                  niche.profitability === 'High' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {niche.profitability}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Demand Score</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${niche.demandScore}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{niche.demandScore}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Risk Score</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-500 h-2 rounded-full"
                        style={{ width: `${niche.riskScore}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{niche.riskScore}%</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                <div>
                  <p className="text-gray-600">Market Size</p>
                  <p className="font-semibold">{niche.marketSize}</p>
                </div>
                <div>
                  <p className="text-gray-600">Growth Rate</p>
                  <p className="font-semibold text-green-600">{niche.growthRate}</p>
                </div>
                <div>
                  <p className="text-gray-600">Competition</p>
                  <p className="font-semibold">{niche.competition}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Key Keywords:</p>
                <div className="flex flex-wrap gap-1">
                  {niche.keywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => onNicheSelect(niche)}
                variant="outline"
                className="w-full"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Analyze This Niche
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Discover Niches</h3>
            <p className="text-gray-600">Click "Analyze Market" to discover profitable niche opportunities based on your preferences</p>
          </div>
        </Card>
      )}
    </div>
  )
}

export default NicheDiscovery