"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface SplashScreenProps {
  onAnimationComplete: () => void
}

export default function SplashScreen({ onAnimationComplete }: SplashScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-fundo-claro dark:bg-background z-50"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1, delay: 2, ease: "easeOut" }}
      onAnimationComplete={onAnimationComplete}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex items-center justify-center"
      >
        <Image
          src="/logo.png"
          alt="Hospital Memorial São Francisco"
          width={300}
          height={300}
          priority
          placeholder="blur"
          blurDataURL="/logo.png"
          className="w-auto h-auto object-contain"
        />
      </motion.div>
    </motion.div>
  )
}
