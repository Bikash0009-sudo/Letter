import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import content from '../content'

const blocks = [content.greeting, ...content.paragraphs, content.signoff].map((t) => Array.from(t))
const total = blocks.reduce((n, b) => n + b.length, 0)

export default function Letter({ onReplay }) {
  const [n, setN] = useState(0)
  const done = n >= total
  useEffect(() => {
    if (done) return
    const id = setTimeout(() => setN(n + 1), n === 0 ? 1600 : 38)
    return () => clearTimeout(id)
  }, [n, done])

  let used = 0
  return (
    <motion.div className="flex w-full max-w-xl flex-col items-center"
      exit={{ opacity: 0, y: 40, filter: 'blur(8px)' }} transition={{ duration: .8 }}>
      <div className="w-full" style={{ perspective: 1400 }}>
        <motion.article onClick={() => setN(total)} title="Tap to reveal the whole letter"
          className="paper relative isolate origin-top px-7 py-10 text-xl leading-relaxed sm:px-12 sm:text-[1.4rem]"
          initial={{ rotateX: -88, scale: .7, opacity: 0 }} animate={{ rotateX: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [.22, 1, .36, 1] }}>
          {blocks.map((b, i) => {
            const shown = Math.max(0, Math.min(b.length, n - used)); used += b.length
            const edge = i === 0 || i === blocks.length - 1
            return (
              <p key={i} aria-label={b.join('')}
                className={`mb-4 whitespace-pre-line ${edge ? 'font-script text-3xl text-wine' : 'font-medium'} ${i === blocks.length - 1 ? 'text-right' : ''}`}>
                <span aria-hidden>{b.slice(0, shown).join('')}</span>
                <span aria-hidden className="invisible">{b.slice(shown).join('')}</span>
              </p>
            )
          })}
          <motion.div className="flex justify-center text-[#a3193a]" animate={{ scale: [1, 1.25, 1], opacity: done ? 1 : 0 }}
            transition={{ scale: { duration: 1.2, repeat: Infinity } }}>
            <Heart fill="currentColor" size={30} />
          </motion.div>
        </motion.article>
      </div>
      {done && (
        <motion.div className="mt-12 flex flex-col items-center gap-7 text-center"
          ref={(el) => el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8, duration: 1.4 }}>
          <p className="font-script text-4xl text-blush [text-shadow:0_0_24px_#f4b6c2]">{content.finale}</p>
          <button onClick={onReplay}
            className="cursor-pointer rounded-full border border-blush bg-wine/60 px-8 py-3 text-xl shadow-[0_0_28px_#f4b6c288] transition hover:bg-wine hover:shadow-[0_0_45px_#f4b6c2]">
            {content.replay}
          </button>
        </motion.div>
      )}
    </motion.div>
  )
}
