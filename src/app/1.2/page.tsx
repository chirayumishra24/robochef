'use client';

import { ChapterLayout } from '@/components/layout/ChapterLayout';
import { motion } from 'framer-motion';
import { Video, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function Chapter1_2() {
  return (
    <ChapterLayout 
      title="1.2 Watch & Learn"
      subtitle="See RoboBurger in action and discover how automation changes restaurants."
    >
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 md:p-12 mb-8 relative overflow-hidden"
      >
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-4 mb-8 relative z-10">
           <div className="bg-gradient-to-br from-brand-purple to-indigo-500 p-4 rounded-2xl shadow-xl">
             <Video className="w-8 h-8 text-white" />
           </div>
           <div>
             <h2 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">Time for a Video! 🍿</h2>
             <p className="text-slate-600 font-medium text-lg mt-2">Grab some phantom popcorn and pay close attention!</p>
           </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-slate-800 rounded-3xl p-3 md:p-4 shadow-2xl border-4 border-brand-purple/20">
            <p className="text-white font-bold text-sm mb-2 px-2">🎬 Sneak Peek: Meet RoboBurger</p>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black relative">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/vePxzr815Qo" 
                title="Sneak Peek: Meet Roboburger - Shark Tank" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen>
              </iframe>
            </div>
          </div>

          <div className="bg-slate-800 rounded-3xl p-3 md:p-4 shadow-2xl border-4 border-brand-blue/20">
            <p className="text-white font-bold text-sm mb-2 px-2">🤖 How Robot Kitchens Work</p>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black relative">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/D0UpDhPMlw0" 
                title="How Robot Kitchens Work" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen>
              </iframe>
            </div>
          </div>

          <div className="bg-slate-800 rounded-3xl p-3 md:p-4 shadow-2xl border-4 border-brand-orange/20">
            <p className="text-white font-bold text-sm mb-2 px-2">🍔 Automated Food Machines</p>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black relative">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/RNHAISIQpuU" 
                title="Automated Food Machines" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen>
              </iframe>
            </div>
          </div>

          <div className="bg-slate-800 rounded-3xl p-3 md:p-4 shadow-2xl border-4 border-brand-green/20">
            <p className="text-white font-bold text-sm mb-2 px-2">🚀 The Future of Food</p>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black relative">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/Wf6aa-TwHRE" 
                title="The Future of Food" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen>
              </iframe>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-brand-blue/10 p-6 rounded-3xl border border-brand-blue/30 relative">
             <span className="absolute -top-3 -right-3 text-4xl">👀</span>
             <h3 className="font-black text-xl text-brand-blue mb-3">While watching, observe:</h3>
             <ul className="space-y-3 font-medium text-slate-700 list-disc list-inside">
               <li>What problem the inventors noticed</li>
               <li>How the RoboBurger machine works</li>
               <li>Why automated food machines are useful</li>
             </ul>
          </div>
          
          <div className="bg-brand-orange/10 p-6 rounded-3xl border border-brand-orange/30 relative">
             <span className="absolute -top-3 -right-3 text-4xl">🧠</span>
             <h3 className="font-black text-xl text-brand-orange mb-3">Reflection (After Video):</h3>
             <ul className="space-y-4 font-bold text-slate-800">
               <li className="bg-white/60 p-3 rounded-xl shadow-sm border border-white">What problem does RoboBurger solve?</li>
               <li className="bg-white/60 p-3 rounded-xl shadow-sm border border-white">How does automation help restaurants?</li>
             </ul>
          </div>
        </div>

        <div className="text-center bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <p className="text-xl font-bold text-slate-700">
            This example shows how <span className="text-brand-purple font-black">technology</span> and <span className="text-brand-yellow font-black">creativity</span> can improve everyday systems! 🚀
          </p>
        </div>
      </motion.div>
    </ChapterLayout>
  );
}
