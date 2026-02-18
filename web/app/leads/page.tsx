'use client';

import { useState } from 'react';
import { getLeads } from '@/lib/mock-data';
import type { Contact, PipelineStage } from '@/lib/types';

const PIPELINE_STAGES: PipelineStage[] = [
  'New Inquiry',
  'Consultation Scheduled',
  'Pre-Approval',
  'Property Search',
  'Offer Submitted',
  'Under Contract',
  'Closed Won',
];

function TemperatureBadge({ temp }: { temp?: string }) {
  if (!temp) return null;
  const cls =
    temp === 'Hot' ? 'bg-[#FFE5E5] text-[#FF3B30]' :
    temp === 'Warm' ? 'bg-[#FFF3E0] text-[#FF9500]' :
    'bg-[#E5F0FF] text-[#007AFF]';
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${cls}`}>
      {temp === 'Hot' ? '🔥' : temp === 'Warm' ? '🟡' : '❄️'} {temp}
    </span>
  );
}

function LeadRow({ lead }: { lead: Contact }) {
  return (
    <div className="px-4 py-3.5 hover:bg-[#F9F9F9] transition-colors cursor-pointer border-b border-[#F2F2F7] last:border-b-0">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
             style={{ backgroundColor: lead.avatarColor }}>
          {lead.avatarInitials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-[#1C1C1E]">{lead.firstName} {lead.lastName}</p>
            <TemperatureBadge temp={lead.leadTemperature} />
          </div>
          <p className="text-[11px] text-[#636366]">{lead.email} · {lead.phone}</p>
        </div>
        <div className="text-center px-3">
          <p className="text-xs text-[#AEAEB2]">Stage</p>
          <p className="text-[11px] font-medium text-[#007AFF]">{lead.pipelineStage}</p>
        </div>
        <div className="text-center px-3">
          <p className="text-xs text-[#AEAEB2]">Source</p>
          <p className="text-[11px] font-medium text-[#1C1C1E]">{lead.leadSource}</p>
        </div>
        <div className="text-center px-3">
          <p className="text-xs text-[#AEAEB2]">Score</p>
          <p className="text-lg font-bold text-[#1C1C1E]">{lead.leadScore ?? '—'}</p>
        </div>
        <div className="text-center px-3">
          <p className="text-xs text-[#AEAEB2]">Follow-up</p>
          <p className="text-[11px] font-medium text-[#FF9500]">{lead.nextFollowupDate ?? '—'}</p>
        </div>
        <div className="flex gap-1.5">
          {lead.preferredContactMethod === 'Phone' || lead.preferredContactMethod === 'Text' ? (
            <button className="w-7 h-7 rounded-full bg-[#34C759]/10 text-[#34C759] text-xs flex items-center justify-center hover:bg-[#34C759]/20">📞</button>
          ) : null}
          <button className="w-7 h-7 rounded-full bg-[#007AFF]/10 text-[#007AFF] text-xs flex items-center justify-center hover:bg-[#007AFF]/20">✉</button>
        </div>
      </div>
    </div>
  );
}

function KanbanCard({ lead }: { lead: Contact }) {
  return (
    <div className="card border border-[#E5E5EA]/50 p-3 mb-2 cursor-pointer hover:shadow-md transition-all">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
             style={{ backgroundColor: lead.avatarColor }}>
          {lead.avatarInitials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-[#1C1C1E] truncate">{lead.firstName} {lead.lastName}</p>
          <p className="text-[10px] text-[#636366] truncate">{lead.leadSource}</p>
        </div>
        <TemperatureBadge temp={lead.leadTemperature} />
      </div>
      {lead.budgetMax && (
        <p className="text-[10px] text-[#636366] mb-1">
          Budget: ${(lead.budgetMax / 1000).toFixed(0)}K
        </p>
      )}
      {lead.nextFollowupDate && (
        <p className="text-[10px] text-[#FF9500]">📅 {lead.nextFollowupDate}</p>
      )}
      <div className="flex items-center justify-between mt-2">
        <span className="text-[10px] text-[#AEAEB2]">Score: {lead.leadScore ?? '—'}</span>
        <span className="text-[10px] text-[#636366]">{lead.leadType}</span>
      </div>
    </div>
  );
}

export default function LeadsPage() {
  const leads = getLeads();
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [filter, setFilter] = useState<'all' | 'Hot' | 'Warm' | 'Cold'>('all');

  const filtered = filter === 'all' ? leads : leads.filter(l => l.leadTemperature === filter);

  const byStage = (stage: PipelineStage) => filtered.filter(l => l.pipelineStage === stage);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1C1E]">Leads</h1>
          <p className="text-sm text-[#636366] mt-0.5">{leads.length} leads total · {leads.filter(l => l.leadTemperature === 'Hot').length} hot</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Temperature Filter */}
          <div className="flex items-center gap-1 bg-white rounded-lg border border-[#E5E5EA] p-1">
            {(['all', 'Hot', 'Warm', 'Cold'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                  filter === f ? 'bg-[#007AFF] text-white' : 'text-[#636366] hover:bg-[#F2F2F7]'
                }`}
              >
                {f === 'all' ? 'All' : f === 'Hot' ? '🔥 Hot' : f === 'Warm' ? '🟡 Warm' : '❄️ Cold'}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-white rounded-lg border border-[#E5E5EA] p-1">
            <button
              onClick={() => setView('list')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${view === 'list' ? 'bg-[#007AFF] text-white' : 'text-[#636366] hover:bg-[#F2F2F7]'}`}
            >
              ≡ List
            </button>
            <button
              onClick={() => setView('kanban')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${view === 'kanban' ? 'bg-[#007AFF] text-white' : 'text-[#636366] hover:bg-[#F2F2F7]'}`}
            >
              ⊞ Kanban
            </button>
          </div>

          <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #007AFF, #5856D6)' }}>
            + New Lead
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex gap-3 mb-5">
        {[
          { label: 'Hot', count: leads.filter(l => l.leadTemperature === 'Hot').length, color: '#FF3B30', bg: '#FFE5E5' },
          { label: 'Warm', count: leads.filter(l => l.leadTemperature === 'Warm').length, color: '#FF9500', bg: '#FFF3E0' },
          { label: 'Cold', count: leads.filter(l => l.leadTemperature === 'Cold').length, color: '#007AFF', bg: '#E5F0FF' },
          { label: 'Buyer', count: leads.filter(l => l.leadType === 'buyer').length, color: '#5856D6', bg: '#F0EEFF' },
          { label: 'Seller', count: leads.filter(l => l.leadType === 'seller').length, color: '#34C759', bg: '#EDFFF2' },
          { label: 'Investor', count: leads.filter(l => l.leadType === 'investor').length, color: '#FF9500', bg: '#FFF8ED' },
        ].map(s => (
          <div key={s.label} className="card px-4 py-2.5 border border-[#E5E5EA]/50 flex items-center gap-2">
            <span className="text-lg font-bold" style={{ color: s.color }}>{s.count}</span>
            <span className="text-xs text-[#636366]">{s.label}</span>
          </div>
        ))}
      </div>

      {/* List View */}
      {view === 'list' && (
        <div className="card border border-[#E5E5EA]/50">
          <div className="px-4 py-2 border-b border-[#F2F2F7] flex items-center gap-3">
            <span className="flex-1 text-[10px] font-semibold text-[#AEAEB2] uppercase tracking-wide">Contact</span>
            <span className="w-40 text-center text-[10px] font-semibold text-[#AEAEB2] uppercase tracking-wide">Stage</span>
            <span className="w-24 text-center text-[10px] font-semibold text-[#AEAEB2] uppercase tracking-wide">Source</span>
            <span className="w-16 text-center text-[10px] font-semibold text-[#AEAEB2] uppercase tracking-wide">Score</span>
            <span className="w-28 text-center text-[10px] font-semibold text-[#AEAEB2] uppercase tracking-wide">Follow-up</span>
            <span className="w-16"></span>
          </div>
          {filtered.map(lead => (
            <LeadRow key={lead.id} lead={lead} />
          ))}
        </div>
      )}

      {/* Kanban View */}
      {view === 'kanban' && (
        <div className="flex gap-3 overflow-x-auto pb-4">
          {PIPELINE_STAGES.map(stage => {
            const stageLeads = byStage(stage);
            return (
              <div key={stage} className="flex-shrink-0 w-56">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#636366]">{stage}</p>
                  <span className="w-5 h-5 rounded-full bg-[#F2F2F7] text-[10px] font-bold text-[#636366] flex items-center justify-center">
                    {stageLeads.length}
                  </span>
                </div>
                <div className="bg-[#F2F2F7] rounded-xl p-2 min-h-32">
                  {stageLeads.map(lead => (
                    <KanbanCard key={lead.id} lead={lead} />
                  ))}
                  {stageLeads.length === 0 && (
                    <div className="flex items-center justify-center h-20">
                      <p className="text-[11px] text-[#AEAEB2]">No leads</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
