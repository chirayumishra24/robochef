'use client';

import { ChapterLayout } from '@/components/layout/ChapterLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import confetti from 'canvas-confetti';

const RIDDLES = [
  { riddle: "I cook your burger without a chef,\nI work all day without a rest.\nPress a button and wait a bit,\nYour meal appears, ready to eat.", answer: "RoboBurger Machine", emoji: "🤖" },
  { riddle: "I am round, soft, and sit on top,\nWithout me your burger would drop.", answer: "Burger Bun", emoji: "🍞" },
  { riddle: "I am a machine that cooks your food,\nNo chef needed, no bad mood.", answer: "Cooking Robot / Food Machine", emoji: "⚙️" },
  { riddle: "I keep your food hot and tasty inside,\nOpen my door and meals you will find.", answer: "Oven", emoji: "🔥" },
  { riddle: "I spin and heat food very fast,\nYour hungry waiting will not last.", answer: "Microwave", emoji: "📡" },
  { riddle: "I cut and chop vegetables small,\nHelping chefs prepare food for all.", answer: "Kitchen Chopper / Food Processor", emoji: "🔪" },
  { riddle: "I am made of metal and full of heat,\nI grill your burger and cook your meat.", answer: "Grill", emoji: "🥩" },
  { riddle: "I am full of buttons and screens so bright,\nHelping machines cook food just right.", answer: "Control Panel", emoji: "🖥️" },
  { riddle: "I am thin and crispy and often fried,\nServed with burgers on the side.", answer: "French Fries", emoji: "🍟" },
  { riddle: "I hold your burger while you eat,\nWithout me your hands would meet the meat.", answer: "Wrapper / Food Paper", emoji: "📄" },
  { riddle: "I am a place where cooks prepare food each day,\nBut robots may work here someday.", answer: "Kitchen", emoji: "👨‍🍳" },
  { riddle: "I help machines know what to do,\nWithout me the robot hasn't a clue.", answer: "Program / Instructions", emoji: "💻" },
  { riddle: "I keep food cold so it stays fresh,\nOpen my door and grab what's best.", answer: "Refrigerator", emoji: "🧊" },
  { riddle: "I am red and tasty on burgers you see,\nA famous sauce enjoyed by many.", answer: "Ketchup", emoji: "🍅" },
  { riddle: "I am green and crunchy in your burger bite,\nAdding freshness and color bright.", answer: "Lettuce", emoji: "🥬" },
  { riddle: "I am yellow and melt with heat,\nMaking burgers extra sweet.", answer: "Cheese", emoji: "🧀" },
  { riddle: "I flip burgers on a hot pan,\nHelping chefs cook as fast as they can.", answer: "Spatula", emoji: "🍳" },
  { riddle: "I am a list of foods you can choose,\nHelping customers decide what to use.", answer: "Menu", emoji: "📋" },
  { riddle: "I mix ingredients round and round,\nHelping batter become smooth and sound.", answer: "Mixer", emoji: "🌀" },
  { riddle: "I am an idea that solves a need,\nTurning small thoughts into success indeed.", answer: "Invention", emoji: "💡" },
];

export default function Chapter3_2() {
  const [currentR, setCurrentR] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [solved, setSolved] = useState<Set<number>>(new Set());

  const riddle = RIDDLES[currentR];

  const handleReveal = () => {
    setRevealed(true);
    setSolved(prev => new Set(prev).add(currentR));
    confetti({ particleCount: 30, spread: 40, origin: { y: 0.7 }, colors: ['#facc15', '#f97316'] });
  };

  const goTo = (index: number) => {
    setCurrentR(index);
    setRevealed(solved.has(index));
  };

  const handleNext = () => {
    if (currentR < RIDDLES.length - 1) {
      const next = currentR + 1;
      setCurrentR(next);
      setRevealed(solved.has(next));
    }
  };

  const handlePrev = () => {
    if (currentR > 0) {
      const prev = currentR - 1;
      setCurrentR(prev);
      setRevealed(solved.has(prev));
    }
  };

  return (
    <ChapterLayout
      title="3.2 Riddle Time"
      subtitle="Can you solve all 20 riddles about food, machines, and inventions?"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 md:p-10 overflow-hidden relative max-w-3xl mx-auto"
      >
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none" />

        {/* Progress */}
        <div className="mb-6 relative z-10">
          <div className="flex justify-between text-sm font-bold text-slate-500 mb-2">
            <span>Riddle {currentR + 1} of {RIDDLES.length}</span>
            <span>{solved.size} solved ✅</span>
          </div>
          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-yellow to-brand-orange rounded-full"
              animate={{ width: `${(solved.size / RIDDLES.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Riddle navigation dots */}
        <div className="flex flex-wrap gap-1.5 mb-6 relative z-10">
          {RIDDLES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-8 h-8 rounded-lg text-xs font-black transition-all ${
                i === currentR
                  ? 'bg-brand-orange text-white scale-110 shadow-lg'
                  : solved.has(i)
                  ? 'bg-green-100 text-green-600 border border-green-300'
                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentR}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10"
          >
            {/* Riddle Card */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 md:p-10 mb-6 relative overflow-hidden border-4 border-brand-yellow/30">
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }} />

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <span className="text-5xl">{riddle.emoji}</span>
                <div>
                  <p className="text-brand-yellow font-black text-sm tracking-widest uppercase">Riddle #{currentR + 1}</p>
                  <p className="text-slate-400 text-xs font-bold">Can you guess the answer?</p>
                </div>
              </div>

              <p className="text-white text-xl md:text-2xl font-bold leading-relaxed whitespace-pre-line relative z-10 italic">
                &ldquo;{riddle.riddle}&rdquo;
              </p>
            </div>

            {/* Answer Section */}
            {!revealed ? (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleReveal}
                className="w-full bg-gradient-to-r from-brand-yellow to-brand-orange text-white font-black text-xl py-5 rounded-2xl shadow-xl hover:scale-[1.02] transition-transform border-2 border-white/30"
              >
                🔍 Reveal Answer
              </motion.button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border-[3px] border-green-400 rounded-2xl p-6 text-center shadow-lg"
              >
                <p className="text-green-600 font-black text-sm tracking-widest uppercase mb-2">Answer</p>
                <p className="text-3xl font-black text-slate-800">{riddle.emoji} {riddle.answer}</p>
              </motion.div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              <button
                onClick={handlePrev}
                disabled={currentR === 0}
                className={`px-6 py-3 rounded-2xl font-black transition-all ${
                  currentR === 0 ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'bg-white text-slate-700 border-2 border-slate-200 hover:bg-slate-50 shadow-md'
                }`}
              >
                ← Previous
              </button>
              <button
                onClick={handleNext}
                disabled={currentR === RIDDLES.length - 1}
                className={`px-6 py-3 rounded-2xl font-black transition-all ${
                  currentR === RIDDLES.length - 1 ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'bg-slate-800 text-white hover:bg-slate-700 shadow-md'
                }`}
              >
                Next →
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Celebration if all solved */}
        {solved.size === RIDDLES.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-brand-yellow/20 border-2 border-brand-yellow/50 rounded-2xl p-6 text-center relative z-10"
          >
            <p className="text-3xl mb-2">🏆🎉</p>
            <p className="font-black text-2xl text-slate-800">All 20 Riddles Solved!</p>
            <p className="text-slate-600 font-bold mt-2">You&apos;re a RoboChef Riddle Master!</p>
          </motion.div>
        )}
      </motion.div>
    </ChapterLayout>
  );
}
