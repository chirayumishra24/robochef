'use client';

import { ChapterLayout } from '@/components/layout/ChapterLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import confetti from 'canvas-confetti';

const QUIZ_QUESTIONS = [
  {
    question: "What does the RoboBurger machine do?",
    options: ["Delivers food to homes", "Cooks burgers automatically", "Washes dishes", "Cuts vegetables"],
    answer: 1,
  },
  {
    question: "Why do restaurants sometimes need automated machines?",
    options: ["To decorate food", "To reduce waiting time and labour cost", "To increase noise in kitchens", "To replace menus"],
    answer: 1,
  },
  {
    question: "What is the main idea behind RoboBurger?",
    options: ["Cooking food with robots automatically", "Making bigger burgers", "Selling frozen food", "Delivering food with drones"],
    answer: 0,
  },
  {
    question: "Which of the following is an advantage of a smart food machine?",
    options: ["Faster service", "Consistent food quality", "Reduced labour cost", "All of the above"],
    answer: 3,
  },
  {
    question: "In the activity, what are teams asked to design?",
    options: ["A robot toy", "A smart food machine that can cook multiple foods", "A food delivery app", "A kitchen building"],
    answer: 1,
  },
  {
    question: "What should your RoboChef machine include?",
    options: ["A menu of food items", "A way to cook food automatically", "A solution to reduce labour cost", "All of the above"],
    answer: 3,
  },
  {
    question: "Which food item could be added to a RoboChef machine menu?",
    options: ["Burgers", "Pizza", "Sandwiches", "All of the above"],
    answer: 3,
  },
  {
    question: "What important skill is used when inventing a new machine?",
    options: ["Creative thinking", "Guessing randomly", "Running fast", "Sleeping"],
    answer: 0,
  },
  {
    question: "Why do innovators create machines like RoboBurger?",
    options: ["To solve real-life problems", "To make kitchens bigger", "To sell plates", "To remove menus"],
    answer: 0,
  },
  {
    question: "What is a pitch in this activity?",
    options: ["A cooking recipe", "A short explanation of an invention idea", "A machine part", "A food menu"],
    answer: 1,
  },
];

export default function Chapter3_1() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [robotMood, setRobotMood] = useState<'thinking' | 'happy' | 'sad'>('thinking');

  const q = QUIZ_QUESTIONS[currentQ];

  const handleAnswer = (optionIndex: number) => {
    if (answered) return;
    setSelected(optionIndex);
    setAnswered(true);

    if (optionIndex === q.answer) {
      setScore(s => s + 1);
      setRobotMood('happy');
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 }, colors: ['#22c55e', '#facc15'] });
    } else {
      setRobotMood('sad');
    }
  };

  const handleNext = () => {
    if (currentQ < QUIZ_QUESTIONS.length - 1) {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setAnswered(false);
      setRobotMood('thinking');
    } else {
      setFinished(true);
      if (score >= 7) {
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.5 }, colors: ['#f97316', '#facc15', '#22c55e', '#3b82f6'] });
      }
    }
  };

  const restart = () => {
    setCurrentQ(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
    setRobotMood('thinking');
  };

  const progress = ((currentQ + (answered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100;

  return (
    <ChapterLayout
      title="3.1 RoboChef Quiz Challenge"
      subtitle="Test your knowledge! The RoboChef robot will ask you 10 questions."
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 md:p-10 overflow-hidden relative max-w-3xl mx-auto"
      >
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

        {/* Progress bar */}
        {!finished && (
          <div className="mb-6">
            <div className="flex justify-between text-sm font-bold text-slate-500 mb-2">
              <span>Question {currentQ + 1} of {QUIZ_QUESTIONS.length}</span>
              <span>Score: {score}/{QUIZ_QUESTIONS.length}</span>
            </div>
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-orange to-brand-yellow rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              {/* Robot asking question */}
              <div className="flex items-start gap-4 mb-8">
                <div className="flex-shrink-0">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl border-4 shadow-xl transition-all duration-300 ${
                    robotMood === 'thinking' ? 'bg-slate-100 border-slate-300' :
                    robotMood === 'happy' ? 'bg-green-100 border-green-400 scale-110' :
                    'bg-red-100 border-red-400 animate-[shake_0.5s]'
                  }`}>
                    {robotMood === 'thinking' ? '🤖' : robotMood === 'happy' ? '🤖✅' : '🤖❌'}
                  </div>
                </div>
                <div className="bg-white border-2 border-slate-200 rounded-2xl rounded-tl-none p-5 shadow-md flex-1 relative">
                  <div className="absolute -left-3 top-4 w-3 h-3 bg-white border-l-2 border-b-2 border-slate-200 transform rotate-45" />
                  <p className="font-black text-xl text-slate-800 leading-relaxed">{q.question}</p>
                </div>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {q.options.map((option, i) => {
                  const letter = String.fromCharCode(65 + i);
                  const isCorrect = i === q.answer;
                  const isSelected = selected === i;

                  let style = 'bg-white border-slate-200 hover:border-brand-blue hover:bg-blue-50 hover:shadow-md cursor-pointer';
                  if (answered) {
                    if (isCorrect) {
                      style = 'bg-green-50 border-green-500 shadow-lg shadow-green-500/20';
                    } else if (isSelected && !isCorrect) {
                      style = 'bg-red-50 border-red-500 shadow-lg shadow-red-500/20';
                    } else {
                      style = 'bg-slate-50 border-slate-200 opacity-50 cursor-not-allowed';
                    }
                  }

                  return (
                    <motion.button
                      key={i}
                      whileTap={!answered ? { scale: 0.97 } : {}}
                      onClick={() => handleAnswer(i)}
                      disabled={answered}
                      className={`w-full text-left p-4 rounded-2xl border-[3px] flex items-center gap-4 transition-all ${style}`}
                    >
                      <span className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg flex-shrink-0 ${
                        answered && isCorrect ? 'bg-green-500 text-white' :
                        answered && isSelected && !isCorrect ? 'bg-red-500 text-white' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {answered && isCorrect ? '✓' : answered && isSelected && !isCorrect ? '✗' : letter}
                      </span>
                      <span className="font-bold text-lg text-slate-700">{option}</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Feedback & Next */}
              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between"
                >
                  <p className={`font-black text-lg ${selected === q.answer ? 'text-green-600' : 'text-red-500'}`}>
                    {selected === q.answer ? '🎉 Correct! Great job!' : `😢 Oops! The answer is: ${q.options[q.answer]}`}
                  </p>
                  <button
                    onClick={handleNext}
                    className="bg-gradient-to-r from-brand-orange to-brand-yellow text-white font-black px-8 py-3 rounded-2xl hover:scale-105 transition-transform shadow-lg text-lg"
                  >
                    {currentQ < QUIZ_QUESTIONS.length - 1 ? 'Next →' : 'See Results 🏆'}
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="text-7xl mb-6">
                {score >= 8 ? '🏆' : score >= 5 ? '⭐' : '💪'}
              </div>
              <h2 className="text-4xl font-black text-slate-800 mb-4">Quiz Complete!</h2>
              <div className="inline-block bg-gradient-to-r from-brand-orange to-brand-yellow text-white font-black text-5xl px-10 py-4 rounded-3xl shadow-2xl mb-6">
                {score} / {QUIZ_QUESTIONS.length}
              </div>
              <p className="text-xl font-bold text-slate-600 mb-8">
                {score >= 8
                  ? '🌟 Outstanding! You\'re a true RoboChef expert!'
                  : score >= 5
                  ? '👍 Good job! You know a lot about food automation!'
                  : '🤔 Keep learning! Watch the videos again and try once more!'}
              </p>
              <button
                onClick={restart}
                className="bg-slate-800 text-white font-black px-10 py-4 rounded-2xl hover:scale-105 transition-transform shadow-xl text-xl"
              >
                🔄 Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </ChapterLayout>
  );
}
