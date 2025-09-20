import React from 'react'

const Button = ({ children, onClick, disabled = false, variant = 'primary', className = '' }) => {
  const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center justify-center'
  
  const variantClasses = {
    primary: 'bg-custom-primary text-white hover:bg-blue-700 disabled:bg-gray-400',
    secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:bg-gray-100',
    outline: 'border border-custom-primary text-custom-primary hover:bg-custom-primary hover:text-white disabled:border-gray-300 disabled:text-gray-400'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button