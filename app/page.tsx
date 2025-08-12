"use client"

import { AppleHeader } from "@/components/apple-header"
import { AirPodsHero } from "@/components/airpods-hero"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <motion.main
      className="bg-black min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <AppleHeader />
      <AirPodsHero />
    </motion.main>
  )
}
