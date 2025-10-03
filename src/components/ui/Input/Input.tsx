import React, { forwardRef } from 'react'
import './Input.css'

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  error?: string
  helperText?: string
  variant?: 'default' | 'filled'
  size?: 'sm' | 'md' | 'lg'
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  variant = 'default',
  size = 'md',
  leftIcon,
  rightIcon,
  className = '',
  id,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
  
  const baseClasses = 'input-wrapper'
  const variantClasses = `input-wrapper--${variant}`
  const sizeClasses = `input-wrapper--${size}`
  const errorClasses = error ? 'input-wrapper--error' : ''
  const iconClasses = (leftIcon || rightIcon) ? 'input-wrapper--with-icons' : ''
  
  const wrapperClasses = [
    baseClasses,
    variantClasses,
    sizeClasses,
    errorClasses,
    iconClasses,
    className
  ].filter(Boolean).join(' ')

  return (
    <div className={wrapperClasses}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
        </label>
      )}
      
      <div className="input-container">
        {leftIcon && (
          <span className="input-icon input-icon--left">
            {leftIcon}
          </span>
        )}
        
        <input
          ref={ref}
          id={inputId}
          className="input-field"
          {...props}
        />
        
        {rightIcon && (
          <span className="input-icon input-icon--right">
            {rightIcon}
          </span>
        )}
      </div>
      
      {(error || helperText) && (
        <div className="input-feedback">
          {error ? (
            <span className="input-error">{error}</span>
          ) : (
            <span className="input-helper">{helperText}</span>
          )}
        </div>
      )}
    </div>
  )
})

Input.displayName = 'Input'
