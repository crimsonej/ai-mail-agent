"use client";
import React from 'react';
import EmailDetail from './EmailDetail';
import { Email } from '../services/emailService';

type Props = {
  email: Email;
  onClose: () => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onMarkRead: (id: string) => void;
};

export default function RightPreview({ email, onClose, onArchive, onDelete, onMarkRead }: Props) {
  return (
    <div className="w-1/2 h-full overflow-y-auto border-l border-white/10 p-6 backdrop">
      <EmailDetail
        email={email}
        onClose={onClose}
        onArchive={onArchive}
        onDelete={onDelete}
        onMarkRead={onMarkRead}
      />
    </div>
  );
}
