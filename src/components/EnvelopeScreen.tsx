import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type Phase = 'idle' | 'breaking' | 'flap-open' | 'card-rise' | 'done'

interface Props {
  onComplete: () => void
  onSkip: () => void
  onMusicEnable: () => void
}

/* ── Decorative SVG components ───────────────────────────────────── */

const CornerOrnament = ({
  rotate = 0,
  className = '',
}: {
  rotate?: number
  className?: string
}) => (
  <svg
    viewBox="0 0 55 55"
    width="55"
    height="55"
    className={className}
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    <line x1="8" y1="8" x2="8" y2="48" stroke="#C9A85C" strokeWidth="1.2" />
    <line x1="8" y1="8" x2="48" y2="8" stroke="#C9A85C" strokeWidth="1.2" />
    <circle cx="8" cy="8" r="3.5" fill="#C9A85C" />
    <circle cx="8" cy="28" r="2" fill="#C9A85C" opacity="0.5" />
    <circle cx="28" cy="8" r="2" fill="#C9A85C" opacity="0.5" />
    <circle cx="8" cy="48" r="2.5" fill="none" stroke="#C9A85C" strokeWidth="1" />
    <circle cx="48" cy="8" r="2.5" fill="none" stroke="#C9A85C" strokeWidth="1" />
    <line x1="4" y1="8" x2="8" y2="8" stroke="#C9A85C" strokeWidth="1" opacity="0.5" />
    <line x1="8" y1="4" x2="8" y2="8" stroke="#C9A85C" strokeWidth="1" opacity="0.5" />
  </svg>
)

const FlapLotus = () => (
  <svg viewBox="0 0 80 70" width="80" height="70" opacity="0.55">
    {/* Petals */}
    <ellipse cx="40" cy="40" rx="7" ry="22" fill="none" stroke="#C9A85C" strokeWidth="0.9" />
    <ellipse
      cx="23"
      cy="45"
      rx="7"
      ry="18"
      fill="none"
      stroke="#C9A85C"
      strokeWidth="0.8"
      transform="rotate(-28 23 45)"
    />
    <ellipse
      cx="57"
      cy="45"
      rx="7"
      ry="18"
      fill="none"
      stroke="#C9A85C"
      strokeWidth="0.8"
      transform="rotate(28 57 45)"
    />
    <ellipse
      cx="12"
      cy="52"
      rx="5"
      ry="12"
      fill="none"
      stroke="#C9A85C"
      strokeWidth="0.7"
      transform="rotate(-50 12 52)"
      opacity="0.6"
    />
    <ellipse
      cx="68"
      cy="52"
      rx="5"
      ry="12"
      fill="none"
      stroke="#C9A85C"
      strokeWidth="0.7"
      transform="rotate(50 68 52)"
      opacity="0.6"
    />
    {/* Center */}
    <circle cx="40" cy="40" r="5" fill="#C9A85C" opacity="0.3" />
    <circle cx="40" cy="40" r="2.5" fill="#C9A85C" opacity="0.6" />
    {/* Base line */}
    <line x1="10" y1="62" x2="70" y2="62" stroke="#C9A85C" strokeWidth="0.8" opacity="0.5" />
    <circle cx="10" cy="62" r="2" fill="#C9A85C" opacity="0.5" />
    <circle cx="40" cy="62" r="1.5" fill="#C9A85C" opacity="0.5" />
    <circle cx="70" cy="62" r="2" fill="#C9A85C" opacity="0.5" />
  </svg>
)

const SealRing = () => (
  <svg viewBox="0 0 110 110" className="absolute inset-0 w-full h-full">
    <circle
      cx="55"
      cy="55"
      r="48"
      fill="none"
      stroke="#8B6914"
      strokeWidth="1.5"
      strokeDasharray="4 3"
    />
    <circle
      cx="55"
      cy="55"
      r="42"
      fill="none"
      stroke="#C9A85C"
      strokeWidth="0.8"
    />
    {/* Small diamonds on the dashed ring */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const rad = (deg * Math.PI) / 180
      const x = 55 + 48 * Math.cos(rad)
      const y = 55 + 48 * Math.sin(rad)
      return (
        <circle key={deg} cx={x} cy={y} r="2" fill="#C9A85C" opacity="0.7" />
      )
    })}
  </svg>
)

export default function EnvelopeScreen({ onComplete, onSkip, onMusicEnable }: Props) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [sealClicked, setSealClicked] = useState(false)

  const handleSealClick = useCallback(async () => {
    if (sealClicked || phase !== 'idle') return
    setSealClicked(true)
    onMusicEnable()

    // Phase 1: seal break
    setPhase('breaking')
    await new Promise((r) => setTimeout(r, 550))

    // Phase 2: flap opens
    setPhase('flap-open')
    await new Promise((r) => setTimeout(r, 950))

    // Phase 3: card rises
    setPhase('card-rise')
    await new Promise((r) => setTimeout(r, 900))

    // Phase 4: complete — transition to date reveal
    setPhase('done')
    await new Promise((r) => setTimeout(r, 300))
    onComplete()
  }, [sealClicked, phase, onComplete, onMusicEnable])

  const handleSkip = () => {
    if (phase !== 'idle') return
    setSealClicked(true)
    onSkip()
  }

  const flapOpen = phase === 'flap-open' || phase === 'card-rise' || phase === 'done'
  const cardRise = phase === 'card-rise' || phase === 'done'

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at center, #FFF8E8 0%, #FDF5E6 55%, #F0E4C8 100%)',
      }}
    >
      {/* Subtle background decorative pattern */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="bgpattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="30" fill="none" stroke="#8B6914" strokeWidth="0.5" />
              <circle cx="40" cy="40" r="20" fill="none" stroke="#8B6914" strokeWidth="0.3" />
              <circle cx="40" cy="40" r="3" fill="#8B6914" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#bgpattern)" />
        </svg>
      </div>

      {/* Top instruction text */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: phase === 'idle' ? 1 : 0, y: phase === 'idle' ? 0 : -20 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="text-center mb-6 z-10 px-4"
      >
        <p
          className="font-devanagari text-sm tracking-wide"
          style={{ color: '#8B6914' }}
        >
          श्री गणेशाय नमः
        </p>
        <p
          className="font-heading text-xs tracking-widest uppercase mt-1"
          style={{ color: '#C9A85C' }}
        >
          Shree Ganeshaya Namah
        </p>
      </motion.div>

      {/* ── THE ENVELOPE ─────────────────────────────────── */}
      <div className="relative z-10" style={{ width: 'min(85vw, 320px)' }}>
        <motion.div
          className="relative"
          style={{ height: 'min(70vw, 420px)' }}
          animate={cardRise ? { y: -60, opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* ── Envelope Body ── */}
          <div
            className="absolute inset-x-0 bottom-0 rounded-sm overflow-hidden"
            style={{
              top: '30%',
              background: 'linear-gradient(170deg, #FFF8E8 0%, #FDF5E6 60%, #F8EED8 100%)',
              border: '1.5px solid #C9A85C',
              boxShadow:
                '0 20px 60px rgba(139,105,20,0.25), 0 8px 25px rgba(0,0,0,0.12), inset 0 1px 2px rgba(255,255,255,0.8)',
            }}
          >
            {/* Inside of envelope (shown when flap opens) */}
            <div
              className="absolute inset-x-0 top-0 h-1/3"
              style={{
                background: 'linear-gradient(180deg, #EDE0C4, #F5EDD5)',
                borderBottom: '1px solid rgba(201,168,92,0.3)',
              }}
            />

            {/* Corner ornaments */}
            <div className="absolute top-2 left-2">
              <CornerOrnament rotate={0} />
            </div>
            <div className="absolute top-2 right-2">
              <CornerOrnament rotate={90} />
            </div>
            <div className="absolute bottom-2 left-2">
              <CornerOrnament rotate={270} />
            </div>
            <div className="absolute bottom-2 right-2">
              <CornerOrnament rotate={180} />
            </div>

            {/* Inner border line */}
            <div
              className="absolute"
              style={{
                inset: '12px',
                border: '0.5px solid rgba(201,168,92,0.4)',
                borderRadius: '2px',
                pointerEvents: 'none',
              }}
            />

            {/* ── Wax Seal ── */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                className="relative focus:outline-none"
                style={{ width: 110, height: 110 }}
                whileHover={phase === 'idle' ? { scale: 1.06 } : {}}
                whileTap={phase === 'idle' ? { scale: 0.97 } : {}}
                onClick={handleSealClick}
                disabled={phase !== 'idle'}
                aria-label="Tap to open invitation"
              >
                {/* Outer ring (SVG) */}
                <SealRing />

                {/* Seal body */}
                <motion.div
                  className="absolute rounded-full wax-seal"
                  style={{ inset: '12px' }}
                  animate={
                    phase === 'breaking'
                      ? { scale: [1, 1.12, 0.9, 0], rotate: [0, -4, 8, 20], opacity: [1, 1, 0.8, 0] }
                      : { scale: 1, rotate: 0, opacity: 1 }
                  }
                  transition={
                    phase === 'breaking'
                      ? { duration: 0.5, ease: 'easeInOut' }
                      : {}
                  }
                >
                  {/* Seal texture rings */}
                  <div
                    className="absolute rounded-full"
                    style={{ inset: '8px', border: '1px solid rgba(255,255,255,0.35)' }}
                  />
                  <div
                    className="absolute rounded-full"
                    style={{ inset: '16px', border: '0.5px solid rgba(255,255,255,0.2)' }}
                  />

                  {/* Initials */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span
                      className="font-display font-semibold leading-none"
                      style={{ fontSize: 24, color: '#FFF8E8', textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
                    >
                      P&R
                    </span>
                    <span
                      className="font-heading tracking-widest"
                      style={{ fontSize: 7, color: 'rgba(255,248,232,0.85)', marginTop: 3, letterSpacing: 2 }}
                    >
                      PRATEEK · RISHITA
                    </span>
                  </div>
                </motion.div>

                {/* Tap indicator text (idle only) */}
                <AnimatePresence>
                  {phase === 'idle' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap"
                      style={{ fontSize: 10, color: '#8B6914', letterSpacing: '0.12em' }}
                    >
                      ✦ TAP TO OPEN ✦
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* ── Envelope Flap ── */}
          <motion.div
            className="absolute inset-x-0 overflow-hidden"
            style={{
              top: 0,
              height: '45%',
              clipPath: 'polygon(0 0, 100% 0, 50% 85%)',
              background: 'linear-gradient(170deg, #F5EDD5 0%, #EDE0C4 100%)',
              border: 'none',
              transformOrigin: 'top center',
              zIndex: 20,
            }}
            animate={
              flapOpen
                ? { scaleY: 0, opacity: 0, y: -10 }
                : { scaleY: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Flap gold border overlay (SVG to follow clip-path) */}
            <svg
              viewBox="0 0 320 190"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
            >
              <path
                d="M 1 1 L 319 1 L 160 158 Z"
                fill="none"
                stroke="#C9A85C"
                strokeWidth="1.5"
              />
            </svg>

            {/* Flap lotus decoration */}
            <div
              className="absolute flex items-center justify-center"
              style={{ inset: 0, paddingBottom: '30%' }}
            >
              <FlapLotus />
            </div>
          </motion.div>

          {/* ── Envelope Flap shadow line ── */}
          <div
            className="absolute inset-x-0"
            style={{
              top: '30%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(201,168,92,0.6), transparent)',
              zIndex: 15,
            }}
          />
        </motion.div>
      </div>

      {/* ── Below envelope: invitation text ── */}
      <motion.div
        className="text-center mt-10 z-10 px-6"
        animate={{ opacity: phase === 'idle' ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          <h1
            className="font-display font-light"
            style={{ fontSize: 32, color: '#7B1829', letterSpacing: '0.08em' }}
          >
            You&apos;re Invited
          </h1>
          <motion.p
            className="font-sans text-sm mt-2"
            style={{ color: '#8B6914', letterSpacing: '0.1em' }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1.2 }}
          >
            Tap the seal to open your invitation
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Skip button */}
      <motion.button
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 font-sans text-xs tracking-widest uppercase py-2 px-4"
        style={{ color: 'rgba(139,105,20,0.5)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'idle' ? 1 : 0 }}
        transition={{ delay: 2, duration: 0.6 }}
        onClick={handleSkip}
        disabled={phase !== 'idle'}
      >
        Skip Animation
      </motion.button>
    </div>
  )
}
