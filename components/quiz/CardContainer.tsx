"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface CardContainerProps {
  image: string;
  backgroundColor: string;
  showFeedback: "correct" | "incorrect" | null;
}

export function CardContainer({
  image,
  backgroundColor,
  showFeedback,
}: CardContainerProps) {
  return (
    <motion.div
      className="relative w-full max-w-[320px] sm:max-w-[360px] mx-auto"
      animate={
        showFeedback === "incorrect"
          ? {
              x: [0, -15, 15, -15, 15, 0],
              transition: { duration: 0.5 },
            }
          : {}
      }
    >
      {/* Main Card (Mobile 9:16 Ratio approx) */}
      <div
        className="relative bg-white rounded-3xl shadow-2xl p-6 aspect-[3/4] sm:aspect-[9/16] max-h-[500px] flex items-center justify-center overflow-hidden border-4 border-white"
        style={{
          boxShadow: "0 10px 40px rgba(230, 230, 250, 0.8)", // Light purple shadow
        }}
      >
        {/* Background decoration */}
        <div
          className="absolute inset-2 rounded-2xl opacity-40 transition-colors duration-500"
          style={{ backgroundColor }}
        />

        {/* Sparkle decorations */}
        <div className="absolute top-6 left-6 w-4 h-4 bg-[#ffd93d] rounded-full animate-pulse shadow-sm" />
        <div className="absolute top-10 right-8 w-3 h-3 bg-[#FFB6C1] rounded-full animate-pulse delay-100 shadow-sm" />
        <div className="absolute bottom-10 left-10 w-3 h-3 bg-[#a8e6cf] rounded-full animate-pulse delay-200 shadow-sm" />
        <div className="absolute bottom-6 right-6 w-4 h-4 bg-[#87ceeb] rounded-full animate-pulse delay-300 shadow-sm" />

        {/* Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={image}
            initial={{ scale: 0, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: 10, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative z-10 w-48 h-48 sm:w-56 sm:h-56 drop-shadow-xl"
          >
            <Image
              src={image}
              alt="Quiz Image"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Correct Feedback Overlay */}
      <AnimatePresence>
        {showFeedback === "correct" && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          >
            {/* Sparkles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-6 h-6"
                initial={{ scale: 0, x: 0, y: 0 }}
                animate={{
                  scale: [0, 1.2, 0],
                  x: Math.cos((i * 30 * Math.PI) / 180) * 120,
                  y: Math.sin((i * 30 * Math.PI) / 180) * 120,
                }}
                transition={{ duration: 0.8, delay: i * 0.03 }}
              >
                <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-sm">
                  <path
                    d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z"
                    fill={i % 3 === 0 ? "#ffd93d" : i % 3 === 1 ? "#FFB6C1" : "#a8e6cf"}
                  />
                </svg>
              </motion.div>
            ))}

            {/* Great! Text */}
            <motion.div
              initial={{ scale: 0, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
              className="absolute bg-gradient-to-r from-[#FFB6C1] to-[#ff9a9e] text-white text-4xl font-extrabold px-10 py-5 rounded-full shadow-2xl border-4 border-white"
            >
              Great! ⭐
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Incorrect Feedback Overlay */}
      <AnimatePresence>
        {showFeedback === "incorrect" && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.1, 1] }}
              className="bg-white/95 text-[#E6E6FA] text-3xl font-extrabold px-8 py-4 rounded-full shadow-xl border-4 border-[#E6E6FA] text-shadow-sm"
              style={{ color: "#b39ddb" }}
            >
              Try Again! 💪
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
