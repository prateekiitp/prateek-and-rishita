import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Heart, Share2 } from 'lucide-react'
import type { weddingConfig as WeddingConfigType } from '../config/wedding.config'

interface Props {
  config: typeof WeddingConfigType
  onExplore: () => void
}

function generateICS(config: typeof WeddingConfigType): string {
  const start = config.wedding.dateISO.replace(/[-:]/g, '').replace('+05:30', '+0530')
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART;TZID=Asia/Kolkata:${start.slice(0, 15)}`,
    `DTEND;TZID=Asia/Kolkata:${start.slice(0, 15)}00`,
    `SUMMARY:${config.couple.displayName} Wedding`,
    `LOCATION:${config.venues['lavanya-grand'].name}, New Delhi`,
    `DESCRIPTION:${config.couple.invitationMessage}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

function downloadCalendar(config: typeof WeddingConfigType) {
  const ics = generateICS(config)
  const blob = new Blob([ics], { type: 'text/calendar' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'PrateekRishitaWedding.ics'
  a.click()
  URL.revokeObjectURL(url)
}

function shareInvitation(config: typeof WeddingConfigType) {
  const text = `${config.whatsapp.shareMessage}${config.whatsapp.siteUrl}`
  if (navigator.share) {
    navigator.share({ title: `${config.couple.displayName} Wedding`, text, url: config.whatsapp.siteUrl }).catch(() => {})
  } else {
    navigator.clipboard.writeText(text).catch(() => {})
    alert('Invitation link copied to clipboard!')
  }
}

const OrnametnalFrame = () => (
  <svg viewBox="0 0 320 380" className="absolute inset-0 w-full h-full pointer-events-none">
    {/* Outer frame */}
    <rect x="8" y="8" width="304" height="364" fill="none" stroke="#C9A85C" strokeWidth="1.2" strokeDasharray="6 4" />
    <rect x="16" y="16" width="288" height="348" fill="none" stroke="#C9A85C" strokeWidth="0.5" />

    {/* Corner ornaments */}
    {/* Top-left */}
    <circle cx="8" cy="8" r="4" fill="#C9A85C" />
    <line x1="8" y1="30" x2="8" y2="8" stroke="#C9A85C" strokeWidth="1.2" />
    <line x1="8" y1="8" x2="30" y2="8" stroke="#C9A85C" strokeWidth="1.2" />

    {/* Top-right */}
    <circle cx="312" cy="8" r="4" fill="#C9A85C" />
    <line x1="312" y1="30" x2="312" y2="8" stroke="#C9A85C" strokeWidth="1.2" />
    <line x1="290" y1="8" x2="312" y2="8" stroke="#C9A85C" strokeWidth="1.2" />

    {/* Bottom-left */}
    <circle cx="8" cy="372" r="4" fill="#C9A85C" />
    <line x1="8" y1="350" x2="8" y2="372" stroke="#C9A85C" strokeWidth="1.2" />
    <line x1="8" y1="372" x2="30" y2="372" stroke="#C9A85C" strokeWidth="1.2" />

    {/* Bottom-right */}
    <circle cx="312" cy="372" r="4" fill="#C9A85C" />
    <line x1="312" y1="350" x2="312" y2="372" stroke="#C9A85C" strokeWidth="1.2" />
    <line x1="290" y1="372" x2="312" y2="372" stroke="#C9A85C" strokeWidth="1.2" />

    {/* Top center ornament */}
    <circle cx="160" cy="8" r="3" fill="#C9A85C" />
    <line x1="135" y1="8" x2="155" y2="8" stroke="#C9A85C" strokeWidth="0.8" />
    <line x1="165" y1="8" x2="185" y2="8" stroke="#C9A85C" strokeWidth="0.8" />

    {/* Bottom center ornament */}
    <circle cx="160" cy="372" r="3" fill="#C9A85C" />
    <line x1="135" y1="372" x2="155" y2="372" stroke="#C9A85C" strokeWidth="0.8" />
    <line x1="165" y1="372" x2="185" y2="372" stroke="#C9A85C" strokeWidth="0.8" />
  </svg>
)

const GoldDivider = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 w-full px-4">
    <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A85C)' }} />
    <span className="font-heading text-xs tracking-widest" style={{ color: '#C9A85C' }}>
      {text}
    </span>
    <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, #C9A85C, transparent)' }} />
  </div>
)

const DateDigit = ({ value, label }: { value: string; label: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center"
  >
    <span
      className="font-display font-light"
      style={{ fontSize: 52, color: '#7B1829', lineHeight: 1 }}
    >
      {value}
    </span>
    <span className="font-heading text-xs tracking-widest mt-1" style={{ color: '#C9A85C' }}>
      {label}
    </span>
  </motion.div>
)

export default function DateReveal({ config, onExplore }: Props) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 300),
      setTimeout(() => setStep(2), 900),
      setTimeout(() => setStep(3), 1600),
      setTimeout(() => setStep(4), 2400),
      setTimeout(() => setStep(5), 3200),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.2, 0, 0, 1] as [number, number, number, number] },
  })

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center overflow-auto py-10"
      style={{ background: 'radial-gradient(ellipse at center, #FFF8E8 0%, #FDF5E6 55%, #F0E4C8 100%)' }}
    >
      {/* Card container */}
      <motion.div
        className="relative w-full mx-auto flex flex-col items-center"
        style={{ maxWidth: 340, minHeight: 380 }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
      >
        {/* Ornamental frame */}
        <OrnametnalFrame />

        <div className="relative w-full flex flex-col items-center px-10 py-12 gap-5">
          {/* Ganesha blessing */}
          {step >= 1 && (
            <motion.div {...fadeUp(0)} className="text-center">
              <div
                className="font-devanagari text-xl"
                style={{ color: '#8B6914' }}
              >
                ॐ
              </div>
              <div
                className="font-heading text-xs tracking-widest uppercase mt-1"
                style={{ color: '#C9A85C' }}
              >
                {config.couple.blessing}
              </div>
            </motion.div>
          )}

          {step >= 2 && (
            <motion.div {...fadeUp(0)} className="w-full">
              <GoldDivider text="✦" />
            </motion.div>
          )}

          {/* Save the Date */}
          {step >= 2 && (
            <motion.div {...fadeUp(0)} className="text-center">
              <p
                className="font-heading tracking-widest uppercase"
                style={{ fontSize: 11, color: '#8B6914', letterSpacing: '0.3em' }}
              >
                Save the Date
              </p>
            </motion.div>
          )}

          {/* THE DATE — hero element */}
          {step >= 3 && (
            <motion.div {...fadeUp(0)} className="text-center">
              <div className="flex items-baseline justify-center gap-3">
                <DateDigit value="27" label="JAN" />
                <span
                  className="font-display font-light"
                  style={{ fontSize: 32, color: 'rgba(201,168,92,0.5)', marginBottom: 4 }}
                >
                  ·
                </span>
                <DateDigit value="2027" label="YEAR" />
              </div>
              <p
                className="font-body italic mt-2"
                style={{ fontSize: 15, color: '#8B6914' }}
              >
                Wednesday
              </p>

              {/* Golden shimmer on date */}
              <motion.div
                className="mt-3 gold-shimmer-text font-display font-light"
                style={{ fontSize: 13, letterSpacing: '0.15em' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                ✦ A Day to Remember ✦
              </motion.div>
            </motion.div>
          )}

          {step >= 3 && (
            <motion.div {...fadeUp(0.2)} className="w-full">
              <GoldDivider text="❋" />
            </motion.div>
          )}

          {/* Names */}
          {step >= 4 && (
            <motion.div {...fadeUp(0)} className="text-center">
              <p className="font-heading text-xs tracking-widest uppercase" style={{ color: '#C9A85C' }}>
                Together Forever
              </p>
              <h1
                className="font-display mt-2"
                style={{ fontSize: 36, color: '#7B1829', fontWeight: 500 }}
              >
                {config.couple.displayName}
              </h1>
              <div className="flex items-center justify-center gap-2 mt-1">
                <Heart size={12} style={{ color: '#C9A85C' }} fill="#C9A85C" />
                <p className="font-body italic text-sm" style={{ color: '#8B6914' }}>
                  Lavanya Grand, New Delhi
                </p>
                <Heart size={12} style={{ color: '#C9A85C' }} fill="#C9A85C" />
              </div>
            </motion.div>
          )}

          {step >= 4 && (
            <motion.div {...fadeUp(0.2)} className="w-full">
              <GoldDivider text="✦" />
            </motion.div>
          )}

          {/* Action buttons */}
          {step >= 5 && (
            <motion.div
              {...fadeUp(0)}
              className="flex flex-col gap-3 w-full"
            >
              {/* Primary action */}
              <button
                onClick={onExplore}
                className="w-full py-3 font-heading text-sm tracking-widest uppercase rounded-sm transition-all"
                style={{
                  background: 'linear-gradient(135deg, #C9A85C, #8B6914)',
                  color: '#FFF8E8',
                  letterSpacing: '0.2em',
                  boxShadow: '0 4px 15px rgba(139,105,20,0.4)',
                }}
              >
                Explore Invitation
              </button>

              {/* Secondary actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => downloadCalendar(config)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-heading tracking-wider rounded-sm border transition-all"
                  style={{
                    borderColor: '#C9A85C',
                    color: '#8B6914',
                    background: 'rgba(201,168,92,0.08)',
                  }}
                >
                  <Calendar size={13} />
                  Add to Calendar
                </button>
                <button
                  onClick={() => shareInvitation(config)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-heading tracking-wider rounded-sm border transition-all"
                  style={{
                    borderColor: '#C9A85C',
                    color: '#8B6914',
                    background: 'rgba(201,168,92,0.08)',
                  }}
                >
                  <Share2 size={13} />
                  Share
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Gold particle sparkles (decorative) */}
      {step >= 3 && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{
                left: `${15 + i * 14}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
              transition={{
                duration: 1.5,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              <div
                className="rounded-full"
                style={{
                  width: i % 2 === 0 ? 6 : 4,
                  height: i % 2 === 0 ? 6 : 4,
                  background: '#C9A85C',
                }}
              />
            </motion.div>
          ))}
        </>
      )}
    </div>
  )
}
