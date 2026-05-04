"use client";

import { Heart, Star } from "lucide-react";
import { motion } from "framer-motion";

interface ProgressHeaderProps {
  lives: number;
  maxLives: number;
  score: number;
  currentQuestion: number;
  totalQuestions: number;
}

export function ProgressHeader({
  lives,
  maxLives,
  score,
  currentQuestion,
  totalQuestions,
}: ProgressHeaderProps) {
  return (
    <div className="w-full px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Lives (Hearts) */}
        <div className="flex items-center gap-1">
          {Array.from({ length: maxLives }).map((_, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Heart
                className={`w-7 h-7 ${
                  index < lives
                    ? "fill-[#ff6b9d] text-[#ff6b9d]"
                    : "fill-gray-200 text-gray-200"
                }`}
              />
            </motion.div>
          ))}
        </div>

        {/* Question Progress */}
        <div className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-md">
          <span className="text-lg font-bold text-[#9c6ab8]">
            {currentQuestion}/{totalQuestions}
          </span>
        </div>

        {/* Score (Stars) */}
        <div className="flex items-center gap-1 bg-white/80 px-3 py-1 rounded-full shadow-md">
          <motion.div
            key={score}
            initial={{ scale: 1.5, rotate: 20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Star className="w-6 h-6 fill-[#ffd93d] text-[#ffd93d]" />
          </motion.div>
          <span className="text-lg font-bold text-[#e6a000]">{score}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-3 bg-white/60 rounded-full overflow-hidden shadow-inner">
        <motion.div
          className="h-full bg-gradient-to-r from-[#ff9a9e] to-[#fecfef] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(currentQuestion / totalQuestions) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
