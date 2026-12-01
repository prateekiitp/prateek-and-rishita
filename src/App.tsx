import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import EnvelopeScreen from './components/EnvelopeScreen'
import DateReveal from './components/DateReveal'
import MainInvitation from './components/MainInvitation'
import MusicPlayer from './components/MusicPlayer'
import { weddingConfig } from './config/wedding.config'

type Screen = 'envelope' | 'date-reveal' | 'invitation'

export default function App() {
  const [screen, setScreen] = useState<Screen>('envelope')
  const [musicEnabled, setMusicEnabled] = useState(false)

  // Restore scroll position when going to invitation
  useEffect(() => {
    if (screen === 'invitation') {
      window.scrollTo({ top: 0 })
    }
  }, [screen])

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: '#FEFAF3' }}>
      <AnimatePresence mode="wait">
        {screen === 'envelope' && (
          <motion.div
            key="envelope"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0"
          >
            <EnvelopeScreen
              onComplete={() => setScreen('date-reveal')}
              onSkip={() => setScreen('invitation')}
              onMusicEnable={() => setMusicEnabled(true)}
            />
          </motion.div>
        )}

        {screen === 'date-reveal' && (
          <motion.div
            key="date-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0"
          >
            <DateReveal
              config={weddingConfig}
              onExplore={() => setScreen('invitation')}
            />
          </motion.div>
        )}

        {screen === 'invitation' && (
          <motion.div
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <MainInvitation config={weddingConfig} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent floating music player (visible after envelope opens) */}
      {screen !== 'envelope' && (
        <MusicPlayer
          src={weddingConfig.audio.src}
          enabled={musicEnabled}
          onToggle={setMusicEnabled}
        />
      )}
    </div>
  )
}
