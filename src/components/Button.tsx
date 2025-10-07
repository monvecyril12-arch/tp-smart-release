import React from 'react'

type Props = {
  children: React.ReactNode,
  variant?: 'primary'|'ghost'|'amber'|'cta'|'neutral',
  onClick?: () => void,
  className?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const VARIANT_CLASSES: Record<string,string> = {
  primary: 'bg-brand-primary text-white rounded-lg px-3 py-1.5 shadow',
  amber: 'bg-brand-gold text-black rounded-full px-4 py-2 font-semibold shadow-glow',
  cta: 'bg-cta text-white rounded-lg px-4 py-2 font-semibold',
  ghost: 'bg-transparent border border-white/10 text-white rounded-lg px-3 py-1.5',
  neutral: 'bg-white/5 text-white rounded-lg px-3 py-1.5'
}

export default function Button({ children, variant='primary', onClick, className='', ...props }: Props){
  const cls = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  return (
    <button onClick={onClick} className={`${cls} ${className}`.trim()} {...props}>{children}</button>
  )
}
