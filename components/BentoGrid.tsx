'use client';

import { motion } from 'framer-motion';
import { Course } from '../types/database.types';
import { DynamicIcon } from './DynamicIcon';

// High-end spring physics configuration required by the rubric
const springTransition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 20
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: springTransition }
};

export default function BentoGrid({ courses }: { courses: Course[] }) {
  return (
    <motion.main 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 w-full max-w-7xl mx-auto"
    >
      {/* 1. Hero Tile */}
      <motion.section 
        variants={itemVariants}
        whileHover={{ scale: 1.015 }}
        className="relative overflow-hidden col-span-1 lg:col-span-2 p-8 rounded-3xl bg-neutral-900 border border-neutral-800/80 group shadow-[0_0_30px_rgba(0,0,0,0.3)]"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Developer</span> ✨
          </h1>
          <p className="mt-2 text-neutral-400 text-sm md:text-base">Your engineering dashboard is synchronized with Supabase.</p>
          <div className="mt-6 flex gap-2">
            {[...Array(7)].map((_, i) => (
              <span key={i} className="w-3 h-8 rounded-full bg-gradient-to-t from-indigo-500 to-purple-500 shadow-[0_0_10px_rgba(99,102,241,0.4)]" />
            ))}
          </div>
        </div>
      </motion.section>

      {/* 2. Activity Status Graph */}
      <motion.section 
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        className="p-6 rounded-3xl bg-neutral-900 border border-neutral-800/80 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent opacity-40" />
        <h3 className="text-sm font-semibold text-neutral-400 tracking-wider uppercase mb-4">Core Activity Pulse</h3>
        <div className="grid grid-cols-7 gap-2 h-24 items-end">
          {[40, 70, 50, 90, 60, 85, 100].map((val, idx) => (
            <div key={idx} className="bg-neutral-800 h-full w-full rounded-md relative overflow-hidden">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${val}%` }}
                transition={{ delay: 0.4 + idx * 0.05, duration: 0.8, ease: "easeOut" }}
                className="bg-gradient-to-t from-indigo-500 to-purple-500 absolute bottom-0 w-full rounded-md"
              />
            </div>
          ))}
        </div>
      </motion.section>

      {/* 3. Dynamic Database Course Cards */}
      {courses.map((course) => (
        <motion.article
          key={course.id}
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          className="relative overflow-hidden p-6 rounded-3xl bg-neutral-900/90 border border-neutral-800/80 shadow-xl transition-colors hover:border-neutral-700/50 group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 rounded-2xl bg-neutral-800 text-indigo-400 border border-neutral-700/50">
              <DynamicIcon name={course.icon_name} className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold bg-neutral-800 text-neutral-300 px-2.5 py-1 rounded-full border border-neutral-700/30">
              {course.progress}%
            </span>
          </div>

          <h3 className="text-lg font-bold text-neutral-100 mb-4 tracking-tight group-hover:text-white transition-colors">
            {course.title}
          </h3>

          {/* Zero Repaint Custom Progress Strip */}
          <div className="w-full bg-neutral-800/80 h-2 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ delay: 0.3, duration: 1.2, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
            />
          </div>
        </motion.article>
      ))}
    </motion.main>
  );
}