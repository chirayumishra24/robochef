'use client';

import { ChapterLayout } from '@/components/layout/ChapterLayout';
import { motion } from 'framer-motion';
import { Presentation, Brain, Key, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import confetti from 'canvas-confetti';

const MYSTERY_CARDS = [
  { id: 1, text: "Long waiting time in restaurants ⏳" },
  { id: 2, text: "Busy school canteens 🏫" },
  { id: 3, text: "Late-night food orders 🌙" },
  { id: 4, text: "Airports needing quick meals ✈️" }
];

export default function Chapter2_2() {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  const toggleCard = (id: number) => {
    if (!flippedCards.includes(id)) {
      setFlippedCards([...flippedCards, id]);
      confetti({
        particleCount: 50,
        spread: 40,
        origin: { y: 0.8 },
        colors: ['#8b5cf6', '#facc15']
      });
    }
  };

  return (
    <ChapterLayout 
      title="2.2 Discussion & Presentation"
      subtitle="Time to put on your thinking caps and pitch your ideas!"
    >
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 md:p-12 mb-10 overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none -mt-20 -mr-20"></div>
        
        <div className="flex items-center gap-4 mb-8 relative z-10">
           <div className="bg-gradient-to-br from-brand-yellow to-amber-500 p-4 rounded-2xl shadow-xl">
             <Brain className="w-8 h-8 text-white" />
           </div>
           <div>
             <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">Mystery Food Problem 🕵️‍♂️</h2>
             <p className="text-slate-600 font-medium text-lg mt-2">Pick a card and invent a machine to solve the problem!</p>
           </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 relative z-10 mb-8">
          {MYSTERY_CARDS.map((card) => {
            const isFlipped = flippedCards.includes(card.id);
            return (
              <div 
                key={card.id} 
                onClick={() => toggleCard(card.id)}
                className="h-40 [perspective:1000px] cursor-pointer"
              >
                <motion.div 
                  className="w-full h-full relative [transform-style:preserve-3d] transition-transform duration-500"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                >
                  {/* Front of Card */}
                  <div className="absolute inset-0 [backface-visibility:hidden] bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl flex items-center justify-center border-4 border-slate-600 shadow-xl">
                    <span className="text-4xl font-black text-white opacity-50">?</span>
                  </div>
                  {/* Back of Card */}
                  <div className="absolute inset-0 [backface-visibility:hidden] bg-white text-brand-purple rounded-3xl flex items-center justify-center border-4 border-brand-purple shadow-xl p-6 text-center" style={{ transform: 'rotateY(180deg)' }}>
                    <span className="text-xl md:text-2xl font-black">{card.text}</span>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel p-8 md:p-12 mb-10 overflow-hidden relative border border-brand-blue/30"
      >
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-gradient-to-br from-brand-blue to-cyan-500 p-4 rounded-2xl shadow-xl">
              <Presentation className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">Presentation Time!</h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8 mb-8 items-center">
            <div className="w-full md:w-1/3 rounded-2xl overflow-hidden shadow-lg relative aspect-[4/3]">
              <Image src="/images/kids-presenting.jpg" alt="Kids presenting their ideas to class" fill className="object-cover" />
            </div>
            <p className="text-xl text-slate-700 font-medium md:w-2/3">Each group must present their innovative food machine and answer:</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
             <div className="bg-white/70 p-6 rounded-2xl border-l-8 border-brand-orange shadow-sm flex items-start gap-4">
                <span className="bg-brand-orange text-white w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0">1</span>
                <p className="font-bold text-slate-700 text-lg">What problem did you identify?</p>
             </div>
             <div className="bg-white/70 p-6 rounded-2xl border-l-8 border-brand-yellow shadow-sm flex items-start gap-4">
                <span className="bg-brand-yellow text-slate-800 w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0">2</span>
                <p className="font-bold text-slate-700 text-lg">What is your food machine idea?</p>
             </div>
             <div className="bg-white/70 p-6 rounded-2xl border-l-8 border-brand-purple shadow-sm flex items-start gap-4">
                <span className="bg-brand-purple text-white w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0">3</span>
                <p className="font-bold text-slate-700 text-lg">What menu did you design for it?</p>
             </div>
             <div className="bg-white/70 p-6 rounded-2xl border-l-8 border-brand-green shadow-sm flex items-start gap-4">
                <span className="bg-brand-green text-white w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0">4</span>
                <p className="font-bold text-slate-700 text-lg">How does the machine solve the problem?</p>
             </div>
          </div>
      </motion.div>

    </ChapterLayout>
  );
}
