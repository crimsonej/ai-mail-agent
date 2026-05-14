"use client";
import React from 'react';
// Mail icon removed as unused

import { Account } from '../services/accountService';

type Props = {
  accounts: Account[];
  selectedId: string;
  onSelect: (id: string) => void;
};


export default function AccountSwitcher({ accounts, selectedId, onSelect }: Props) {
  return (
    <div className="flex gap-2 p-1 glass rounded-2xl w-fit mb-8 slide-up">
      <button
        onClick={() => onSelect('all')}
        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
          selectedId === 'all' 
            ? 'bg-primary text-white shadow-lg shadow-primary/20' 
            : 'text-slate-400 hover:text-white hover:bg-white/5'
        }`}
      >
        All Accounts
      </button>
      {accounts.map((account) => (
        <button
          key={account.id}
          onClick={() => onSelect(account.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
            selectedId === account.id 
              ? 'bg-primary text-white shadow-lg shadow-primary/20' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <div className={`w-2 h-2 rounded-full ${account.id === 'gmail' ? 'bg-red-400' : account.id === 'outlook' ? 'bg-blue-400' : 'bg-purple-400'}`} />
          {account.name}
        </button>
      ))}
    </div>
  );
}
