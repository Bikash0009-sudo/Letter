import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import content from '../content'

export default function Envelope({ opening, onOpen }) {
  return (
    <motion.div className="flex flex-col items-center gap-14 text-center"
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.25, filter: 'blur(8px)' }} transition={{ duration: .9 }}>
      <motion.p className="text-2xl italic sm:text-3xl" animate={{ opacity: opening ? 0 : 1 }}>{content.intro}</motion.p>
      <motion.button onClick={onOpen} disabled={opening} aria-label="Open your letter"
        className="relative aspect-[3/2] w-[min(84vw,420px)] cursor-pointer"
        style={{ perspective: 1000, filter: 'drop-shadow(0 0 35px #f4b6c288)' }}
        whileHover={{ scale: 1.03 }}
        animate={opening ? { scale: 1.12, y: 50 } : { y: [0, -9, 0] }}
        transition={opening ? { duration: 2.4 } : { duration: 5, repeat: Infinity }}>
        <span className="absolute inset-0 rounded-md bg-[#b9967a]" />
        <motion.span className="paper absolute inset-x-[7%] top-[8%] h-[84%] pt-6 font-script text-2xl"
          style={{ zIndex: 2 }} animate={opening ? { y: '-62%' } : { y: 0 }}
          transition={{ delay: 1.1, duration: 1.5, ease: 'easeInOut' }}>For you, my love</motion.span>
        <span className="absolute inset-0 rounded-md bg-[#ead6bd]" style={{ zIndex: 3, clipPath: 'polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)' }} />
        <span className="absolute inset-0 rounded-md bg-[#f3e4cd]" style={{ zIndex: 4, clipPath: 'polygon(0 100%,50% 46%,100% 100%)' }} />
        <motion.span className="absolute inset-x-0 top-0 h-[60%] origin-top"
          style={{ transformStyle: 'preserve-3d' }}
          initial={{ rotateX: 0, zIndex: 5 }}
          animate={opening ? { rotateX: 180, zIndex: 1 } : {}}
          transition={{ rotateX: { duration: 1.1, ease: 'easeInOut' }, zIndex: { delay: .55, duration: 0 } }}>
          <span className="absolute inset-0 bg-gradient-to-b from-[#e3c9aa] to-[#f6e8d4]" style={{ clipPath: 'polygon(0 0,100% 0,50% 100%)' }} />
        </motion.span>
        <motion.span className="absolute left-1/2 top-[58%] grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[46%_54%_50%_50%] bg-radial from-[#b3243f] to-[#640b1e] shadow-lg ring-4 ring-[#7d1029]"
          style={{ zIndex: 6 }} animate={opening ? { opacity: 0, scale: 1.6 } : {}}>
          <Heart size={26} fill="#f4b6c2" strokeWidth={0} />
        </motion.span>
      </motion.button>
      <motion.p className="font-script text-3xl text-blush" animate={{ opacity: opening ? 0 : [.6, 1, .6] }}
        transition={opening ? {} : { duration: 3, repeat: Infinity }}>{content.open}</motion.p>
    </motion.div>
  )
}
