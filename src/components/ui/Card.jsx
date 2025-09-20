import React from 'react'

const Card = ({ children, className = '', variant = 'default' }) => {
  const baseClasses = 'bg-custom-surface rounded-lg shadow-card border border-gray-200'
  const variantClasses = {
    default: 'p-6',
    elevated: 'p-6 shadow-lg'
  }

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  )
}

export default Card