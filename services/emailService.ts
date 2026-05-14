// Mock email data and triage logic
export type Email = {
  accountId: string;
  read?: boolean;
  id: string;
  sender: string;
  subject: string;
  body: string;
  provider: 'Gmail' | 'Outlook' | 'Yahoo' | 'AOL';
  timestamp: string; // ISO string
  priority?: 'high' | 'medium' | 'low';
  summary?: string;
};

// Sample mock emails
export const mockEmails: Email[] = [
  {
    id: '1',
    sender: 'alice@gmail.com',
    subject: 'Urgent: Project deadline approaching',
    body: 'Hey, the project deadline is tomorrow. Please finalize the reports.',
    provider: 'Gmail',
    accountId: 'work-gmail',
    timestamp: new Date('2026-05-13T09:15:00Z').toISOString(),
  },
  {
    id: '2',
    sender: 'bob@outlook.com',
    subject: 'Meeting schedule for next week',
    body: 'Can we schedule a meeting for Monday at 10am?',
    provider: 'Outlook',
    accountId: 'personal-outlook',
    timestamp: new Date('2026-05-12T14:30:00Z').toISOString(),
  },
  {
    id: '3',
    sender: 'carol@yahoo.com',
    subject: 'Lunch invitation',
    body: 'Would you like to join me for lunch tomorrow?',
    provider: 'Yahoo',
    accountId: 'old-yahoo',
    timestamp: new Date('2026-05-11T11:45:00Z').toISOString(),
  },
  {
    id: '4',
    sender: 'dave@gmail.com',
    subject: 'Important update on the budget',
    body: 'Please review the attached budget update document.',
    provider: 'Gmail',
    accountId: 'work-gmail',
    timestamp: new Date('2026-05-10T08:20:00Z').toISOString(),
  },
  {
    id: '5',
    sender: 'eve@outlook.com',
    subject: 'Weekly newsletter',
    body: 'Here is your weekly newsletter with the latest news.',
    provider: 'Outlook',
    accountId: 'personal-outlook',
    timestamp: new Date('2026-05-09T16:00:00Z').toISOString(),
  },
  {
    id: '6',
    sender: 'frank@yahoo.com',
    subject: 'Re: Project feedback',
    body: 'Thanks for the feedback. I will incorporate the changes.',
    provider: 'Yahoo',
    accountId: 'old-yahoo',
    timestamp: new Date('2026-05-08T13:10:00Z').toISOString(),
  },
      {
      id: '7',
      sender: 'grace@aol.com',
      subject: 'Your AOL account needs verification',
      body: 'Please verify your AOL account by clicking the link.',
      provider: 'AOL',
      accountId: 'aol-account',
      timestamp: new Date('2026-05-07T10:00:00Z').toISOString()
    }
];

/**
 * Simulates the Triage Agent. Assigns priority based on simple keyword heuristics
 * and generates a short summary from the body.
 */
export function triageEmail(email: Email): Email {
  const lowerSubject = email.subject.toLowerCase();
  // const lowerBody = email.body.toLowerCase();
  let priority: Email['priority'] = 'low';
  if (lowerSubject.includes('urgent') || lowerSubject.includes('important')) {
    priority = 'high';
  } else if (lowerSubject.includes('meeting') || lowerSubject.includes('schedule')) {
    priority = 'medium';
  }
  // Simple summary: first 60 characters of body
  const summary = email.body.length > 60 ? email.body.slice(0, 57) + '...' : email.body;
  return { ...email, priority, summary };
}
