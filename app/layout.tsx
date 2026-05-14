import React from 'react';
import './globals.css';
import ServiceWorkerRegister from '../components/ServiceWorkerRegister';
import Sidebar from '../components/Sidebar';

export const metadata = {
  title: 'Premium Email',
  description: 'A state-of-the-art email experience.',
};


import { EmailProvider } from '../hooks/useEmails';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="flex h-full bg-background text-foreground overflow-hidden">
        {/* Ambient background glow */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full" />
        </div>
        
        <ServiceWorkerRegister />
        
        <EmailProvider>
          <div className="relative flex h-full w-full z-10">
            <Sidebar />
            <main className="flex-1 overflow-y-auto relative">
              <div className="max-w-6xl mx-auto h-full">
                {children}
              </div>
            </main>
          </div>
        </EmailProvider>
      </body>
    </html>
  );
}


