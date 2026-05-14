"use client";
import React, { useState } from 'react';
import InboxItem from '../components/InboxItem';
import EmailDetail from '../components/EmailDetail';
import { useEmails } from '../hooks/useEmails';
import { useSearch } from '../hooks/useSearch';
import { getAccounts } from '../services/accountService';
import AccountSwitcher from '../components/AccountSwitcher';
import ComposeModal from '../components/ComposeModal';
import { Search, Plus } from 'lucide-react';

export default function Home() {
  const { emails, archiveEmail, deleteEmail, markEmailAsRead } = useEmails();
  const { query, setQuery, filteredEmails } = useSearch(emails);
  
  const accounts = getAccounts();
  const [selectedAccountId, setSelectedAccountId] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  const selectedEmail = emails.find((e) => e.id === selectedId) || null;
  
  // Apply account filter on top of search filter
  const finalEmails = selectedAccountId === 'all' 
    ? filteredEmails 
    : filteredEmails.filter((e) => e.accountId === selectedAccountId);

  return (
    <div className="h-full flex flex-col p-8">
      {selectedEmail ? (
        <div className="flex-1 bg-slate-900/40 rounded-3xl border border-white/5 overflow-hidden slide-up">
          <EmailDetail
            email={selectedEmail}
            onClose={() => setSelectedId(null)}
            onArchive={archiveEmail}
            onDelete={deleteEmail}
            onMarkRead={markEmailAsRead}
          />
        </div>
      ) : (
        <div className="flex-1 flex flex-col slide-up">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-glow mb-2">Inbox</h1>
              <p className="text-slate-500 font-medium">You have {emails.filter(e => !e.read).length} unread messages</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Search sender or subject..." 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-10 pr-4 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all text-white"
                />
              </div>
              <button 
                onClick={() => setIsComposeOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-2xl transition-all shadow-lg shadow-primary/20 font-semibold"
              >
                <Plus size={20} />
                Compose
              </button>
            </div>
          </div>

          <AccountSwitcher accounts={accounts} selectedId={selectedAccountId} onSelect={setSelectedAccountId} />

          {/* Email List */}
          <div className="flex-1 glass-card rounded-3xl overflow-hidden border border-white/5">
            <div className="divide-y divide-white/5 max-h-[calc(100vh-280px)] overflow-y-auto">
              {finalEmails.length > 0 ? (
                finalEmails.map((email) => (
                  <InboxItem
                    key={email.id}
                    email={email}
                    onClick={() => setSelectedId(email.id)}
                  />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                  <p className="text-lg font-medium">No emails found</p>
                  <p className="text-sm">Try adjusting your search or filters.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {isComposeOpen && <ComposeModal onClose={() => setIsComposeOpen(false)} />}
    </div>
  );
}
