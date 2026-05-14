import { describe, it, expect } from 'vitest';
import { Email } from '../emailService';
import * as skills from '../emailSkills';

const mockEmail: Email = {
  id: 'test-1',
  sender: 'alice@gmail.com',
  subject: 'Project update',
  body: 'The project is going well.',
  provider: 'Gmail',
  accountId: 'work-gmail',
  timestamp: new Date('2026-05-13T09:15:00Z').toISOString(),
};

describe('Email Skills', () => {
  it('searchEmails filters by subject and sender', () => {
    const emails = [mockEmail, { ...mockEmail, id: '2', sender: 'bob@outlook.com', subject: 'Meeting' }];
    expect(skills.searchEmails(emails, 'alice').length).toBe(1);
    expect(skills.searchEmails(emails, 'Meeting').length).toBe(1);
    expect(skills.searchEmails(emails, 'Project').length).toBe(1);
    expect(skills.searchEmails(emails, 'none').length).toBe(0);
  });

  it('forwardEmail prepends Fwd: and keeps original content', () => {
    const forwarded = skills.forwardEmail(mockEmail);
    expect(forwarded.subject).toBe('Fwd: Project update');
    expect(forwarded.body).toContain('--- Forwarded message ---');
    expect(forwarded.body).toContain('alice@gmail.com');
  });

  it('archiveEmail removes the email from the list', () => {
    const emails = [mockEmail];
    expect(skills.archiveEmail(emails, 'test-1').length).toBe(0);
  });

  it('composeEmail creates a new triaged email', () => {
    const newEmail = skills.composeEmail('sender@test.com', 'Urgent Subject', 'Some body', 'test-id', 'Gmail');
    expect(newEmail.id).toBeDefined();
    expect(newEmail.priority).toBe('high'); // triage logic
    expect(newEmail.summary).toBe('Some body');
  });
});
