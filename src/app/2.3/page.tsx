'use client';

import { ChapterLayout } from '@/components/layout/ChapterLayout';
import { motion } from 'framer-motion';
import { Award, Compass, HeartHandshake, Zap, ArrowLeft, Home } from 'lucide-react';
import Link from 'next/link';

export default function Chapter2_3() {
  return (
    <ChapterLayout 
      title="2.3 Key Takeaways"
      subtitle="What did we learn today? Let's summarize our incredible journey!"
    >
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 md:p-12 mb-10 overflow-hidden relative border-4 border-brand-yellow/50 shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-yellow/20 rounded-full blur-3xl pointer-events-none -mt-20 -mr-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-green/20 rounded-full blur-3xl pointer-events-none -mb-20 -ml-20"></div>

        <div className="flex flex-col items-center text-center relative z-10 mb-12">
            <div className="bg-gradient-to-br from-brand-yellow to-orange-400 p-6 rounded-full shadow-2xl mb-6 border-4 border-white">
              <Award className="w-16 h-16 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight">Congratulations! 🎉</h2>
            <p className="text-xl text-slate-600 font-medium max-w-2xl mt-4">
              You have completed the Future Food Factory activity. Let's look at the amazing things you've learned.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 relative z-10 mb-12">
          <div className="bg-white/80 p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start gap-4">
             <div className="bg-brand-blue/10 p-3 rounded-xl shrink-0"><Compass className="w-8 h-8 text-brand-blue" /></div>
             <div>
               <h3 className="font-black text-xl text-slate-800 mb-2">Innovations start simple.</h3>
               <p className="text-slate-600 font-medium">Big innovations often start by solving simple, everyday problems (like waiting too long for a burger).</p>
             </div>
          </div>
          
          <div className="bg-white/80 p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start gap-4">
             <div className="bg-brand-orange/10 p-3 rounded-xl shrink-0"><Zap className="w-8 h-8 text-brand-orange" /></div>
             <div>
               <h3 className="font-black text-xl text-slate-800 mb-2">Automation changes everything.</h3>
               <p className="text-slate-600 font-medium">RoboBurger shows how automation can change the entire food industry by saving time and labor.</p>
             </div>
          </div>
          
          <div className="bg-white/80 p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start gap-4 md:col-span-2">
             <div className="bg-brand-purple/10 p-3 rounded-xl shrink-0"><HeartHandshake className="w-8 h-8 text-brand-purple" /></div>
             <div>
               <h3 className="font-black text-xl text-slate-800 mb-2">Creativity powers the future. 🚀</h3>
               <p className="text-slate-600 font-medium text-lg">With creativity and problem-solving, new ideas can become real inventions. Never stop imagining!</p>
             </div>
          </div>
        </div>

        <div className="bg-slate-800 text-white rounded-3xl p-8 text-center relative overflow-hidden border-2 border-slate-700 shadow-xl">
           <h3 className="text-3xl font-black mb-4">You are an Official RoboChef Inventor!</h3>
           <p className="text-slate-400 font-medium text-lg">Thank you for participating and sharing your brilliant ideas.</p>
        </div>
      </motion.div>
    </ChapterLayout>
  );
}
