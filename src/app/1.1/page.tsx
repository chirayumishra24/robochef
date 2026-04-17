'use client';

import { ChapterLayout } from '@/components/layout/ChapterLayout';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { RestaurantGame } from '@/components/ui/RestaurantGame';

export default function Chapter1_1() {
  return (
    <ChapterLayout 
      title="1.1 Introduction of the Activity"
      subtitle="Food is one of the busiest industries in the world."
    >
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 md:p-12 mb-8 relative overflow-hidden"
      >
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-4 mb-8">
          <div className="bg-gradient-to-br from-brand-blue to-cyan-400 p-3 rounded-2xl shadow-lg">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">The Busy World of Food</h2>
        </div>
        
        <p className="text-xl md:text-2xl text-slate-700 font-medium leading-relaxed mb-10">
          Restaurants, food courts, and cafes serve thousands of meals every day. Have you ever wondered how they keep up?
        </p>

        <div className="bg-gradient-to-r from-brand-yellow/20 to-brand-orange/20 p-8 rounded-3xl border border-brand-yellow/50 my-8 shadow-sm">
          <h3 className="font-black text-2xl text-slate-800 mb-6 flex items-center gap-3">
            <span className="text-4xl">🤔</span> Reflection Questions:
          </h3>
          <ul className="space-y-4">
            <li className="flex gap-4 items-start bg-white/50 p-4 rounded-xl border border-white">
              <span className="font-black text-brand-orange text-xl">1.</span>
              <p className="font-bold text-slate-700 text-lg">Have you ever waited a long time for food at a restaurant?</p>
            </li>
            <li className="flex gap-4 items-start bg-white/50 p-4 rounded-xl border border-white">
              <span className="font-black text-brand-orange text-xl">2.</span>
              <p className="font-bold text-slate-700 text-lg">Why do restaurants need many workers in the kitchen?</p>
            </li>
            <li className="flex gap-4 items-start bg-white/50 p-4 rounded-xl border border-white">
              <span className="font-black text-brand-orange text-xl">3.</span>
              <p className="font-bold text-slate-700 text-lg">What if a machine could cook food automatically?</p>
            </li>
          </ul>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 mb-8 shadow-sm">
          <h3 className="text-2xl font-black text-slate-800 mb-4">Meet RoboBurger 🍔😲</h3>
          <p className="text-lg text-slate-600 font-medium leading-relaxed mb-6">
            This session introduces the idea of RoboBurger, an automated machine created by two innovators that can cook burgers on its own. It works exactly like a <span className="font-bold text-brand-orange">mini automated kitchen!</span>
          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="bg-white p-4 rounded-xl shadow-sm font-bold text-slate-700 border-l-4 border-brand-green">👉 Cooks burgers automatically</div>
            <div className="bg-white p-4 rounded-xl shadow-sm font-bold text-slate-700 border-l-4 border-brand-yellow">👉 Toasts buns perfectly</div>
            <div className="bg-white p-4 rounded-xl shadow-sm font-bold text-slate-700 border-l-4 border-brand-purple">👉 Adds ingredients and sauces</div>
            <div className="bg-white p-4 rounded-xl shadow-sm font-bold text-slate-700 border-l-4 border-brand-blue">👉 Serves the burger super fast</div>
          </div>
        </div>

        <div className="bg-brand-green/10 border-2 border-brand-green/30 rounded-3xl p-8 text-center shadow-lg">
           <h3 className="text-2xl font-black text-slate-800 mb-4">Why is this helpful?</h3>
           <div className="flex flex-wrap justify-center gap-4">
              <span className="px-6 py-3 bg-white rounded-full font-bold text-brand-green shadow-sm text-lg">✅ Reduce labour cost</span>
              <span className="px-6 py-3 bg-white rounded-full font-bold text-brand-green shadow-sm text-lg">✅ Serve food faster</span>
              <span className="px-6 py-3 bg-white rounded-full font-bold text-brand-green shadow-sm text-lg">✅ Maintain consistency</span>
           </div>
        </div>
      </motion.div>

      {/* Restaurant Mini-Game */}
      <RestaurantGame />
    </ChapterLayout>
  );
}
