"use client";
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { Email, mockEmails, triageEmail } from '../services/emailService';
import * as skills from '../services/emailSkills';

type EmailContextType = {
  emails: Email[];
  archiveEmail: (id: string) => void;
  deleteEmail: (id: string) => void;
  markEmailAsRead: (id: string) => void;
  addEmail: (sender: string, subject: string, body: string, accountId: string, provider: Email['provider']) => void;
};

const EmailContext = createContext<EmailContextType | undefined>(undefined);

export function EmailProvider({ children }: { children: React.ReactNode }) {
  const [emails, setEmails] = useState<Email[]>(() => mockEmails.map(triageEmail));

  const archiveEmail = useCallback((id: string) => {
    setEmails(prev => skills.archiveEmail(prev, id));
  }, []);

  const deleteEmail = useCallback((id: string) => {
    setEmails(prev => skills.deleteEmail(prev, id));
  }, []);

  const markEmailAsRead = useCallback((id: string) => {
    setEmails(prev => skills.markEmailAsRead(prev, id));
  }, []);

  const addEmail = useCallback((sender: string, subject: string, body: string, accountId: string, provider: Email['provider']) => {
    const newEmail = skills.composeEmail(sender, subject, body, accountId, provider);
    setEmails(prev => [newEmail, ...prev]);
  }, []);

  const value = useMemo(() => ({
    emails,
    archiveEmail,
    deleteEmail,
    markEmailAsRead,
    addEmail
  }), [emails, archiveEmail, deleteEmail, markEmailAsRead, addEmail]);

  return <EmailContext.Provider value={value}>{children}</EmailContext.Provider>;
}

export function useEmails() {
  const context = useContext(EmailContext);
  if (!context) {
    throw new Error('useEmails must be used within an EmailProvider');
  }
  return context;
}
