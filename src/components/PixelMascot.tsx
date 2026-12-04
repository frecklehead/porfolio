import { motion, useReducedMotion } from 'motion/react'

export default function PixelMascot() {
  const prefersReduced = useReducedMotion()

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[360px] sm:max-w-[400px] select-none"
      animate={
        prefersReduced
          ? undefined
          : {
              y: [0, -10, 0],
              rotate: [0, 1.2, 0, -1.2, 0],
            }
      }
      transition={
        prefersReduced
          ? undefined
          : {
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
      whileHover={prefersReduced ? undefined : { scale: 1.04, rotate: -2 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
    >
      {/* Subtle floating pixel sparkles */}
      {!prefersReduced && (
        <>
          <motion.span
            aria-hidden="true"
            className="absolute -top-2 right-10 h-3 w-3 bg-[#2d6a4f] border border-[#111e16]"
            animate={{ y: [0, -6, 0], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-8 -left-2 h-2.5 w-2.5 bg-[#9fd8ae] border border-[#111e16]"
            animate={{ y: [0, 6, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          />
        </>
      )}

      <div className="h-full w-full rounded-full overflow-hidden border-[3px] border-[#111e16] bg-[#cdebd4] shadow-[8px_8px_0_#111e16]">
        <img
          src="/images/pixel-mascot-exact.png"
          alt="Pixel art portrait of Prashamsa Aryal with black hair and a pastel green sweater"
          draggable={false}
          className="h-full w-full object-contain"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
    </motion.div>
  )
}
