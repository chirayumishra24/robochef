'use client';

import { ChapterLayout } from '@/components/layout/ChapterLayout';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, Users, Lightbulb, ArrowRight, ArrowLeft, Pencil, Brain, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import confetti from 'canvas-confetti';
import { useGrade } from '@/context/GradeContext';
import { AutoDrawCanvas } from '@/components/ui/AutoDrawCanvas';
import { VendingMachine } from '@/components/ui/VendingMachine';

const MENU_IDEAS = [
  { name: 'Burgers', icon: '🍔' },
  { name: 'Sandwiches', icon: '🥪' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Fries', icon: '🍟' },
  { name: 'Pancakes', icon: '🥞' },
];

// Grade 3 design questions
const DESIGN_QUESTIONS = [
  { q: "What is the name of your machine?", placeholder: "e.g., Super Chef 3000" },
  { q: "What foods can it prepare?", placeholder: "e.g., Burgers, Pizza, Fries..." },
  { q: "How does it work automatically?", placeholder: "e.g., Press a button and it cooks..." },
  { q: "How does it help save labour cost?", placeholder: "e.g., Needs only 1 person instead of 5..." },
];

// Students Learn data
const LEARN_ITEMS = [
  { icon: '💡', title: 'Creative Thinking', desc: 'Designing new machines and menus.' },
  { icon: '🧩', title: 'Problem Solving', desc: 'Finding solutions for real-life restaurant challenges.' },
  { icon: '🚀', title: 'Entrepreneurial Mindset', desc: 'Understanding how ideas can become products.' },
  { icon: '🗣️', title: 'Communication Skills', desc: 'Presenting ideas clearly.' },
  { icon: '🤝', title: 'Collaboration', desc: 'Working together to build innovative ideas.' },
];

export default function Chapter2_1() {
  const { grade } = useGrade();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const toggleSelect = (name: string) => {
    if (selectedItems.includes(name)) {
      setSelectedItems(selectedItems.filter(i => i !== name));
    } else {
      setSelectedItems([...selectedItems, name]);
      confetti({
        particleCount: 30,
        spread: 40,
        origin: { y: 0.7 },
        colors: ['#3b82f6', '#f59e0b']
      });
    }
  };

  return (
    <ChapterLayout
      title={grade === 3 ? "2.1 Design Your RoboChef Machine" : "2.1 The Challenge & Inventor's Lab"}
      subtitle={grade === 3 ? "Grab your markers and design the coolest food machine ever!" : "It's time to become an inventor! Solve real-world restaurant challenges."}
    >
      {/* Students Learn Section - Both Grades */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 md:p-10 mb-10 relative overflow-hidden"
      >
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-4 mb-8 relative z-10">
          <div className="bg-gradient-to-br from-brand-blue to-cyan-500 p-3 rounded-2xl shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-black text-slate-800">What You'll Learn 🧠</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 relative z-10">
          {LEARN_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/80 p-4 rounded-2xl border border-slate-200 shadow-sm text-center hover:shadow-lg hover:scale-105 transition-all cursor-default"
            >
              <span className="text-4xl block mb-3">{item.icon}</span>
              <h4 className="font-black text-slate-800 text-sm mb-1">{item.title}</h4>
              <p className="text-slate-500 text-xs font-medium leading-snug">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* The Challenge - Both Grades */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel flex flex-col md:flex-row overflow-hidden border-2 border-brand-orange/30 mb-10 shadow-2xl"
      >
        <div className="bg-gradient-to-br from-brand-orange to-brand-yellow p-8 md:w-1/3 flex flex-col justify-center items-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-white/10 opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
          <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-6 shadow-2xl border-4 border-white/50 relative z-10">
            <Target className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4 relative z-10 drop-shadow-md">The Challenge</h2>
        </div>
        <div className="p-8 md:p-12 md:w-2/3 bg-white/90">
          <div className="flex flex-col xl:flex-row gap-6 mb-6">
            <div className="w-full xl:w-1/3 rounded-2xl overflow-hidden shadow-lg relative aspect-square xl:aspect-auto">
              <Image src="/images/food-machine.jpg" alt="Automated futuristic food machine" fill className="object-cover" />
            </div>
            <div className="w-full xl:w-2/3 flex items-center">
              <p className="text-2xl text-slate-700 font-bold leading-relaxed">
                RoboBurger can make burgers automatically. But restaurants serve <span className="text-brand-orange">many different foods!</span>
              </p>
            </div>
          </div>
          <div className="bg-brand-orange/10 border-2 border-brand-orange/30 rounded-3xl p-8 relative">
            <div className="absolute -top-5 left-8 bg-brand-orange text-white px-6 py-2 rounded-xl font-bold uppercase tracking-widest text-sm shadow-md">Your Mission</div>
            <p className="text-slate-800 font-black text-2xl mb-6 mt-4">
              {grade === 3
                ? 'Design and draw your own RoboChef Machine on paper (or digitally below)!'
                : 'Design a Smart Food Machine that can cook multiple food items automatically!'}
            </p>
            <ul className="space-y-4 text-slate-700 font-bold text-lg">
              <li className="flex items-center gap-3 bg-white/60 p-3 rounded-xl border border-white"><CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0" /> Prepare different foods</li>
              <li className="flex items-center gap-3 bg-white/60 p-3 rounded-xl border border-white"><CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0" /> Work automatically</li>
              <li className="flex items-center gap-3 bg-white/60 p-3 rounded-xl border border-white"><CheckCircle2 className="w-6 h-6 text-brand-green flex-shrink-0" /> Help restaurants reduce labour cost</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* ========= GRADE 3 SPECIFIC CONTENT ========= */}
      {grade === 3 && (
        <>
          {/* Materials & Design Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 md:p-10 mb-10 overflow-hidden relative border-2 border-brand-purple/30"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-gradient-to-br from-brand-purple to-indigo-500 p-3 rounded-2xl shadow-lg">
                <Pencil className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-slate-800">Design Your Machine ✏️</h2>
                <p className="text-slate-600 font-medium text-lg mt-1">Answer these questions, then draw your invention!</p>
              </div>
            </div>

            <div className="bg-slate-800 text-white p-5 rounded-2xl mb-8 inline-flex items-center gap-4 shadow-lg">
              <span className="text-2xl">📦</span>
              <div>
                <p className="font-black text-sm uppercase tracking-widest text-slate-400">Materials Needed</p>
                <p className="font-bold text-lg">A4 Sheet • Markers & Crayons</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {DESIGN_QUESTIONS.map((item, i) => (
                <div key={i} className="bg-white/80 p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <label className="font-black text-slate-800 text-md block mb-2">
                    <span className="text-brand-purple mr-2">Q{i + 1}.</span>{item.q}
                  </label>
                  <input
                    type="text"
                    placeholder={item.placeholder}
                    value={answers[i] || ''}
                    onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-3 font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20 transition"
                  />
                </div>
              ))}
            </div>

            <div className="text-center bg-brand-green/10 border border-brand-green/30 p-4 rounded-2xl">
              <p className="font-bold text-brand-green text-lg">
                ✨ Now draw and decorate your invention creatively — on paper or use the canvas below!
              </p>
            </div>
          </motion.div>

          {/* Auto Draw Canvas */}
          <div className="mb-10">
            <AutoDrawCanvas />
          </div>
        </>
      )}

      {/* ========= GRADE 4 SPECIFIC CONTENT ========= */}
      {grade === 4 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 md:p-12 mb-10 overflow-hidden relative"
        >
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex items-center gap-4 mb-10 relative z-10">
            <div className="bg-gradient-to-br from-brand-purple to-indigo-500 p-4 rounded-2xl shadow-xl">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-black text-slate-800">Task Instructions</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 relative z-10">
            <div className="space-y-8">
              <div className="bg-white/80 p-6 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-2xl font-black text-brand-purple mb-4">Step 1: Get Your Team!</h3>
                <p className="text-lg text-slate-700 font-medium pb-2 border-b border-slate-200">Work in groups of 3-4 members. Each group will do the following:</p>
                <ul className="list-disc list-inside space-y-3 font-bold text-slate-700 mt-4 leading-loose">
                  <li><span className="bg-brand-purple/10 px-3 py-1 rounded-lg">Invent</span> a multi-food cooking machine</li>
                  <li><span className="bg-brand-purple/10 px-3 py-1 rounded-lg">Create</span> a menu for the machine</li>
                  <li><span className="bg-brand-purple/10 px-3 py-1 rounded-lg">Draw & Explain</span> how it works</li>
                </ul>
              </div>

              <div className="bg-slate-800 text-white p-6 rounded-3xl border border-slate-700 shadow-xl relative overflow-hidden">
                <Lightbulb className="absolute -bottom-6 -right-6 w-32 h-32 text-brand-yellow float-animation opacity-20" />
                <h3 className="text-2xl font-black mb-4 flex items-center gap-2 relative z-10"><Lightbulb className="w-6 h-6 text-brand-yellow" /> Inventor&apos;s Lab Materials</h3>
                <div className="flex flex-wrap gap-3 relative z-10">
                  <span className="bg-slate-700 px-5 py-3 rounded-xl font-bold uppercase text-sm tracking-wider">Chart Paper / A4</span>
                  <span className="bg-slate-700 px-5 py-3 rounded-xl font-bold uppercase text-sm tracking-wider">Markers & Crayons</span>
                </div>
              </div>
            </div>

            <div className="bg-brand-blue/10 border-2 border-brand-blue/30 rounded-3xl p-8 shadow-inner relative">
              <h3 className="text-2xl font-black text-slate-800 mb-6 text-center leading-tight">Build Your Menu <br /><span className="text-brand-blue text-lg font-bold">(Select multiple items!)</span></h3>
              <div className="grid grid-cols-2 gap-4">
                {MENU_IDEAS.map(item => {
                  const isSelected = selectedItems.includes(item.name);
                  return (
                    <div
                      key={item.name}
                      onClick={() => toggleSelect(item.name)}
                      className={`p-4 rounded-2xl text-center font-black flex flex-col items-center gap-3 transition-all duration-300 cursor-pointer transform hover:scale-105 shadow-md border-[3px] ${isSelected ? 'bg-gradient-to-b from-white to-brand-green/20 border-brand-green text-brand-green scale-105 shadow-xl' : 'bg-white border-transparent hover:border-slate-200 text-slate-700'}`}
                    >
                      <div className={`w-16 h-16 relative flex items-center justify-center rounded-xl p-2 shrink-0 text-5xl transition-transform ${isSelected ? 'scale-110' : ''}`}>
                        {isSelected && <CheckCircle2 className="absolute -top-3 -right-3 w-8 h-8 text-brand-green fill-white bg-white rounded-full z-10" />}
                        <span className="relative z-0">{item.icon}</span>
                      </div>
                      {item.name}
                    </div>
                  )
                })}
              </div>

              {selectedItems.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 bg-brand-green text-white font-bold p-4 rounded-xl text-center shadow-lg border-2 border-white/50"
                >
                  Great menu! You selected {selectedItems.length} items.
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Vending Machine Simulator - Both Grades */}
      <div className="mb-10">
        <VendingMachine />
      </div>

    </ChapterLayout>
  );
}
