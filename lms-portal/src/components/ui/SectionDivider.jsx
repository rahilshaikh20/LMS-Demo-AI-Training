import Reveal from './Reveal'

export default function SectionDivider({ title, subtitle }) {
  return (
    <div className="section-block px-4 py-10 text-center sm:px-6">
      <Reveal>
        <h2 className="heading-section">
          {title.split(' ').length > 1 ? (
            <>
              {title.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-accent">{title.split(' ').slice(-1)}</span>
            </>
          ) : (
            title
          )}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={100}>
          <p className="mt-3 font-body text-sm text-zinc-500">{subtitle}</p>
        </Reveal>
      )}
    </div>
  )
}
