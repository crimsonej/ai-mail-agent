"use client";
import React, { useState, useEffect } from 'react';
import { Email } from '../services/emailService';
import { useGhostwriter } from '../hooks/useGhostwriter';
import { forwardEmail } from '../services/emailSkills';
import ComposeModal from './ComposeModal';
import { 
  ArrowLeft, 
  Archive, 
  Trash2, 
  MailOpen, 
  MoreVertical, 
  Reply, 
  CornerUpRight, 
  Sparkles 
} from 'lucide-react';

type Props = {
  email: Email;
  onClose: () => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onMarkRead: (id: string) => void;
};

export default function EmailDetail({ email, onClose, onArchive, onDelete, onMarkRead }: Props) {
  const { draft, generateReply, isGenerating } = useGhostwriter();
  const [isForwardOpen, setIsForwardOpen] = useState(false);
  const [replyText, setReplyText] = useState('');

  // Sync ghostwriter draft to reply text
  useEffect(() => {
    if (draft) {
      setReplyText(draft);
    }
  }, [draft]);

  const handleForward = () => {
    setIsForwardOpen(true);
  };

  const forwardData = forwardEmail(email);

  return (
    <div className="h-full flex flex-col fade-in relative">
      {/* Header / Actions */}
      <div className="flex items-center justify-between p-4 border-b border-white/5 glass sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-300">
            <ArrowLeft size={20} />
          </button>
          <div className="h-6 w-[1px] bg-white/10" />
          <div className="flex items-center gap-1">
            <button onClick={() => onArchive(email.id)} className="p-2 hover:bg-white/10 rounded-lg transition-colors group text-slate-400" title="Archive">
              <Archive size={18} className="group-hover:text-primary transition-colors" />
            </button>
            <button onClick={() => onDelete(email.id)} className="p-2 hover:bg-white/10 rounded-lg transition-colors group text-slate-400" title="Delete">
              <Trash2 size={18} className="group-hover:text-accent transition-colors" />
            </button>
            <button onClick={() => onMarkRead(email.id)} className="p-2 hover:bg-white/10 rounded-lg transition-colors group text-slate-400" title="Mark as Read">
              <MailOpen size={18} className="group-hover:text-primary transition-colors" />
            </button>
          </div>
        </div>
        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400">
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 max-w-4xl mx-auto w-full pb-32">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-6 text-glow leading-tight text-white">{email.subject}</h1>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/20">
                <span className="text-primary font-bold">{email.sender[0].toUpperCase()}</span>
              </div>
              <div>
                <p className="font-semibold text-white">{email.sender}</p>
                <p className="text-xs text-slate-500">to me • {new Date(email.timestamp).toLocaleString()}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleForward} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/5 hover:bg-white/5 text-xs font-medium transition-all text-slate-300">
                <CornerUpRight size={14} /> Forward
              </button>
            </div>
          </div>
        </div>

        <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed space-y-4">
          <p className="whitespace-pre-wrap">{email.body || "No content available for this email."}</p>
        </div>

        {/* Reply Section */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Quick Reply</h3>
            <button 
              onClick={() => generateReply(email)}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl text-xs font-bold transition-all border border-primary/20 disabled:opacity-50"
            >
              <Sparkles size={14} />
              {isGenerating ? 'Thinking...' : 'Magic Reply'}
            </button>
          </div>
          <textarea 
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Type your response or use Magic Reply..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/20 min-h-[150px] resize-none"
          />
          <div className="flex justify-end mt-4">
            <button className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold transition-all shadow-lg shadow-primary/20">
              <Reply size={18} />
              Send Reply
            </button>
          </div>
        </div>
      </div>

      {isForwardOpen && (
        <ComposeModal 
          onClose={() => setIsForwardOpen(false)} 
          initialData={{ 
            subject: forwardData.subject || '', 
            body: forwardData.body || '' 
          }} 
        />
      )}
    </div>
  );
}
