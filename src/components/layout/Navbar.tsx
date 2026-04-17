'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChefHat, Star, Menu, Maximize, Minimize } from 'lucide-react';
import { useGrade } from '@/context/GradeContext';

export function Navbar() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { grade, setGrade } = useGrade();

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto glass-panel px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-brand-orange p-2 rounded-xl group-hover:scale-110 transition-transform shadow-md">
            <ChefHat className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">
            Robo<span className="text-brand-orange">Chef</span> Machine
          </span>
        </Link>

        {/* Grade Toggle */}
        <div className="hidden md:flex items-center gap-1 bg-slate-100 rounded-full p-1 border border-slate-200 shadow-sm">
          <button
            onClick={() => setGrade(3)}
            className={`px-4 py-1.5 rounded-full font-bold text-sm transition-all ${
              grade === 3
                ? 'bg-brand-orange text-white shadow-md'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Grade 3
          </button>
          <button
            onClick={() => setGrade(4)}
            className={`px-4 py-1.5 rounded-full font-bold text-sm transition-all ${
              grade === 4
                ? 'bg-brand-purple text-white shadow-md'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Grade 4
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-brand-yellow/20 px-4 py-2 rounded-full border border-brand-yellow/50">
            <Star className="w-5 h-5 text-brand-yellow fill-brand-yellow" />
            <span className="font-bold text-slate-700">0 BP</span>
          </div>
          
          <button 
            onClick={toggleFullscreen}
            className="p-2 bg-white/50 hover:bg-brand-blue/20 rounded-full text-slate-600 hover:text-brand-blue transition-colors border border-slate-200 shadow-sm hidden sm:flex"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
          </button>

          <button className="md:hidden p-2 text-slate-600 hover:text-brand-orange">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}

function NavItem({ href, label }: { href: string; label: string }) {
  return (
    <Link 
      href={href} 
      className="font-medium text-slate-600 hover:text-brand-orange transition-colors"
    >
      {label}
    </Link>
  );
}
