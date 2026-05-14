"use client";
import { useState, useMemo } from 'react';
import { Email } from '../services/emailService';
import { searchEmails } from '../services/emailSkills';

export function useSearch(emails: Email[]) {
  const [query, setQuery] = useState('');

  const filteredEmails = useMemo(() => {
    return searchEmails(emails, query);
  }, [emails, query]);

  return {
    query,
    setQuery,
    filteredEmails
  };
}
