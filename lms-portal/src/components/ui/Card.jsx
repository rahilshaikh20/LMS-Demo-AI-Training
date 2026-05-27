export default function Card({ children, className = '', interactive = false }) {
  return (
    <div
      className={`card-noir p-6 shadow-forest sm:p-8 ${interactive ? 'transition-transform duration-[1.2s] ease-premium hover:scale-[1.02] hover:border-white/20' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
