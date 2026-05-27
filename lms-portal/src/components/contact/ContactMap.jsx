import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import { OFFICE_ADDRESS, mapsEmbedUrl } from '../../data/contactInfo'

export default function ContactMap() {
  return (
    <Reveal delay={300}>
      <Card className="!bg-zinc-900/40 overflow-hidden p-0">
        <div className="border-b border-white/10 px-6 py-4 sm:px-8">
          <p className="label-upper text-accent">Find Us</p>
          <p className="mt-2 font-body text-sm leading-relaxed text-zinc-400">{OFFICE_ADDRESS}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block font-body text-sm font-semibold text-accent no-underline hover:text-red-400"
          >
            Open in Google Maps
          </a>
        </div>
        <div className="relative aspect-[16/10] w-full min-h-[280px] sm:min-h-[360px]">
          <iframe
            title="AI Skills 4 You office location"
            src={mapsEmbedUrl}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Card>
    </Reveal>
  )
}
