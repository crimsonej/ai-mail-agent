import { describe, it, expect } from 'vitest';
import { triageEmail, Email } from '../emailService';
import { generateDraft } from '../ghostwriterService';

describe('Triage Agent', () => {
  it('assigns high priority to urgent emails', () => {
    const urgentEmail: Email = {
      id: 'test-1',
      sender: 'test@example.com',
      subject: 'Urgent: Please respond ASAP',
      body: 'This needs immediate attention.',
      provider: 'Gmail',
      accountId: 'work-gmail',
      timestamp: new Date().toISOString(),
    };
    const result = triageEmail(urgentEmail);
    expect(result.priority).toBe('high');
  });
});

describe('Ghostwriter Agent', () => {
  it('produces formal tone for Outlook emails', () => {
    const outlookEmail: Email = {
      id: 'test-2',
      sender: 'bob@outlook.com',
      subject: 'Meeting Schedule',
      body: 'Let us schedule a meeting.',
      provider: 'Outlook',
      accountId: 'personal-outlook',
      timestamp: new Date().toISOString(),
    };
    const draft = generateDraft(outlookEmail);
    expect(draft.startsWith('Dear')).toBe(true);
    expect(draft).toContain('Sincerely');
  });

  it('produces casual tone for Gmail emails', () => {
    const gmailEmail: Email = {
      id: 'test-3',
      sender: 'alice@gmail.com',
      subject: 'Hey there',
      body: 'Just saying hi.',
      provider: 'Gmail',
      accountId: 'work-gmail',
      timestamp: new Date().toISOString(),
    };
    const draft = generateDraft(gmailEmail);
    expect(draft.startsWith('Hey')).toBe(true);
    expect(draft).toContain('Best');
  });
});
