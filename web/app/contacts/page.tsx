'use client';

import { useState } from 'react';
import { getContacts } from '@/lib/mock-data';
import type { Contact } from '@/lib/types';

function ContactRow({ contact }: { contact: Contact }) {
  return (
    <div className="px-4 py-3 hover:bg-[#F9F9F9] transition-colors cursor-pointer border-b border-[#F2F2F7] last:border-b-0 flex items-center gap-3">
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
           style={{ backgroundColor: contact.avatarColor }}>
        {contact.avatarInitials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-[#1C1C1E]">{contact.firstName} {contact.lastName}</p>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium ${
            contact.lifecycleStage === 'referral'
              ? 'bg-[#F0EEFF] text-[#5856D6]'
              : 'bg-[#F2F2F7] text-[#636366]'
          }`}>
            {contact.lifecycleStage}
          </span>
        </div>
        <div className="flex items-center gap-3 mt-0.5">
          <p className="text-[11px] text-[#636366]">{contact.email}</p>
          <p className="text-[11px] text-[#636366]">{contact.phone}</p>
        </div>
      </div>
      <div className="text-center px-2">
        <p className="text-[10px] text-[#AEAEB2]">Source</p>
        <p className="text-[11px] font-medium text-[#1C1C1E]">{contact.leadSource}</p>
      </div>
      <div className="text-center px-2">
        <p className="text-[10px] text-[#AEAEB2]">Last Contact</p>
        <p className="text-[11px] font-medium text-[#1C1C1E]">{contact.lastContactDate}</p>
      </div>
      <div className="text-center px-2">
        <p className="text-[10px] text-[#AEAEB2]">Follow-up</p>
        <p className="text-[11px] font-medium text-[#FF9500]">{contact.nextFollowupDate ?? '—'}</p>
      </div>
      <div className="flex gap-1.5">
        <button className="w-7 h-7 rounded-full bg-[#34C759]/10 text-[#34C759] text-xs flex items-center justify-center hover:bg-[#34C759]/20">📞</button>
        <button className="w-7 h-7 rounded-full bg-[#007AFF]/10 text-[#007AFF] text-xs flex items-center justify-center hover:bg-[#007AFF]/20">✉</button>
        <button className="w-7 h-7 rounded-full bg-[#FF9500]/10 text-[#FF9500] text-xs flex items-center justify-center hover:bg-[#FF9500]/20">💬</button>
      </div>
    </div>
  );
}

export default function ContactsPage() {
  const contacts = getContacts();
  const [search, setSearch] = useState('');

  const filtered = search
    ? contacts.filter(c =>
        `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase())
      )
    : contacts;

  // Group alphabetically
  const grouped: Record<string, Contact[]> = {};
  filtered.forEach(c => {
    const letter = c.lastName[0].toUpperCase();
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(c);
  });
  const letters = Object.keys(grouped).sort();
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1C1E]">Contacts</h1>
          <p className="text-sm text-[#636366] mt-0.5">{contacts.length} contacts</p>
        </div>
        <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #007AFF, #5856D6)' }}>
          + New Contact
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#AEAEB2] text-sm">🔍</span>
        <input
          type="text"
          placeholder="Search contacts..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E5E5EA] rounded-xl text-sm text-[#1C1C1E] placeholder:text-[#AEAEB2] outline-none focus:border-[#007AFF] transition-colors"
        />
      </div>

      <div className="flex gap-4">
        {/* Alphabetical index */}
        <div className="flex flex-col items-center py-2 gap-0.5">
          {alphabet.map(letter => (
            <a
              key={letter}
              href={`#section-${letter}`}
              className={`text-[10px] font-semibold w-5 text-center rounded ${
                letters.includes(letter) ? 'text-[#007AFF] hover:bg-[#EBF5FF]' : 'text-[#AEAEB2]'
              }`}
            >
              {letter}
            </a>
          ))}
        </div>

        {/* Contact list */}
        <div className="flex-1">
          {letters.length === 0 ? (
            <div className="card border border-[#E5E5EA]/50 p-12 text-center">
              <p className="text-[#AEAEB2] text-sm">No contacts found</p>
            </div>
          ) : (
            letters.map(letter => (
              <div key={letter} id={`section-${letter}`} className="mb-4">
                <div className="flex items-center gap-2 mb-1 px-1">
                  <span className="text-xs font-bold text-[#636366]">{letter}</span>
                  <div className="flex-1 h-px bg-[#E5E5EA]"></div>
                </div>
                <div className="card border border-[#E5E5EA]/50">
                  {grouped[letter].map(contact => (
                    <ContactRow key={contact.id} contact={contact} />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
