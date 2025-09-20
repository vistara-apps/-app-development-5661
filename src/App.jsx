import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import NicheDiscovery from './components/NicheDiscovery'
import NicheAnalysis from './components/NicheAnalysis'
import RiskAssessment from './components/RiskAssessment'
import ProfitabilityOptimization from './components/ProfitabilityOptimization'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedNiche, setSelectedNiche] = useState(null)
  const [userPreferences, setUserPreferences] = useState({
    interests: [],
    experience: '',
    budget: '',
    location: ''
  })

  const handleNicheSelect = (niche) => {
    setSelectedNiche(niche)
    setCurrentView('analysis')
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onViewChange={setCurrentView} selectedNiche={selectedNiche} />
      case 'discovery':
        return (
          <NicheDiscovery 
            onNicheSelect={handleNicheSelect}
            userPreferences={userPreferences}
            setUserPreferences={setUserPreferences}
          />
        )
      case 'analysis':
        return <NicheAnalysis niche={selectedNiche} onViewChange={setCurrentView} />
      case 'risk':
        return <RiskAssessment niche={selectedNiche} />
      case 'profitability':
        return <ProfitabilityOptimization niche={selectedNiche} />
      default:
        return <Dashboard onViewChange={setCurrentView} selectedNiche={selectedNiche} />
    }
  }

  return (
    <div className="min-h-screen bg-custom-bg">
      <Header />
      <div className="flex">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 ml-0 sm:ml-64">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App