"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { ProgressHeader } from "./ProgressHeader";
import { CardContainer } from "./CardContainer";
import { SelectionButtons } from "./SelectionButtons";
import { GameOverScreen } from "./GameOverScreen";
import { quizItems, QuizData } from "@/lib/quiz-data";

// Shuffle array function
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const TOTAL_QUESTIONS = 10;
const MAX_LIVES = 3;

export function Quiz() {
  const [questions, setQuestions] = useState<QuizData[]>(() =>
    shuffleArray(quizItems).slice(0, TOTAL_QUESTIONS)
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  // Get a random wrong answer from other items
  const getRandomWrongAnswer = useCallback((correctWord: string) => {
    const otherWords = quizItems.filter((q) => q.word !== correctWord);
    return otherWords[Math.floor(Math.random() * otherWords.length)].word;
  }, []);

  const getOptions = useCallback(() => {
    if (!currentQuestion) return [];
    const wrongAnswer = getRandomWrongAnswer(currentQuestion.word);
    return shuffleArray([currentQuestion.word, wrongAnswer]);
  }, [currentQuestion, getRandomWrongAnswer]);

  const [options, setOptions] = useState<string[]>(getOptions);

  const triggerConfetti = () => {
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FFB6C1', '#E6E6FA', '#FFF9C4', '#A8E6CF']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FFB6C1', '#E6E6FA', '#FFF9C4', '#A8E6CF']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleAnswer = (answer: string) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answer);
    const isCorrect = answer === currentQuestion.word;

    if (isCorrect) {
      setFeedback("correct");
      setScore((prev) => prev + 1);
      triggerConfetti();
    } else {
      setFeedback("incorrect");
      setLives((prev) => prev - 1);
    }

    // Move to next question or end game
    setTimeout(() => {
      if (lives - (isCorrect ? 0 : 1) <= 0) {
        setIsGameOver(true);
        return;
      }

      if (currentQuestionIndex + 1 >= TOTAL_QUESTIONS) {
        setIsGameOver(true);
        return;
      }

      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setFeedback(null);
      
      // Set new options for next question
      const nextQuestion = questions[currentQuestionIndex + 1];
      const nextWrong = getRandomWrongAnswer(nextQuestion.word);
      setOptions(shuffleArray([nextQuestion.word, nextWrong]));
    }, 2000); // Increased wait time to enjoy confetti/feedback
  };

  const handleRestart = () => {
    const newQuestions = shuffleArray(quizItems).slice(0, TOTAL_QUESTIONS);
    setQuestions(newQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setLives(MAX_LIVES);
    setSelectedAnswer(null);
    setFeedback(null);
    setIsGameOver(false);
    setOptions(shuffleArray([newQuestions[0].word, getRandomWrongAnswer(newQuestions[0].word)]));
  };

  if (isGameOver) {
    return (
      <GameOverScreen
        score={score}
        totalQuestions={TOTAL_QUESTIONS}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col pt-4">
      {/* Header */}
      <ProgressHeader
        lives={lives}
        maxLives={MAX_LIVES}
        score={score}
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={TOTAL_QUESTIONS}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 px-4 pb-8">
        {/* Question Text */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#c074cc] mb-2 drop-shadow-sm">
            이건 뭘까? ✨
          </h2>
          <p className="text-xl font-bold text-[#b388c9]">알맞은 단어를 골라봐!</p>
        </motion.div>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
          >
            <CardContainer
              image={currentQuestion.image}
              backgroundColor={currentQuestion.backgroundColor}
              showFeedback={feedback}
            />
          </motion.div>
        </AnimatePresence>

        {/* Buttons */}
        <SelectionButtons
          options={options}
          onSelect={handleAnswer}
          disabled={selectedAnswer !== null}
          selectedAnswer={selectedAnswer}
          correctAnswer={currentQuestion.word}
        />
      </div>

      {/* Decorative elements */}
      <div className="fixed bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white/40 to-transparent pointer-events-none" />
    </div>
  );
}
