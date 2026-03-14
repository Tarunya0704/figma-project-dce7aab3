import React from 'react'

export type ButtonProps = {
  variant?:   'primary' | 'secondary' | 'ghost'
  size?:      'sm' | 'md' | 'lg'
  children?:  React.ReactNode
  onClick?:   () => void
  disabled?:  boolean
  className?: string
}

const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:   'bg-[#1c1442] text-white hover:opacity-90 active:opacity-80',
  secondary: 'border border-[#1c1442] text-[#1c1442] bg-transparent hover:bg-[#1c1442]/10',
  ghost:     'bg-transparent text-[#1c1442] hover:bg-[#1c1442]/10',
}

const sizeStyles: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-[40px] px-3 text-sm   rounded-[10px]',
  md: 'h-[52px] px-4 text-base  rounded-[10px]',
  lg: 'h-[54px] px-6 text-lg    rounded-[10px]',
}

export default function Button({
  variant   = 'primary',
  size      = 'md',
  children,
  onClick,
  disabled  = false,
  className = '',
}: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center font-medium
        transition-opacity select-none
        ${variantStyles[variant]} ${sizeStyles[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
        ${className}`}
    >
      {children}
    </button>
  )
}
