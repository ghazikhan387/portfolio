export function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`bg-surface-container-lowest rounded-xl border border-outline-variant/50 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
