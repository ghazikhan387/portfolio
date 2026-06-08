import { Spinner } from './Spinner'

const variants = {
  primary:
    'bg-primary-container text-white hover:brightness-110 active:brightness-90',
  ghost:
    'bg-transparent text-on-surface hover:bg-surface-container active:bg-surface-container-low',
  danger:
    'bg-error text-white hover:brightness-110 active:brightness-90',
}

const sizes = {
  sm: 'px-3 py-1.5 text-label-mono',
  md: 'px-5 py-2.5 text-label-mono',
  lg: 'px-6 py-3 text-label-mono',
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  )
}
