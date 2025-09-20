import React from 'react'
import { BarChart3, Compass, TrendingUp, Shield, DollarSign, Home } from 'lucide-react'

const Sidebar = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'discovery', label: 'Niche Discovery', icon: Compass },
    { id: 'analysis', label: 'Market Analysis', icon: BarChart3 },
    { id: 'risk', label: 'Risk Assessment', icon: Shield },
    { id: 'profitability', label: 'Profitability', icon: DollarSign },
  ]

  return (
    <aside className="fixed left-0 top-16 h-full w-64 bg-custom-surface border-r border-gray-200 shadow-sm z-40 hidden sm:block">
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-300 ${
                currentView === item.id
                  ? 'bg-custom-primary text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-gradient-to-r from-custom-primary to-custom-accent p-4 rounded-lg text-white">
          <h3 className="font-semibold text-sm">Upgrade to Premium</h3>
          <p className="text-xs opacity-90 mt-1">Get advanced insights and unlimited analyses</p>
          <button className="mt-2 w-full bg-white text-custom-primary py-2 px-3 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar