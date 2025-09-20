import React from 'react'

const Input = ({ placeholder, value, onChange, icon: Icon, className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      {Icon && (
        <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-custom-primary focus:border-transparent ${
          Icon ? 'pl-10' : ''
        }`}
      />
    </div>
  )
}

export default Input