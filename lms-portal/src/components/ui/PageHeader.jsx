import Reveal from './Reveal'

export default function PageHeader({ label, title, description }) {
  return (
    <div className="mb-12 text-center">
      <Reveal>
        <p className="label-upper mb-3 text-zinc-500">{label}</p>
      </Reveal>
      <Reveal delay={100}>
        <h1 className="heading-section">{title}</h1>
      </Reveal>
      {description && (
        <Reveal delay={200}>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base text-zinc-400">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
