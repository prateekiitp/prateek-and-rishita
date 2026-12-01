import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, MapPin, X, ChevronLeft, ChevronRight, Heart, Share2, ArrowUp, ExternalLink } from 'lucide-react'
import type { weddingConfig as WeddingConfigType } from '../config/wedding.config'

/* ── Utility hooks ───────────────────────────────────────────────── */

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.15 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

function useCountdown(targetISO: string) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, done: false })
  useEffect(() => {
    const target = new Date(targetISO).getTime()
    const tick = () => {
      const diff = target - Date.now()
      if (diff <= 0) { setTime({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true }); return }
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
        done: false,
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetISO])
  return time
}

/* ── Shared decorative components ────────────────────────────────── */

const GoldDivider = ({ symbol = '❋' }: { symbol?: string }) => (
  <div className="flex items-center gap-3 w-full my-6">
    <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A85C)' }} />
    <span className="font-heading text-sm" style={{ color: '#C9A85C' }}>{symbol}</span>
    <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, #C9A85C, transparent)' }} />
  </div>
)

function SectionHeading({ subtitle, title }: { subtitle: string; title: string }) {
  return (
    <div className="text-center mb-8">
      <p className="font-heading text-xs tracking-widest uppercase mb-2" style={{ color: '#C9A85C', letterSpacing: '0.3em' }}>
        {subtitle}
      </p>
      <h2 className="font-display font-light" style={{ fontSize: 32, color: '#7B1829' }}>
        {title}
      </h2>
      <div className="flex items-center justify-center gap-2 mt-3">
        <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, #C9A85C)' }} />
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C9A85C' }} />
        <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, #C9A85C, transparent)' }} />
      </div>
    </div>
  )
}

function RevealSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

/* ── Section: Hero ───────────────────────────────────────────────── */

function WeddingHero({ config }: { config: typeof WeddingConfigType }) {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center overflow-hidden"
      style={{ background: 'linear-gradient(170deg, #FFF8E8 0%, #FDF5E6 60%, #F5EDD5 100%)' }}
    >
      {/* Background mandala */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 400 400" width="400" height="400">
          {[80, 120, 160, 200].map((r, i) => (
            <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#8B6914" strokeWidth={i === 0 ? 1 : 0.5} />
          ))}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180
            return (
              <line
                key={deg}
                x1={200 + 70 * Math.cos(rad)} y1={200 + 70 * Math.sin(rad)}
                x2={200 + 200 * Math.cos(rad)} y2={200 + 200 * Math.sin(rad)}
                stroke="#8B6914" strokeWidth="0.4"
              />
            )
          })}
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-sm mx-auto"
      >
        {/* Om & blessing */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="font-devanagari text-4xl mb-1" style={{ color: '#C9A85C' }}>ॐ</div>
          <p className="font-devanagari text-base" style={{ color: '#8B6914' }}>{config.couple.blessingDevanagari}</p>
          <p className="font-heading text-xs tracking-widest uppercase mt-1 mb-6" style={{ color: '#C9A85C', letterSpacing: '0.25em' }}>
            {config.couple.blessing}
          </p>
        </motion.div>

        <GoldDivider symbol="✦" />

        {/* Names — the hero */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
          <div className="font-heading text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A85C', letterSpacing: '0.3em' }}>
            {config.couple.tagline}
          </div>
          <h1 className="font-display font-light" style={{ fontSize: 52, color: '#7B1829', lineHeight: 1.1 }}>
            {config.couple.groom.firstName}
          </h1>
          <div className="flex items-center justify-center gap-4 my-2">
            <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, #C9A85C)' }} />
            <Heart size={16} style={{ color: '#C9A85C' }} fill="#C9A85C" />
            <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, #C9A85C, transparent)' }} />
          </div>
          <h1 className="font-display font-light" style={{ fontSize: 52, color: '#7B1829', lineHeight: 1.1 }}>
            {config.couple.bride.firstName}
          </h1>
        </motion.div>

        <GoldDivider symbol="❋" />

        {/* Date & venue */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
          <p className="font-body italic text-lg" style={{ color: '#8B6914' }}>
            {config.wedding.dateDisplay}
          </p>
          <p className="font-body text-sm mt-1" style={{ color: '#A0876A' }}>
            {config.wedding.day} · {config.wedding.time}
          </p>
          <p className="font-heading text-xs tracking-widest uppercase mt-2" style={{ color: '#C9A85C', letterSpacing: '0.2em' }}>
            Lavanya Grand · New Delhi
          </p>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="mt-10"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-1" style={{ color: '#C9A85C', opacity: 0.6 }}>
            <span className="font-heading text-xs tracking-widest">SCROLL</span>
            <div className="w-px h-8" style={{ background: 'linear-gradient(180deg, #C9A85C, transparent)' }} />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ── Section: Invitation message + families ──────────────────────── */

function FamilySection({ config }: { config: typeof WeddingConfigType }) {
  const { ref, visible } = useReveal()
  return (
    <section
      className="px-6 py-16"
      style={{ background: 'linear-gradient(180deg, #FDF5E6, #FFF8E8)' }}
    >
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''} max-w-sm mx-auto text-center`}>
        <SectionHeading subtitle="With Blessings" title="Our Families" />

        <p className="font-body italic text-sm leading-relaxed mb-10" style={{ color: '#5D3A2A' }}>
          {config.couple.invitationMessage}
        </p>

        <div className="grid grid-cols-2 gap-8">
          {/* Groom's family */}
          <div className="text-center">
            <div
              className="font-heading text-xs tracking-widest uppercase mb-3 pb-2"
              style={{ color: '#C9A85C', borderBottom: '1px solid rgba(201,168,92,0.3)' }}
            >
              Groom&apos;s Family
            </div>
            <p className="font-display font-semibold text-lg leading-tight" style={{ color: '#7B1829' }}>
              {config.couple.groom.firstName} {config.couple.groom.lastName}
            </p>
            <div className="mt-3 space-y-1">
              <p className="font-body text-xs" style={{ color: '#5D3A2A' }}>{config.couple.groom.father}</p>
              <p className="font-body text-xs" style={{ color: '#5D3A2A' }}>{config.couple.groom.mother}</p>
            </div>
          </div>

          {/* Bride's family */}
          <div className="text-center">
            <div
              className="font-heading text-xs tracking-widest uppercase mb-3 pb-2"
              style={{ color: '#C9A85C', borderBottom: '1px solid rgba(201,168,92,0.3)' }}
            >
              Bride&apos;s Family
            </div>
            <p className="font-display font-semibold text-lg leading-tight" style={{ color: '#7B1829' }}>
              {config.couple.bride.firstName} {config.couple.bride.lastName}
            </p>
            <div className="mt-3 space-y-1">
              <p className="font-body text-xs" style={{ color: '#5D3A2A' }}>{config.couple.bride.father}</p>
              <p className="font-body text-xs" style={{ color: '#5D3A2A' }}>{config.couple.bride.mother}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Section: Countdown ──────────────────────────────────────────── */

function pad(n: number) { return String(n).padStart(2, '0') }

function CountdownSection({ config }: { config: typeof WeddingConfigType }) {
  const time = useCountdown(config.wedding.dateISO)
  const { ref, visible } = useReveal()

  const tiles = [
    { value: pad(time.days), label: 'Days' },
    { value: pad(time.hours), label: 'Hours' },
    { value: pad(time.minutes), label: 'Mins' },
    { value: pad(time.seconds), label: 'Secs' },
  ]

  return (
    <section className="px-6 py-16 text-center" style={{ background: '#FFF8E8' }}>
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''} max-w-sm mx-auto`}>
        <SectionHeading subtitle="Counting Down" title="Until We Say I Do" />

        {time.done ? (
          <div className="font-display text-2xl" style={{ color: '#7B1829' }}>
            🎉 Today is the day! Congratulations! 🎉
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {tiles.map(({ value, label }) => (
              <div key={label} className="countdown-tile p-3 text-center rounded">
                <div className="font-display font-light" style={{ fontSize: 36, color: '#7B1829', lineHeight: 1 }}>
                  {value}
                </div>
                <div className="font-heading text-xs tracking-widest mt-1" style={{ color: '#C9A85C' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="font-body italic text-sm mt-4" style={{ color: '#8B6914' }}>
          {config.wedding.dateDisplay} · {config.wedding.time} IST
        </p>
      </div>
    </section>
  )
}

/* ── Section: Event Timeline ─────────────────────────────────────── */

function generateICS(event: (typeof WeddingConfigType.events)[number], venue: { name: string; address: string; area: string }) {
  const dateMap: Record<string, string> = {
    'January 27, 2027': '20270127',
    'January 29, 2027': '20270129',
    '27 January 2027': '20270127',
    '29 January 2027': '20270129',
  }
  const dateStr = dateMap[event.date] ?? '20270127'
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART;TZID=Asia/Kolkata:${dateStr}T200000`,
    `DTEND;TZID=Asia/Kolkata:${dateStr}T230000`,
    `SUMMARY:${event.name} — Prateek & Rishita`,
    `LOCATION:${venue.name}, ${venue.address}, ${venue.area}`,
    `DESCRIPTION:${event.name} of Prateek & Rishita`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
}

function downloadEventICS(event: (typeof WeddingConfigType.events)[number], venue: { name: string; address: string; area: string }) {
  const blob = new Blob([generateICS(event, venue)], { type: 'text/calendar' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${event.id}-PrateekRishita.ics`
  a.click()
  URL.revokeObjectURL(url)
}

function EventCard({ event, venue }: { event: (typeof WeddingConfigType.events)[number]; venue: { name: string; address: string; area: string; mapsUrl: string } }) {
  const { ref, visible } = useReveal()
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''} event-card rounded-lg p-5 mb-5`}>
      <div className="flex items-start gap-3">
        <div className="text-2xl">{event.emoji}</div>
        <div className="flex-1">
          <h3 className="font-heading tracking-wide" style={{ color: '#7B1829', fontSize: 15 }}>
            {event.name}
          </h3>
          <p className="font-body text-xs mt-1" style={{ color: '#8B6914' }}>
            {event.day}, {event.date}
          </p>
          <p className="font-heading text-xs tracking-wider mt-0.5" style={{ color: '#C9A85C' }}>
            {event.time} onwards
          </p>
        </div>
      </div>

      <div className="mt-4 pl-9 space-y-2">
        <div className="flex items-start gap-2">
          <MapPin size={13} style={{ color: '#C9A85C', marginTop: 2, flexShrink: 0 }} />
          <div>
            <p className="font-body text-sm font-medium" style={{ color: '#5D3A2A' }}>{venue.name}</p>
            <p className="font-sans text-xs" style={{ color: '#8B6914' }}>{venue.address}</p>
            <p className="font-sans text-xs" style={{ color: '#8B6914' }}>{venue.area}</p>
          </div>
        </div>

        {event.dresscode && (
          <p className="font-sans text-xs" style={{ color: '#8B6914' }}>
            <span className="font-semibold">Dress code:</span> {event.dresscode}
          </p>
        )}

        {event.description && (
          <p className="font-body italic text-xs leading-relaxed" style={{ color: '#A0876A' }}>
            {event.description}
          </p>
        )}
      </div>

      <div className="mt-4 pl-9 flex gap-2">
        <a
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 py-2 px-3 rounded text-xs font-heading tracking-wide transition-all"
          style={{ background: 'linear-gradient(135deg, #C9A85C, #8B6914)', color: '#FFF8E8' }}
        >
          <MapPin size={12} />
          Directions
        </a>
        <button
          onClick={() => downloadEventICS(event, venue)}
          className="flex items-center gap-1.5 py-2 px-3 rounded text-xs font-heading tracking-wide border transition-all"
          style={{ borderColor: '#C9A85C', color: '#8B6914', background: 'rgba(201,168,92,0.08)' }}
        >
          <Calendar size={12} />
          Add to Cal
        </button>
      </div>
    </div>
  )
}

function EventsSection({ config }: { config: typeof WeddingConfigType }) {
  return (
    <section className="px-6 py-16" style={{ background: 'linear-gradient(180deg, #FDF5E6, #FFF8E8)' }}>
      <div className="max-w-sm mx-auto">
        <RevealSection>
          <SectionHeading subtitle="Join Us For" title="Celebrations" />
        </RevealSection>
        {config.events.map((event) => (
          <EventCard key={event.id} event={event} venue={config.venues[event.venueId as keyof typeof config.venues]} />
        ))}
      </div>
    </section>
  )
}

/* ── Section: Venue ──────────────────────────────────────────────── */

function VenueSection({ config }: { config: typeof WeddingConfigType }) {
  const venue = config.venues['lavanya-grand']
  return (
    <section className="px-6 py-16 text-center" style={{ background: '#FFF8E8' }}>
      <RevealSection className="max-w-sm mx-auto">
        <SectionHeading subtitle="Find Us At" title="The Venue" />

        <div
          className="rounded-lg p-6 text-left"
          style={{ background: 'linear-gradient(135deg, #FFF8E8, #FDF5E6)', border: '1px solid rgba(201,168,92,0.3)' }}
        >
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
              style={{ background: 'linear-gradient(135deg, #C9A85C, #8B6914)' }}
            >
              <MapPin size={18} color="#FFF8E8" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-xl" style={{ color: '#7B1829' }}>{venue.name}</h3>
              <p className="font-sans text-sm mt-1" style={{ color: '#5D3A2A' }}>{venue.address}</p>
              <p className="font-sans text-sm" style={{ color: '#5D3A2A' }}>{venue.area}</p>
              <p className="font-sans text-sm font-medium" style={{ color: '#C9A85C' }}>PIN: {venue.pincode}</p>
              {venue.landmark && (
                <p className="font-body italic text-xs mt-1" style={{ color: '#8B6914' }}>📍 {venue.landmark}</p>
              )}
            </div>
          </div>
        </div>

        <a
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 w-full flex items-center justify-center gap-2 py-3.5 rounded-sm font-heading text-sm tracking-widest transition-all"
          style={{ background: 'linear-gradient(135deg, #C9A85C, #8B6914)', color: '#FFF8E8' }}
        >
          <ExternalLink size={15} />
          Get Directions on Google Maps
        </a>
      </RevealSection>
    </section>
  )
}

/* ── Section: Photo Gallery ──────────────────────────────────────── */

function PhotoGallery({ config }: { config: typeof WeddingConfigType }) {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const { gallery } = config

  const prev = useCallback(() => {
    setLightbox((i) => (i === null ? null : (i - 1 + gallery.length) % gallery.length))
  }, [gallery.length])

  const next = useCallback(() => {
    setLightbox((i) => (i === null ? null : (i + 1) % gallery.length))
  }, [gallery.length])

  // Swipe detection
  const touchStart = useRef<number | null>(null)
  const handleTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX }
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return
    const diff = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) { diff > 0 ? next() : prev() }
    touchStart.current = null
  }

  return (
    <section className="px-6 py-16" style={{ background: 'linear-gradient(180deg, #FDF5E6, #FFF8E8)' }}>
      <RevealSection className="max-w-sm mx-auto">
        <SectionHeading subtitle="Our Story" title="Together" />

        <div className="grid grid-cols-2 gap-2">
          {gallery.map((img, i) => (
            <div
              key={i}
              className="gallery-item aspect-[3/4] cursor-pointer rounded-lg overflow-hidden"
              style={{ border: '1.5px solid rgba(201,168,92,0.3)' }}
              onClick={() => setLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </RevealSection>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center lightbox-overlay"
            style={{ background: 'rgba(0,0,0,0.92)' }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(201,168,92,0.2)', border: '1px solid rgba(201,168,92,0.5)' }}
              onClick={() => setLightbox(null)}
            >
              <X size={18} color="#C9A85C" />
            </button>

            <button
              className="absolute left-3 w-10 h-10 rounded-full flex items-center justify-center z-10"
              style={{ background: 'rgba(201,168,92,0.2)' }}
              onClick={prev}
            >
              <ChevronLeft size={20} color="#C9A85C" />
            </button>

            <motion.img
              key={lightbox}
              src={gallery[lightbox].src}
              alt={gallery[lightbox].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            />

            <button
              className="absolute right-3 w-10 h-10 rounded-full flex items-center justify-center z-10"
              style={{ background: 'rgba(201,168,92,0.2)' }}
              onClick={next}
            >
              <ChevronRight size={20} color="#C9A85C" />
            </button>

            <div className="absolute bottom-6 flex gap-2">
              {gallery.map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full transition-all cursor-pointer"
                  style={{ background: i === lightbox ? '#C9A85C' : 'rgba(201,168,92,0.3)' }}
                  onClick={() => setLightbox(i)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ── Section: RSVP ───────────────────────────────────────────────── */

function RSVPSection({ config }: { config: typeof WeddingConfigType }) {
  return (
    <section className="px-6 py-16 text-center" style={{ background: '#FFF8E8' }}>
      <RevealSection className="max-w-sm mx-auto">
        <SectionHeading subtitle="Your Presence" title="RSVP" />

        <div
          className="rounded-lg p-8"
          style={{ background: 'linear-gradient(135deg, #FDF5E6, #F5EDD5)', border: '1px solid rgba(201,168,92,0.3)' }}
        >
          <div className="text-3xl mb-4">💌</div>
          <p className="font-body italic text-sm leading-relaxed" style={{ color: '#5D3A2A' }}>
            Your presence and blessings are the greatest gifts we could ask for. Please let us know if you can join us on our special day.
          </p>
          <div className="mt-6">
            <a
              href={config.rsvp.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full py-3.5 font-heading text-sm tracking-widest rounded-sm transition-all"
              style={{
                background: 'linear-gradient(135deg, #C9A85C, #8B6914)',
                color: '#FFF8E8',
                letterSpacing: '0.2em',
                boxShadow: '0 4px 15px rgba(139,105,20,0.35)',
              }}
            >
              Send My RSVP ✦
            </a>
          </div>
          <p className="font-sans text-xs mt-4" style={{ color: '#A0876A' }}>
            Kindly respond by 20th January 2027
          </p>
        </div>
      </RevealSection>
    </section>
  )
}

/* ── Section: Gifts ──────────────────────────────────────────────── */

function GiftsSection() {
  return (
    <section className="px-6 py-12 text-center" style={{ background: 'linear-gradient(180deg, #FDF5E6, #FFF8E8)' }}>
      <RevealSection className="max-w-sm mx-auto">
        <div
          className="rounded-lg p-8"
          style={{ background: 'rgba(201,168,92,0.06)', border: '1px solid rgba(201,168,92,0.2)' }}
        >
          <div className="text-3xl mb-3">🙏</div>
          <h3 className="font-heading text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A85C', letterSpacing: '0.3em' }}>
            Gifts & Blessings
          </h3>
          <p className="font-body italic text-sm leading-relaxed" style={{ color: '#5D3A2A' }}>
            Your presence and heartfelt blessings are the greatest gifts we could ask for. We look forward to celebrating this beautiful moment with you.
          </p>
        </div>
      </RevealSection>
    </section>
  )
}

/* ── Section: Footer ─────────────────────────────────────────────── */

function WeddingFooter({ config }: { config: typeof WeddingConfigType }) {
  const handleShare = () => {
    const text = `${config.whatsapp.shareMessage}${config.whatsapp.siteUrl}`
    if (navigator.share) {
      navigator.share({ title: `${config.couple.displayName} Wedding`, text, url: config.whatsapp.siteUrl }).catch(() => {})
    } else {
      navigator.clipboard.writeText(config.whatsapp.siteUrl).catch(() => {})
      alert('Link copied!')
    }
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(config.whatsapp.shareMessage + config.whatsapp.siteUrl)}`

  return (
    <footer
      className="px-6 py-16 text-center relative overflow-hidden"
      style={{ background: 'linear-gradient(170deg, #3D1A0E 0%, #5C1020 100%)' }}
    >
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="fpat" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="20" fill="none" stroke="#C9A85C" strokeWidth="0.5" />
              <circle cx="30" cy="30" r="2" fill="#C9A85C" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#fpat)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-sm mx-auto">
        <div className="font-devanagari text-2xl mb-2" style={{ color: '#C9A85C' }}>ॐ</div>

        <h2 className="font-display font-light" style={{ fontSize: 40, color: '#FFF8E8' }}>
          {config.couple.groom.firstName} & {config.couple.bride.firstName}
        </h2>

        <p className="font-body italic mt-2" style={{ color: 'rgba(201,168,92,0.8)', fontSize: 15 }}>
          {config.wedding.dateDisplay}
        </p>
        <p className="font-heading text-xs tracking-widest mt-1" style={{ color: 'rgba(201,168,92,0.6)', letterSpacing: '0.2em' }}>
          LAVANYA GRAND · NEW DELHI
        </p>

        <GoldDivider symbol="❋" />

        <p className="font-body italic text-sm leading-relaxed" style={{ color: 'rgba(255,248,232,0.75)' }}>
          We cannot wait to celebrate these beautiful moments with you. Your presence and blessings will make our special day even more memorable.
        </p>

        <div className="mt-8 space-y-3">
          {/* WhatsApp share */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-sm font-heading text-sm tracking-wider transition-all"
            style={{ background: '#25D366', color: '#fff' }}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Share via WhatsApp
          </a>

          {/* Share link */}
          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-sm font-heading text-sm tracking-wider border transition-all"
            style={{ borderColor: 'rgba(201,168,92,0.5)', color: '#C9A85C', background: 'rgba(201,168,92,0.08)' }}
          >
            <Share2 size={15} />
            Share Invitation
          </button>
        </div>

        <GoldDivider symbol="✦" />

        {/* Family names */}
        <div className="grid grid-cols-2 gap-6 text-xs" style={{ color: 'rgba(255,248,232,0.6)' }}>
          <div>
            <p className="font-heading tracking-wider mb-1" style={{ color: 'rgba(201,168,92,0.8)' }}>Groom&apos;s Family</p>
            <p className="font-body">{config.couple.groom.father}</p>
            <p className="font-body">{config.couple.groom.mother}</p>
          </div>
          <div>
            <p className="font-heading tracking-wider mb-1" style={{ color: 'rgba(201,168,92,0.8)' }}>Bride&apos;s Family</p>
            <p className="font-body">{config.couple.bride.father}</p>
            <p className="font-body">{config.couple.bride.mother}</p>
          </div>
        </div>

        {/* Back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="mt-8 flex items-center gap-2 mx-auto py-2 px-4 rounded-full text-xs font-heading tracking-wider transition-all"
          style={{ border: '1px solid rgba(201,168,92,0.3)', color: 'rgba(201,168,92,0.7)' }}
        >
          <ArrowUp size={12} />
          Back to Top
        </button>

        <p className="mt-6 font-sans text-xs" style={{ color: 'rgba(255,248,232,0.3)' }}>
          Made with <Heart size={10} className="inline" fill="currentColor" style={{ color: '#C9A85C' }} /> · {config.wedding.dateDisplay}
        </p>
      </div>
    </footer>
  )
}

/* ── Main Invitation ─────────────────────────────────────────────── */

export default function MainInvitation({ config }: { config: typeof WeddingConfigType }) {
  return (
    <div className="min-h-screen">
      <WeddingHero config={config} />
      <FamilySection config={config} />
      <CountdownSection config={config} />
      <EventsSection config={config} />
      <VenueSection config={config} />
      <PhotoGallery config={config} />
      <RSVPSection config={config} />
      <GiftsSection />
      <WeddingFooter config={config} />
    </div>
  )
}
