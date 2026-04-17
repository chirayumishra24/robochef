'use client';

import { ChapterLayout } from '@/components/layout/ChapterLayout';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Award, HelpCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import confetti from 'canvas-confetti';

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What does the RoboBurger machine do?",
    options: [
      { id: 'A', text: "Makes burgers automatically", isCorrect: true },
      { id: 'B', text: "Delivers food to homes", isCorrect: false },
      { id: 'C', text: "Sells vegetables", isCorrect: false },
    ]
  },
  {
    id: 2,
    question: "Why are automated machines useful in restaurants?",
    options: [
      { id: 'A', text: "They reduce labour cost", isCorrect: false },
      { id: 'B', text: "They cook food faster", isCorrect: false },
      { id: 'C', text: "They maintain consistency", isCorrect: false },
      { id: 'D', text: "All of the above", isCorrect: true },
    ]
  },
  {
    id: 3,
    question: "What makes RoboBurger different from a normal kitchen?",
    options: [
      { id: 'A', text: "It is automated", isCorrect: true },
      { id: 'B', text: "It cooks manually", isCorrect: false },
      { id: 'C', text: "It needs many workers", isCorrect: false },
    ]
  }
];

const RIDDLES = [
  { riddle: "I have wheels but no engine, an arm but no body, and I can flip a pancake without dropping it. What am I?", answer: "A Food Robot!" },
  { riddle: "I scan your face, take your order, and never get tired holding a heavy pizza. Who am I?", answer: "An Automated Cashier Robot!" }
];

export default function Chapter1_3() {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const question = QUIZ_QUESTIONS[currentQIndex];
  const isLastQuestion = currentQIndex === QUIZ_QUESTIONS.length - 1;

  const handleSelect = (optionId: string, isCorrect: boolean) => {
    if (showResult) return;
    setSelectedOptionId(optionId);
    setShowResult(true);
    if (isCorrect) {
      setScore(s => s + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#facc15', '#f97316']
      });
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      setCurrentQIndex(currentQIndex + 1); 
    } else {
      setCurrentQIndex(currentQIndex + 1);
      setSelectedOptionId(null);
      setShowResult(false);
    }
  };

  if (currentQIndex >= QUIZ_QUESTIONS.length) {
    return (
      <ChapterLayout title="Quiz Complete! 🎉" subtitle="You've finished Module 1!">
        <div className="glass-card p-12 text-center max-w-2xl mx-auto flex flex-col items-center border border-brand-yellow/50">
          <div className="w-28 h-28 bg-gradient-to-br from-brand-yellow to-brand-orange rounded-full flex items-center justify-center shadow-2xl border-4 border-white mb-6">
            <Award className="w-14 h-14 text-white" />
          </div>
          <h2 className="text-4xl font-black text-slate-800 mb-4">Awesome Job!</h2>
          <p className="text-2xl text-slate-600 font-medium mb-8">
            You scored <strong className="text-brand-orange">{score}</strong> out of {QUIZ_QUESTIONS.length}!
            <br/>You earned <strong className="text-brand-green">1 Brownie Point 🍪</strong>!
          </p>
          
          <div className="bg-brand-purple/10 border border-brand-purple/20 p-6 rounded-3xl w-full text-left mb-10 relative overflow-hidden">
             <h3 className="font-black text-2xl text-brand-purple mb-4 flex items-center gap-2"><HelpCircle/> Bonus Riddles!</h3>
             <ul className="space-y-4">
               {RIDDLES.map((r, i) => (
                 <li key={i} className="bg-white/80 p-4 rounded-xl border border-white">
                   <p className="font-bold text-slate-800 mb-2">Q: {r.riddle}</p>
                   <p className="font-bold text-brand-green">A: {r.answer}</p>
                 </li>
               ))}
             </ul>
          </div>


        </div>
      </ChapterLayout>
    );
  }

  return (
    <ChapterLayout 
      title="1.3 Interactive Quiz & Riddles"
      subtitle="Test your knowledge on automated food machines!"
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 flex justify-between items-center bg-white/80 backdrop-blur px-8 py-4 rounded-full shadow-md font-black text-slate-500 border border-slate-100">
          <span className="text-xl">Question {currentQIndex + 1} of {QUIZ_QUESTIONS.length}</span>
          <span className="text-brand-orange text-xl bg-brand-orange/10 px-4 py-1 rounded-full border border-brand-orange/20">Score: {score}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={question.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card p-8 md:p-12 mb-8 bg-white/90 border border-slate-200 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/10 rounded-full blur-3xl pointer-events-none -mt-20 -mr-20"></div>
            
            <h2 className="text-2xl md:text-4xl font-black text-slate-800 mb-10 leading-tight relative z-10">
              {question.question}
            </h2>

            <div className="space-y-4 relative z-10">
              {question.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                let bgClass = "bg-slate-50 hover:bg-slate-100 border-slate-200";
                let textClass = "text-slate-700";
                
                if (showResult) {
                  if (opt.isCorrect) {
                    bgClass = "bg-gradient-to-r from-brand-green to-emerald-500 border-brand-green text-white shadow-xl scale-[1.02]";
                    textClass = "text-white";
                  } else if (isSelected && !opt.isCorrect) {
                    bgClass = "bg-brand-red border-brand-red text-white";
                    textClass = "text-white";
                  } else {
                    bgClass = "bg-slate-50 border-slate-200 opacity-40";
                  }
                }

                return (
                  <button
                    key={opt.id}
                    disabled={showResult}
                    onClick={() => handleSelect(opt.id, opt.isCorrect)}
                    className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 font-bold text-lg md:text-xl flex items-center justify-between ${bgClass} ${textClass}`}
                  >
                    <span className="flex items-center gap-4">
                      <span className={`w-12 h-12 text-xl rounded-xl flex items-center justify-center font-black ${showResult && (opt.isCorrect || isSelected) ? 'bg-white/25 text-white' : 'bg-white shadow-sm text-brand-blue border border-slate-200'}`}>
                        {opt.id}
                      </span>
                      {opt.text}
                    </span>
                    {showResult && opt.isCorrect && <CheckCircle2 className="w-8 h-8 text-white stroke-[3px]" />}
                    {showResult && isSelected && !opt.isCorrect && <XCircle className="w-8 h-8 text-white stroke-[3px]" />}
                  </button>
                )
              })}
            </div>
            
            {showResult && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-12 flex justify-end relative z-10"
              >
                <button 
                  onClick={handleNext}
                  className="bg-slate-800 text-white font-bold text-xl px-10 py-5 rounded-2xl hover:bg-slate-700 transition flex items-center gap-3 shadow-xl hover:shadow-2xl"
                >
                  {isLastQuestion ? 'Complete Module & Get Reward!' : 'Next Question'} <ArrowRight className="w-6 h-6" />
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </ChapterLayout>
  );
}
