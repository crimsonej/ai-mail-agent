// Account management service
export type Account = {
  id: string;
  name: string; // friendly display name
  provider: 'Gmail' | 'Outlook' | 'Yahoo' | 'AOL';
};

// Predefined connected accounts
export const accounts: Account[] = [
  { id: 'work-gmail', name: 'Work Gmail', provider: 'Gmail' },
  { id: 'personal-outlook', name: 'Personal Outlook', provider: 'Outlook' },
  { id: 'old-yahoo', name: 'Old Yahoo', provider: 'Yahoo' },
  { id: 'aol-account', name: 'AOL Mail', provider: 'AOL' }
];

/**
 * Returns the list of accounts.
 */
export function getAccounts(): Account[] {
  return accounts;
}
