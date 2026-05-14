"use client";
import { useState, useCallback } from 'react';
import { Email } from '../services/emailService';
import { generateDraft } from '../services/ghostwriterService';

export function useGhostwriter() {
  const [draft, setDraft] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReply = useCallback((email: Email) => {
    setIsGenerating(true);
    // Simulate async generation if needed, but here it's sync
    const result = generateDraft(email);
    setDraft(result);
    setIsGenerating(false);
  }, []);

  const clearDraft = useCallback(() => {
    setDraft('');
  }, []);

  return {
    draft,
    setDraft,
    isGenerating,
    generateReply,
    clearDraft
  };
}
