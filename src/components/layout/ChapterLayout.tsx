'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { motion } from 'framer-motion';
import { ComicCompanion } from '../ui/ComicCompanion';

interface ChapterLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export function ChapterLayout({ children, title, subtitle }: ChapterLayoutProps) {
  const pathname = usePathname();

  // Ensure we start at top when navigating to new chapter
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 relative z-10 flex flex-col items-center">
      <Navbar />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-5xl"
      >
        <div className="mb-10 text-center glass-panel p-8">
          <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-4 tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-slate-600 font-medium max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
        
        <div className="space-y-8">
          {children}
        </div>
      </motion.div>

      {/* Floating Comic Companion */}
      <ComicCompanion chapterPath={pathname} />
    </div>
  );
}
