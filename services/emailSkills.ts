import { Email, triageEmail } from './emailService';

/**
 * Skill: Search Emails
 * Filters emails based on a query string (matches sender or subject).
 */
export function searchEmails(emails: Email[], query: string): Email[] {
  if (!query) return emails;
  const lowerQuery = query.toLowerCase();
  return emails.filter(
    (email) =>
      email.sender.toLowerCase().includes(lowerQuery) ||
      email.subject.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Skill: Forward Email
 * Creates a new email draft based on an existing one.
 */
export function forwardEmail(email: Email): Partial<Email> {
  return {
    subject: `Fwd: ${email.subject}`,
    body: `\n\n--- Forwarded message ---\nFrom: ${email.sender}\nDate: ${new Date(email.timestamp).toLocaleString()}\nSubject: ${email.subject}\n\n${email.body}`,
  };
}

/**
 * Skill: Archive/Delete/MarkRead are typically state updates handled by the hook,
 * but the business logic can be defined here if complex.
 */
export function archiveEmail(emails: Email[], id: string): Email[] {
  return emails.filter((e) => e.id !== id);
}

export function deleteEmail(emails: Email[], id: string): Email[] {
  return emails.filter((e) => e.id !== id);
}

export function markEmailAsRead(emails: Email[], id: string): Email[] {
  return emails.map((e) => (e.id === id ? { ...e, read: true } : e));
}

/**
 * Skill: Compose New Email
 */
export function composeEmail(sender: string, subject: string, body: string, accountId: string, provider: Email['provider']): Email {
  const newEmail: Email = {
    id: Math.random().toString(36).substring(2, 9),
    sender,
    subject,
    body,
    accountId,
    provider,
    timestamp: new Date().toISOString(),
    read: true,
  };
  return triageEmail(newEmail);
}
