'use client';

import { ChapterLayout } from '@/components/layout/ChapterLayout';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Target, Award, BookOpen, Video, HelpCircle, Users, Pencil, Brain, Gamepad2, Lightbulb } from 'lucide-react';
import { useGrade } from '@/context/GradeContext';

const CHAPTERS = [
  {
    id: "1.1",
    title: "1.1 Introduction of the Activity",
    description: "Discover the busy world of food and meet the RoboBurger machine!",
    icon: <BookOpen className="w-8 h-8 text-white" />,
    colorClass: "from-blue-500 to-cyan-400",
    href: "/1.1",
    grades: [3, 4],
  },
  {
    id: "1.2",
    title: "1.2 Watch & Learn",
    description: "Watch RoboBurger in action. Discover how automation solves kitchen problems.",
    icon: <Video className="w-8 h-8 text-white" />,
    colorClass: "from-purple-500 to-indigo-400",
    href: "/1.2",
    grades: [3, 4],
  },
  {
    id: "1.3",
    title: "1.3 Interactive Quiz & Riddles",
    description: "Test your knowledge and solve fun food riddles!",
    icon: <HelpCircle className="w-8 h-8 text-white" />,
    colorClass: "from-pink-500 to-rose-400",
    href: "/1.3",
    grades: [3, 4],
  },
  {
    id: "2.1-g3",
    title: "2.1 Design Your RoboChef Machine",
    description: "Draw and design your own food machine! Answer fun design questions and use the digital canvas.",
    icon: <Pencil className="w-8 h-8 text-white" />,
    colorClass: "from-orange-500 to-amber-400",
    href: "/2.1",
    grades: [3],
  },
  {
    id: "2.1-g4",
    title: "2.1 The Challenge & Inventor's Lab",
    description: "Your challenge: Design a Smart Food Machine in teams. Pick your menu and build your invention!",
    icon: <Target className="w-8 h-8 text-white" />,
    colorClass: "from-orange-500 to-amber-400",
    href: "/2.1",
    grades: [4],
  },
  {
    id: "2.2",
    title: "2.2 Creative Thinking Game",
    description: "Flip mystery cards to discover real-world food problems and pitch your machine!",
    icon: <Brain className="w-8 h-8 text-white" />,
    colorClass: "from-green-500 to-emerald-400",
    href: "/2.2",
    grades: [4],
  },
  {
    id: "2.3",
    title: "2.3 Key Takeaways",
    description: "Reflect on how innovations start by solving simple problems. Collect your rewards!",
    icon: <Award className="w-8 h-8 text-white" />,
    colorClass: "from-yellow-500 to-lime-400",
    href: "/2.3",
    grades: [3, 4],
  },
  {
    id: "3.1",
    title: "3.1 RoboChef Quiz Challenge",
    description: "The robot asks you 10 quiz questions one at a time. Can you get a perfect score?",
    icon: <Gamepad2 className="w-8 h-8 text-white" />,
    colorClass: "from-red-500 to-pink-400",
    href: "/3.1",
    grades: [3, 4],
  },
  {
    id: "3.2",
    title: "3.2 Riddle Time",
    description: "Solve 20 fun riddles about food, machines, and inventions!",
    icon: <Lightbulb className="w-8 h-8 text-white" />,
    colorClass: "from-amber-500 to-yellow-400",
    href: "/3.2",
    grades: [3, 4],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export default function Home() {
  const { grade } = useGrade();
  const filteredChapters = CHAPTERS.filter(ch => ch.grades.includes(grade));

  return (
    <ChapterLayout 
      title="Welcome to the Future Food Factory!"
      subtitle="Join RoboChef on an exciting adventure to invent the ultimate food machine. Pick a chapter to begin!"
    >
      <div className="mb-10 p-6 glass-card border-brand-yellow/50 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="flex items-center gap-6 relative z-10 w-full">
          <div className="bg-gradient-to-br from-brand-yellow to-brand-orange p-5 rounded-3xl shadow-xl border-4 border-white transform rotate-3">
            <Award className="w-12 h-12 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-black text-3xl text-slate-800 mb-2">Brownie Points System 🏆</h3>
            <p className="text-slate-600 font-medium text-lg leading-relaxed mb-3">
              Participation earns Brownie Points! Ask thoughtful questions (1 pt), pitch creative ideas (1 pt), and present clearly (1 pt). Collect 5 points to unlock a reward certificate!
            </p>
          </div>
        </div>
      </div>

      {/* Grade badge */}
      <div className="mb-6 flex items-center gap-3">
        <span className={`px-5 py-2 rounded-full font-black text-white text-sm tracking-widest uppercase shadow-lg ${grade === 3 ? 'bg-brand-orange' : 'bg-brand-purple'}`}>
          Grade {grade} Activities
        </span>
        <span className="text-slate-500 font-medium">{filteredChapters.length} chapters</span>
      </div>

      <motion.div 
        key={grade}
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredChapters.map((chapter) => (
          <ChapterCard key={chapter.id} {...chapter} />
        ))}
      </motion.div>
    </ChapterLayout>
  );
}

function ChapterCard({ href, title, description, icon, colorClass }: any) {
  return (
    <Link href={href} className="block group h-full">
      <motion.div 
        variants={itemVariants}
        whileHover={{ y: -8, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="bg-white/80 backdrop-blur-xl border border-white/50 h-full p-6 flex flex-col rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
      >
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorClass} opacity-10 rounded-full blur-2xl -mr-10 -mt-10 transition-opacity group-hover:opacity-30`}></div>
        
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colorClass} flex items-center justify-center shadow-md mb-6 transform group-hover:rotate-6 transition-transform relative z-10`}>
          {icon}
        </div>
        
        <h3 className="text-2xl font-black text-slate-800 mb-3 group-hover:text-brand-orange transition-colors relative z-10">
          {title}
        </h3>
        
        <p className="text-slate-600 font-medium leading-relaxed flex-grow relative z-10">
          {description}
        </p>
        
        <div className="mt-6 flex items-center gap-2 font-bold text-slate-400 group-hover:text-brand-orange transition-colors uppercase tracking-widest text-sm relative z-10">
          Start Chapter <span className="transform group-hover:translate-x-2 transition-transform text-xl">&rarr;</span>
        </div>
      </motion.div>
    </Link>
  );
}
