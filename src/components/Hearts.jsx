import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
export default function Hearts() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {Array.from({ length: 14 }, (_, i) => (
        <motion.div key={i} className="absolute bottom-0 text-blush"
          style={{ left: `${(i * 37) % 96}%` }}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: '-105vh', x: [0, 24, -18, 10], opacity: [0, .7, .5, 0] }}
          transition={{ duration: 11 + (i % 5) * 2, delay: i * .8, repeat: Infinity, ease: 'linear' }}>
          <Heart size={10 + (i % 4) * 5} fill="currentColor" strokeWidth={0} />
        </motion.div>
      ))}
    </div>
  )
}
