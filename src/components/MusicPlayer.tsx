import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Music, VolumeX } from 'lucide-react'

interface Props {
  src: string
  enabled: boolean
  onToggle: (enabled: boolean) => void
}

export default function MusicPlayer({ src, enabled, onToggle }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  // Create audio element once
  useEffect(() => {
    const audio = new Audio()
    audio.loop = true
    audio.volume = 0.35
    audio.preload = 'none'
    audio.src = src

    audio.addEventListener('canplaythrough', () => setLoaded(true))
    audio.addEventListener('error', () => setError(true))

    audioRef.current = audio
    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [src])

  // Play / pause based on enabled state
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (enabled && !error) {
      audio.load()
      const promise = audio.play()
      if (promise !== undefined) {
        promise.catch(() => {
          // Autoplay blocked — user will need to tap again
        })
      }
    } else {
      audio.pause()
    }
  }, [enabled, error])

  // Don't show if audio is broken (file missing)
  if (error && !loaded) return null

  return (
    <motion.button
      className="music-btn fixed z-50 rounded-full flex items-center justify-center cursor-pointer border-2"
      style={{
        bottom: 20,
        right: 20,
        width: 48,
        height: 48,
        borderColor: 'rgba(255,248,232,0.6)',
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
      onClick={() => onToggle(!enabled)}
      aria-label={enabled ? 'Pause music' : 'Play music'}
      title={enabled ? 'Pause background music' : 'Play background music'}
    >
      <motion.div
        animate={enabled ? { rotate: 360 } : { rotate: 0 }}
        transition={enabled ? { duration: 10, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }}
      >
        {enabled ? (
          <Music size={20} color="#FFF8E8" strokeWidth={1.5} />
        ) : (
          <VolumeX size={20} color="#FFF8E8" strokeWidth={1.5} />
        )}
      </motion.div>

      {/* Ripple when playing */}
      {enabled && (
        <motion.div
          className="absolute rounded-full"
          style={{ inset: -4, border: '1px solid rgba(201,168,92,0.5)' }}
          animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
    </motion.button>
  )
}
