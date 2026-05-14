"use client";
import React from 'react';
import { Email } from '../services/emailService';
import { Clock, ChevronRight } from 'lucide-react';

type Props = {
  email: Email;
  onClick?: () => void;
};

export default function InboxItem({ email, onClick }: Props) {
  const getProviderColor = (provider: Email['provider']) => {
    switch (provider) {
      case 'Gmail': return 'bg-red-500';
      case 'Outlook': return 'bg-blue-500';
      case 'Yahoo': return 'bg-purple-500';
      default: return 'bg-primary';
    }
  };

  return (
    <div
      className={`group relative flex items-center gap-4 p-5 cursor-pointer transition-all duration-300 border-b border-white/5 hover:bg-white/5 slide-up ${!email.read ? 'bg-primary/5' : ''}`}
      onClick={onClick}
    >
      {/* Unread Indicator & Provider Icon */}
      <div className="relative">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-inner ${getProviderColor(email.provider)}/20 bg-slate-800 border border-white/5 group-hover:scale-110 transition-transform duration-300`}>
          <span className="opacity-80">
            {email.provider === 'Gmail' ? 'G' : email.provider === 'Outlook' ? 'O' : 'Y'}
          </span>
        </div>
        {!email.read && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-background animate-pulse" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className={`text-sm font-semibold truncate ${!email.read ? 'text-white' : 'text-slate-300'}`}>
            {email.sender}
          </h3>
          <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider flex items-center gap-1">
            <Clock size={10} />
            {new Date(email.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>

        </div>
        <p className={`text-sm font-medium truncate mb-0.5 ${!email.read ? 'text-slate-100' : 'text-slate-400'}`}>
          {email.subject}
        </p>
        <p className="text-xs text-slate-500 truncate group-hover:text-slate-400 transition-colors">
          {email.summary || "No summary available for this message..."}
        </p>
      </div>

      {/* Actions / Status */}
      <div className="flex flex-col items-end gap-2">
        {email.priority === 'high' && (
          <span className="px-2 py-0.5 rounded-md bg-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/10">
            High
          </span>
        )}
        <ChevronRight size={16} className="text-slate-600 group-hover:text-primary group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  );
}

