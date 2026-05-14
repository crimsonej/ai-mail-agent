"use client";
import React from 'react';
import { Inbox, Send, Settings, Star, Trash2, Archive } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { icon: Inbox, label: 'Inbox', active: true },
    { icon: Star, label: 'Starred', active: false },
    { icon: Send, label: 'Sent', active: false },
    { icon: Archive, label: 'Archive', active: false },
    { icon: Trash2, label: 'Trash', active: false },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-full glass border-r border-white/5 p-6 z-20">
      <div className="mb-6 px-2">
        {/* Branding removed */}
      </div>


      <nav className="flex flex-col space-y-2 flex-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              item.active 
                ? 'bg-primary/10 text-primary border border-primary/20' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={20} className={item.active ? 'text-primary' : 'group-hover:scale-110 transition-transform'} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/5">
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all w-full">
          <Settings size={20} className="group-hover:rotate-45 transition-transform" />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
}

