"use client";

import { motion } from "framer-motion";
import { Star, RotateCcw, Trophy } from "lucide-react";

interface GameOverScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export function GameOverScreen({ score, totalQuestions, onRestart }: GameOverScreenProps) {
  const percentage = (score / totalQuestions) * 100;
  const getMessage = () => {
    if (percentage === 100) return { text: "Perfect! 🌟", emoji: "🏆" };
    if (percentage >= 80) return { text: "Amazing! 🎉", emoji: "⭐" };
    if (percentage >= 60) return { text: "Good Job! 👏", emoji: "🌈" };
    if (percentage >= 40) return { text: "Nice Try! 💪", emoji: "🌸" };
    return { text: "Keep Going! 🌱", emoji: "💖" };
  };

  const message = getMessage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-gradient-to-b from-[#FFB6C1] via-[#ffe3e8] to-[#E6E6FA] flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0, y: 100 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center"
      >
        {/* Trophy Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-[#ffd93d] to-[#ffb347] rounded-full flex items-center justify-center shadow-lg"
        >
          <Trophy className="w-12 h-12 text-white" />
        </motion.div>

        {/* Message */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl font-extrabold text-[#9c6ab8] mb-2"
        >
          {message.text}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-5xl mb-6"
        >
          {message.emoji}
        </motion.p>

        {/* Score Display */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
          className="bg-gradient-to-r from-[#ffecd2] to-[#fcb69f] rounded-2xl p-6 mb-6"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            {[...Array(score)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <Star className="w-8 h-8 fill-[#ffd93d] text-[#ffd93d]" />
              </motion.div>
            ))}
            {[...Array(totalQuestions - score)].map((_, i) => (
              <Star key={`empty-${i}`} className="w-8 h-8 fill-gray-200 text-gray-200" />
            ))}
          </div>
          <p className="text-2xl font-bold text-[#e6815e]">
            {score} / {totalQuestions}
          </p>
        </motion.div>

        {/* Restart Button */}
        <motion.button
          onClick={onRestart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95, y: 4, borderBottomWidth: "0px" }}
          className="w-full py-6 px-8 bg-gradient-to-br from-[#FFB6C1] to-[#ff9a9e] text-white text-2xl font-extrabold rounded-[40px] shadow-lg flex items-center justify-center gap-3 relative overflow-hidden border-b-[8px] border-[#ff8da1]"
          style={{
            boxShadow: "0 10px 20px rgba(255, 182, 193, 0.5), inset 0 6px 15px rgba(255,255,255,0.5)",
            textShadow: "2px 2px 0px rgba(0,0,0,0.15)"
          }}
        >
          <div className="absolute top-2 left-4 right-4 h-[30%] bg-white/40 rounded-full blur-[2px]" />
          <RotateCcw className="w-8 h-8 relative z-10" />
          <span className="relative z-10">다시 하기! 💖</span>
        </motion.button>
      </motion.div>

      {/* Background Decorations */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
            y: [0, -50],
          }}
          transition={{
            duration: 2,
            delay: Math.random() * 2,
            repeat: Infinity,
            repeatDelay: Math.random() * 3,
          }}
        >
          <Star
            className="w-6 h-6"
            style={{
              color: ["#ffd93d", "#ff9a9e", "#a8e6cf", "#87ceeb"][Math.floor(Math.random() * 4)],
              fill: "currentColor",
            }}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
