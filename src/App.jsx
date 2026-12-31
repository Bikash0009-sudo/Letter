import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import Snow from './components/Snow'
import Hearts from './components/Hearts'
import Envelope from './components/Envelope'
import Letter from './components/Letter'

function useMusic() {
  const audio = useRef(null), timer = useRef(0)
  const [on, setOn] = useState(false)
  const set = (next) => {
    if (!audio.current) {
      audio.current = new Audio(`${import.meta.env.BASE_URL}music.mp3`)
      audio.current.loop = true; audio.current.volume = 0
    }
    const a = audio.current
    clearInterval(timer.current); setOn(next)
    if (next) a.play().catch(() => setOn(false))
    timer.current = setInterval(() => {
      a.volume = Math.min(.7, Math.max(0, a.volume + (next ? .025 : -.035)))
      if (next ? a.volume >= .7 : a.volume <= 0) { clearInterval(timer.current); if (!next) a.pause() }
    }, 60)
  }
  useEffect(() => () => { clearInterval(timer.current); audio.current?.pause() }, [])
  return [on, set]
}

export default function App() {
  const [stage, setStage] = useState('closed')
  const [music, setMusic] = useMusic()
  useEffect(() => {
    if (stage !== 'opening') return
    const id = setTimeout(() => setStage('letter'), 2900)
    return () => clearTimeout(id)
  }, [stage])

  return (
    <MotionConfig reducedMotion="user">
      <main className="sky fixed inset-0 overflow-y-auto overflow-x-hidden">
        <div className="flex min-h-full items-center justify-center px-4 py-20">
          <div className="relative z-10 flex w-full justify-center">
            <AnimatePresence mode="wait">
              {stage === 'letter'
                ? <Letter key="letter" onReplay={() => setStage('closed')} />
                : <Envelope key="envelope" opening={stage === 'opening'}
                    onOpen={() => { setStage('opening'); setMusic(true) }} />}
            </AnimatePresence>
          </div>
        </div>
        {stage === 'letter' && <Hearts />}
        <Snow />
        <button onClick={() => setMusic(!music)} aria-label={music ? 'Turn music off' : 'Turn music on'} aria-pressed={music}
          className="fixed right-4 top-4 z-40 cursor-pointer rounded-full border border-ivory/40 bg-wine/60 p-3 backdrop-blur">
          {music ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </main>
    </MotionConfig>
  )
}
