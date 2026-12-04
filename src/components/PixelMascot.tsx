import { motion, useReducedMotion } from 'motion/react'
import PixelMascotSvg from './PixelMascotSvg'

export default function PixelMascot() {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[380px] sm:max-w-[420px] select-none"
      animate={
        prefersReduced
          ? undefined
          : {
              y: [0, -9, 0],
              rotate: [0, 1, 0, -1, 0],
            }
      }
      transition={
        prefersReduced
          ? undefined
          : {
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
      whileHover={prefersReduced ? undefined : { scale: 1.04, rotate: -2 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
    >
      {!prefersReduced && (
        <>
          <motion.span
            aria-hidden="true"
            className="absolute top-2 right-8 h-3 w-3 bg-[#2d6a4f] border border-[#111e16]"
            animate={{ y: [0, -6, 0], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-8 left-2 h-2.5 w-2.5 bg-[#9fd8ae] border border-[#111e16]"
            animate={{ y: [0, 6, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
        </>
      )}

      <PixelMascotSvg className="h-full w-full drop-shadow-[6px_6px_0_#111e16]" />
    </motion.div>
  )
}
