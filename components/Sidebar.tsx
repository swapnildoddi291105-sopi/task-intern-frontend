'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, BarChart3, Settings, Menu } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'courses', icon: BookOpen, label: 'My Courses' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: isCollapsed ? '4rem' : '16rem' }}
      className="hidden md:flex flex-col h-screen bg-neutral-950 border-r border-neutral-900 text-neutral-400 p-4 sticky top-0"
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {/* Toggle Button */}
      <div className="flex items-center justify-between mb-8 px-2">
        {!isCollapsed && (
          <span className="font-bold text-white tracking-wider text-sm font-mono bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            NEXUS // EDU
          </span>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg hover:bg-neutral-900 transition-colors text-neutral-300 ml-auto"
        >
          <Menu size={18} />
        </button>
      </div>

      {/* Nav List */}
      <nav className="space-y-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl text-sm font-medium relative transition-colors duration-300 ${
                isActive ? 'text-white' : 'hover:text-neutral-200'
              }`}
            >
              {/* Framer Motion Shared Layout ID Animation */}
              {isActive && (
                <motion.div
                  layoutId="activeHighlight"
                  className="absolute inset-0 bg-neutral-900 border border-neutral-800 rounded-xl -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon size={20} className={isActive ? 'text-indigo-400' : ''} />
              {!isCollapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{item.label}</motion.span>}
            </button>
          );
        })}
      </nav>
    </motion.aside>
  );
}