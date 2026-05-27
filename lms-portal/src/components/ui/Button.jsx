export default function Button({ children, variant = 'primary', size = 'md', className = '', type = 'button', disabled = false, onClick }) {
  const sizeClass = size === 'lg' ? 'px-8 py-4 text-sm' : 'px-6 py-3 text-xs'
  const variantClass = variant === 'secondary' ? 'btn-forest-secondary' : 'btn-forest-primary'

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`btn-forest ${variantClass} ${sizeClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  )
}
