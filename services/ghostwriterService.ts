// Ghostwriter Agent simulation
import { Email } from './emailService';

/**
 * Simulates generating a professional reply draft for an email.
 * Uses simple template logic based on the email's sender and subject.
 */
export function generateDraft(email: Email): string {
  const isFormal = email.provider === 'Outlook';
  const namePart = email.sender.split('@')[0];
  const greeting = isFormal ? `Dear ${namePart},` : `Hey ${namePart},`;
  const body = isFormal
    ? `\n\nThank you for your email regarding "${email.subject}". I will review the matter and provide a comprehensive response at the earliest convenience.\n\nSincerely,\n[Your Name]`
    : `\n\nThanks for reaching out about "${email.subject}". I'll get back to you soon.\n\nBest,\n[Your Name]`;
  return `${greeting}${body}`;
}
