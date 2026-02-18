'use client';

import { useState } from 'react';
import { mockNotes } from '@/lib/mock-data';
import type { Note } from '@/lib/types';

const NOTE_TYPE_META: Record<string, { icon: string; color: string; bg: string }> = {
  meeting: { icon: '🤝', color: '#34C759', bg: '#EDFFF2' },
  call: { icon: '📞', color: '#007AFF', bg: '#EBF5FF' },
  showing: { icon: '🏠', color: '#FF9500', bg: '#FFF3E0' },
  general: { icon: '📝', color: '#636366', bg: '#F2F2F7' },
  'ai-enhanced': { icon: '🤖', color: '#5856D6', bg: '#F0EEFF' },
};

function NoteCard({ note, onClick }: { note: Note; onClick: () => void }) {
  const meta = NOTE_TYPE_META[note.noteType] ?? NOTE_TYPE_META.general;

  return (
    <div
      className="card border border-[#E5E5EA]/50 p-4 hover:shadow-md transition-all cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start gap-2 mb-2">
        <span className="text-lg flex-shrink-0">{meta.icon}</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#1C1C1E] leading-snug">{note.title}</p>
          {note.contactName && (
            <p className="text-[11px] text-[#007AFF] mt-0.5">👤 {note.contactName}</p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          {note.aiEnhanced && (
            <span className="text-[9px] bg-[#F0EEFF] text-[#5856D6] px-1.5 py-0.5 rounded-full font-semibold">AI ✨</span>
          )}
          {note.hasVoiceRecording && (
            <span className="text-[9px] bg-[#EBF5FF] text-[#007AFF] px-1.5 py-0.5 rounded-full font-semibold">
              🎙 {note.duration ? `${Math.floor(note.duration / 60)}:${String(note.duration % 60).padStart(2, '0')}` : ''}
            </span>
          )}
        </div>
      </div>

      {note.aiSummary && (
        <div className="bg-[#F0EEFF] rounded-lg px-3 py-2 mb-2">
          <p className="text-[10px] font-semibold text-[#5856D6] mb-0.5">AI Summary</p>
          <p className="text-[11px] text-[#636366] line-clamp-2">{note.aiSummary}</p>
        </div>
      )}

      <p className="text-[11px] text-[#636366] line-clamp-3 mb-2">{note.content}</p>

      {note.propertyAddress && (
        <p className="text-[10px] text-[#636366] mb-1">📍 {note.propertyAddress}</p>
      )}

      <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F2F2F7]">
        <div className="flex gap-1 flex-wrap">
          {note.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-[9px] bg-[#F2F2F7] text-[#636366] px-1.5 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
        <p className="text-[10px] text-[#AEAEB2] flex-shrink-0">
          {new Date(note.updatedAt).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
}

function NoteDetail({ note, onClose }: { note: Note; onClose: () => void }) {
  const meta = NOTE_TYPE_META[note.noteType] ?? NOTE_TYPE_META.general;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-end z-50" onClick={onClose}>
      <div
        className="h-full w-[480px] bg-white overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-[#E5E5EA] px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{meta.icon}</span>
            <div>
              <p className="text-sm font-semibold text-[#1C1C1E]">{note.title}</p>
              <p className="text-[10px] text-[#AEAEB2]">
                {new Date(note.updatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-[#F2F2F7] flex items-center justify-center text-[#636366] text-xs hover:bg-[#E5E5EA]">
            ✕
          </button>
        </div>

        <div className="p-5">
          {/* Meta */}
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {note.contactName && (
              <span className="text-[11px] bg-[#EBF5FF] text-[#007AFF] px-2 py-1 rounded-lg font-medium">👤 {note.contactName}</span>
            )}
            {note.propertyAddress && (
              <span className="text-[11px] bg-[#F2F2F7] text-[#636366] px-2 py-1 rounded-lg">📍 {note.propertyAddress}</span>
            )}
            {note.hasVoiceRecording && (
              <span className="text-[11px] bg-[#EBF5FF] text-[#007AFF] px-2 py-1 rounded-lg font-medium">
                🎙 Voice — {note.duration ? `${Math.floor(note.duration / 60)}:${String(note.duration % 60).padStart(2, '0')}` : ''}
              </span>
            )}
          </div>

          {/* AI Summary */}
          {note.aiSummary && (
            <div className="bg-[#F0EEFF] rounded-xl px-4 py-3 mb-4">
              <p className="text-[11px] font-bold text-[#5856D6] mb-1.5">✨ AI Summary</p>
              <p className="text-sm text-[#636366]">{note.aiSummary}</p>
            </div>
          )}

          {/* Full Content */}
          <div className="prose prose-sm max-w-none">
            <p className="text-xs font-bold text-[#AEAEB2] uppercase tracking-wider mb-2">Note</p>
            {note.content.split('\n').map((line, i) => (
              line.trim() === ''
                ? <br key={i} />
                : <p key={i} className="text-sm text-[#1C1C1E] leading-relaxed mb-1">{line}</p>
            ))}
          </div>

          {/* Tags */}
          {note.tags.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#F2F2F7]">
              <p className="text-[10px] font-bold text-[#AEAEB2] uppercase tracking-wider mb-2">Tags</p>
              <div className="flex flex-wrap gap-1">
                {note.tags.map(tag => (
                  <span key={tag} className="text-[11px] bg-[#F2F2F7] text-[#636366] px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function NotesPage() {
  const [selected, setSelected] = useState<Note | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const types = ['all', 'meeting', 'call', 'showing', 'general'];
  const filtered = filter === 'all' ? mockNotes : mockNotes.filter(n => n.noteType === filter);

  const aiCount = mockNotes.filter(n => n.aiEnhanced).length;
  const voiceCount = mockNotes.filter(n => n.hasVoiceRecording).length;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1C1E]">Notes</h1>
          <p className="text-sm text-[#636366] mt-0.5">{mockNotes.length} notes · {aiCount} AI-enhanced · {voiceCount} with voice</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 rounded-xl text-sm font-semibold bg-white border border-[#E5E5EA] text-[#636366] hover:bg-[#F2F2F7]">
            🎙 Voice Note
          </button>
          <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #007AFF, #5856D6)' }}>
            + New Note
          </button>
        </div>
      </div>

      {/* AI Banner */}
      <div className="card border border-[#5856D6]/20 p-4 mb-5"
           style={{ background: 'linear-gradient(135deg, #F0EEFF, #EBF5FF)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
               style={{ background: 'linear-gradient(135deg, #5856D6, #007AFF)' }}>
            ✨
          </div>
          <div>
            <p className="text-sm font-semibold text-[#5856D6]">AI Note Enhancement Active</p>
            <p className="text-[11px] text-[#636366]">Your notes can be auto-summarized and enhanced using AI. {aiCount} notes enhanced so far.</p>
          </div>
        </div>
      </div>

      {/* Type filter */}
      <div className="flex items-center gap-1 bg-white rounded-lg border border-[#E5E5EA] p-1 mb-5 self-start inline-flex">
        {types.map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              filter === t ? 'bg-[#007AFF] text-white' : 'text-[#636366] hover:bg-[#F2F2F7]'
            }`}
          >
            {t === 'all' ? 'All' : `${NOTE_TYPE_META[t]?.icon} ${t}`}
          </button>
        ))}
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-2 gap-3">
        {filtered.map(note => (
          <NoteCard key={note.id} note={note} onClick={() => setSelected(note)} />
        ))}
      </div>

      {/* Note Detail Drawer */}
      {selected && (
        <NoteDetail note={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
