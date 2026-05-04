"use client";

import { motion } from "framer-motion";

interface SelectionButtonsProps {
  options: string[];
  onSelect: (answer: string) => void;
  disabled: boolean;
  selectedAnswer: string | null;
  correctAnswer: string;
}

const buttonColors = [
  {
    bg: "from-[#FFB6C1] to-[#ff9a9e]", // Pastel Pink
    shadow: "rgba(255, 182, 193, 0.5)",
    border: "#ff8da1",
  },
  {
    bg: "from-[#E6E6FA] to-[#d1c4e9]", // Light Purple
    shadow: "rgba(230, 230, 250, 0.5)",
    border: "#c5b3e6",
  },
];

export function SelectionButtons({
  options,
  onSelect,
  disabled,
  selectedAnswer,
  correctAnswer,
}: SelectionButtonsProps) {
  return (
    <div className="w-full max-w-sm mx-auto px-4 flex gap-6">
      {options.map((option, index) => {
        const isSelected = selectedAnswer === option;
        const isCorrect = option === correctAnswer;
        const showCorrect = selectedAnswer !== null && isCorrect;
        const showIncorrect = isSelected && !isCorrect;

        return (
          <motion.button
            key={option}
            onClick={() => !disabled && onSelect(option)}
            disabled={disabled}
            className={`
              flex-1 min-h-[120px] px-4 rounded-[40px] font-extrabold text-3xl sm:text-4xl text-white
              transition-all duration-200 relative overflow-hidden border-b-[8px] sm:border-b-[10px]
              ${disabled ? "cursor-not-allowed" : "cursor-pointer active:scale-95"}
            `}
            style={{
              borderColor: showCorrect
                ? "#16a34a"
                : showIncorrect
                ? "#e11d48"
                : buttonColors[index].border,
              background: showCorrect
                ? "linear-gradient(135deg, #4ade80, #22c55e)"
                : showIncorrect
                ? "linear-gradient(135deg, #fb7185, #f43f5e)"
                : `linear-gradient(135deg, var(--tw-gradient-stops))`,
              boxShadow: `0 15px 25px ${
                showCorrect
                  ? "rgba(34, 197, 94, 0.4)"
                  : showIncorrect
                  ? "rgba(244, 63, 94, 0.4)"
                  : buttonColors[index].shadow
              }, inset 0 6px 15px rgba(255,255,255,0.6)`,
              transform: disabled && isSelected ? "translateY(8px)" : "translateY(0)",
              borderBottomWidth: disabled && isSelected ? "0px" : undefined,
            }}
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 300, damping: 15 }}
            whileHover={!disabled ? { scale: 1.05, y: -4 } : {}}
            whileTap={!disabled ? { scale: 0.9, y: 8, borderBottomWidth: "0px" } : {}}
          >
            {/* Button gradient background */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${buttonColors[index].bg} ${
                showCorrect || showIncorrect ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Bubble Shine effect */}
            <div className="absolute top-2 left-4 right-4 h-[30%] bg-white/40 rounded-full blur-[2px]" />

            {/* Text */}
            <span className="relative z-10 drop-shadow-md text-shadow-sm" style={{ textShadow: "2px 2px 0px rgba(0,0,0,0.15)" }}>
              {option}
            </span>

            {/* Correct/Incorrect indicator */}
            {showCorrect && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-3xl sm:text-4xl drop-shadow-md"
              >
                ⭐
              </motion.span>
            )}
            {showIncorrect && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-3xl sm:text-4xl drop-shadow-md"
              >
                ❌
              </motion.span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
