export default function FloatingImage({ src, alt, className = '' }) {
  return (
    <div className={`floating-image shadow-forest ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
    </div>
  )
}
