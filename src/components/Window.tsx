import { motion } from 'motion/react'
import { Ledge } from './Apple'
import { Art } from './Art'
import { Night } from './Sky'

/** An arched marble window in the night. The three women come to it and lean out over the sill. */
export function Window({ alt }: { alt: string }) {
  return (
    <motion.div
      initial="out" whileInView="in" viewport={{ once: true, amount: 0.3 }}
      className="pointer-events-none relative mx-auto mt-14 mb-16 w-[58vw] max-w-[21rem] lg:absolute lg:end-[clamp(5rem,9vw,12rem)] lg:bottom-[5svh] lg:m-0 lg:w-[min(27vw,43svh)] lg:max-w-none rtl:-scale-x-100"
    >
      <div className="marble rounded-t-full p-[4.5%] pb-0 shadow-[0_30px_80px_rgb(8_2_24/0.55)]">
        <div className="window-sky relative aspect-[1/1.86] overflow-hidden rounded-t-full ring-2 ring-[#d9a441]">
          <Night kind="field" />
        </div>
      </div>
      {/* Open on the left and the top, so they reach past the frame. Cut by the window on the right and at the sill. */}
      <div className="absolute inset-0 [clip-path:inset(-12%_4.5%_0_-60%)]">
        <motion.div
          className="absolute bottom-[-7%] left-[-27%] w-[126%]"
          variants={{ out: { x: '62%', y: '6%', opacity: 0 }, in: { x: 0, y: 0, opacity: 1 } }}
          transition={{ duration: 2.2, delay: 0.25, ease: [0.16, 1, 0.3, 1], opacity: { duration: 0.6, delay: 0.25 } }}
        >
          <div className="window-sway">
            <Art name="vantage" widths={[640, 1080, 1600]} ratio={0.7025} sizes="(min-width: 1024px) 54svh, 74vw" alt={alt} className="w-full" />
          </div>
        </motion.div>
      </div>
      <Ledge size={[2.2, 3]} className="top-full left-[96%] rtl:left-[4%]" />
      <div className="marble absolute inset-x-[-7%] top-full h-[clamp(0.9rem,2.4svh,1.5rem)] rounded-[3px] border-t-2 border-[#d9a441] shadow-[0_18px_30px_rgb(8_2_24/0.5)]" />
    </motion.div>
  )
}
