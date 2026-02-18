'use client';

import type { Contact } from '@/lib/types';

interface ContactCardProps {
  contact: Contact;
  showPipeline?: boolean;
}

export function TemperatureBadge({ temp }: { temp?: string }) {
  if (!temp) return null;
  const cls =
    temp === 'Hot' ? 'badge-hot' :
    temp === 'Warm' ? 'badge-warm' :
    'badge-cold';
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${cls}`}>
      {temp === 'Hot' ? '🔥' : temp === 'Warm' ? '🟡' : '❄️'} {temp}
    </span>
  );
}

export function Avatar({ contact, size = 'md' }: { contact: Contact; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-lg' };
  return (
    <div
      className={`${sizes[size]} rounded-full flex items-center justify-center font-semibold text-white flex-shrink-0`}
      style={{ backgroundColor: contact.avatarColor }}
    >
      {contact.avatarInitials}
    </div>
  );
}

export default function ContactCard({ contact, showPipeline = false }: ContactCardProps) {
  return (
    <div className="card p-4 hover:shadow-md transition-all cursor-pointer border border-[#E5E5EA]/50">
      <div className="flex items-start gap-3">
        <Avatar contact={contact} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-semibold text-[#1C1C1E] text-sm">
              {contact.firstName} {contact.lastName}
            </p>
            {contact.leadTemperature && (
              <TemperatureBadge temp={contact.leadTemperature} />
            )}
          </div>
          <p className="text-xs text-[#636366] mt-0.5">{contact.email}</p>
          <p className="text-xs text-[#636366]">{contact.phone}</p>
          {showPipeline && contact.pipelineStage && (
            <p className="text-xs text-[#007AFF] mt-1 font-medium">{contact.pipelineStage}</p>
          )}
          <div className="flex items-center gap-1 mt-2 flex-wrap">
            {contact.tags.slice(0, 3).map(tag => (
              <span key={tag} className="text-[10px] bg-[#F2F2F7] text-[#636366] px-1.5 py-0.5 rounded-md">
                {tag}
              </span>
            ))}
          </div>
        </div>
        {contact.leadScore !== undefined && (
          <div className="flex-shrink-0 text-right">
            <div className="text-lg font-bold text-[#1C1C1E]">{contact.leadScore}</div>
            <div className="text-[10px] text-[#AEAEB2]">score</div>
          </div>
        )}
      </div>
      {contact.nextFollowupDate && (
        <div className="mt-3 pt-3 border-t border-[#F2F2F7] flex items-center gap-1.5">
          <span className="text-[10px] text-[#AEAEB2]">Follow-up:</span>
          <span className="text-[10px] font-medium text-[#FF9500]">{contact.nextFollowupDate}</span>
          <span className="ml-auto text-[10px] text-[#AEAEB2]">via {contact.preferredContactMethod}</span>
        </div>
      )}
    </div>
  );
}
