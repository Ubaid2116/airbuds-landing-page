"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useRef, useEffect } from "react"
import { gsap } from "gsap"

export function AirPodsHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const airpodsRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()

  const imageY = useTransform(scrollY, [0, 1000], [0, -200])
  const imageScale = useTransform(scrollY, [0, 500], [1, 1.15])

  useEffect(() => {
    if (airpodsRef.current) {
      gsap.to(airpodsRef.current, {
        y: -10,
        duration: 3,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
      })
    }
  }, [])

  return (
    <div className="relative h-screen bg-gradient-to-b from-[#0f0f0f] via-black to-[#1a1a1a] overflow-hidden">
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Subtle background glow */}
      <div className="absolute inset-0 flex justify-center items-center">
        <div className="w-[300px] h-[30px] bg-white/5 blur-[150px] rounded-full"></div>
      </div>

      <div ref={containerRef} className="relative h-full flex flex-col items-center justify-center py-8 mt-2">
        <motion.div
          ref={airpodsRef}
          style={{ y: imageY, scale: imageScale }}
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        >
          <div className="relative w-[480px] h-[480px] md:w-[500px] md:h-[500px] lg:w-[550px] lg:h-[550px]">
            <img src={"/airbuds.png"} alt="AirPods Pro" className="w-full h-full object-contain" />

            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <h1 className="text-4xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold text-white text-center whitespace-nowrap drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] mt-52">
                AirPods Pro
              </h1>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="flex gap-6 -mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="bg-transparent text-white px-6 py-2 rounded-md text-base font-normal transition-all duration-300"
            >
              Learn more
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <button className="bg-transparent border border-white text-white px-6 py-2 text-base font-normal transition-all duration-300 rounded-md">
              Buy Now
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
