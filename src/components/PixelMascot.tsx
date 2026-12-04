import { motion, useReducedMotion } from 'motion/react'
import { MatchaCup } from './MascotProps'
import PixelMascotSvg from './PixelMascotSvg'

interface PixelMascotProps {
  dressFilter?: string
}

export default function PixelMascot({ dressFilter }: PixelMascotProps) {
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
      <MatchaCup className="hero-prop absolute bottom-3 right-1 w-10 sm:w-12" />

      <span aria-hidden="true" className="hero-sparkle hero-sparkle-one">
        ✦
      </span>
      <span aria-hidden="true" className="hero-sparkle hero-sparkle-two">
        ✧
      </span>
      <span aria-hidden="true" className="hero-sparkle hero-sparkle-three">
        ✦
      </span>

      <PixelMascotSvg
        className="relative h-full w-full drop-shadow-[6px_6px_0_#111e16]"
        dressFilter={dressFilter}
      />
    </motion.div>
  )
}
