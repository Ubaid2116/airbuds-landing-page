"use client"

import { motion } from "framer-motion"
import { Search, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigationItems = [
  "Store",
  "Mac",
  "iPhone",
  "iPad",
  "Watch",
  "AirPods",
  "TV & Home",
  "Only on Apple",
  "Accessories",
  "Support",
]

export function AppleHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 apple-blur border-b border-white/10"
    >
      <div className="max-w-screen-2xl mx-auto px-6">
        {/* Top Navigation */}
        <nav className="flex items-center justify-between h-12 text-sm">
          <div className="flex items-center space-x-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="flex items-center"
            >
              <img
                src="/apple-logo.png"
                alt="Apple Logo"
                className="w-14 h-14 object-contain cursor-pointer"
              />
            </motion.div>


            {navigationItems.map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className="text-white/80 hover:text-white transition-colors duration-200 hidden lg:block"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -1 }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="p-1">
              <Search className="w-4 h-4 text-white/80 hover:text-white transition-colors" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="p-1">
              <ShoppingBag className="w-4 h-4 text-white/80 hover:text-white transition-colors" />
            </motion.button>
          </div>
        </nav>

        {/* Product Navigation */}
        <div className="flex items-center justify-between py-3 border-t border-white/10">
          <motion.h1
            className="text-xl font-semibold"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            AirPods Pro
          </motion.h1>

          <div className="flex items-center space-x-6">
            <motion.a
              href="#"
              className="text-sm text-white/80 hover:text-white transition-colors"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Tech Specs
            </motion.a>
            <motion.a
              href="#"
              className="text-sm text-white/80 hover:text-white transition-colors"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Compare
            </motion.a>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-sm rounded-md transition-all duration-200"
                size="sm"
              >
                Buy Now
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
