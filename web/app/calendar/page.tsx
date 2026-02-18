import { mockCalendarEvents } from '@/lib/mock-data';

const EVENT_TYPE_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  showing: { bg: '#EBF5FF', text: '#007AFF', label: '🏠 Showing' },
  meeting: { bg: '#EDFFF2', text: '#34C759', label: '🤝 Meeting' },
  'follow-up': { bg: '#FFF3E0', text: '#FF9500', label: '📞 Follow-up' },
  'open-house': { bg: '#FFE5E5', text: '#FF3B30', label: '🚪 Open House' },
  closing: { bg: '#F0EEFF', text: '#5856D6', label: '🎉 Closing' },
};

function EventCard({ event }: { event: typeof mockCalendarEvents[0] }) {
  const meta = EVENT_TYPE_COLORS[event.eventType] ?? { bg: '#F2F2F7', text: '#636366', label: event.eventType };

  return (
    <div className="card border border-[#E5E5EA]/50 p-4 hover:shadow-md transition-all cursor-pointer">
      <div className="flex items-start gap-3">
        <div className="w-10 flex-shrink-0 text-center">
          <p className="text-lg font-bold text-[#1C1C1E]">
            {new Date(event.startDate).getDate()}
          </p>
          <p className="text-[10px] text-[#636366] uppercase font-medium">
            {new Date(event.startDate).toLocaleString('en-US', { month: 'short' })}
          </p>
        </div>
        <div className="w-px self-stretch bg-[#E5E5EA] mx-1 flex-shrink-0"></div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: meta.bg, color: meta.text }}>
              {meta.label}
            </span>
            {!event.confirmed && (
              <span className="text-[10px] text-[#FF9500] font-medium">Tentative</span>
            )}
          </div>
          <p className="text-sm font-semibold text-[#1C1C1E] leading-snug">{event.title}</p>
          <p className="text-[11px] text-[#007AFF] mt-0.5">⏰ {event.startTime} – {event.endTime}</p>
          {event.propertyAddress && (
            <p className="text-[11px] text-[#636366] mt-0.5">📍 {event.propertyAddress}</p>
          )}
          {event.contactName && (
            <p className="text-[11px] text-[#636366] mt-0.5">👤 {event.contactName}</p>
          )}
          {event.notes && (
            <p className="text-[11px] text-[#AEAEB2] mt-1.5 line-clamp-2">{event.notes}</p>
          )}
        </div>
        <div className="flex gap-1.5 flex-shrink-0">
          <button className="w-7 h-7 rounded-full bg-[#F2F2F7] text-[11px] flex items-center justify-center hover:bg-[#E5E5EA]">✏️</button>
          <button className="w-7 h-7 rounded-full bg-[#F2F2F7] text-[11px] flex items-center justify-center hover:bg-[#E5E5EA]">🗑️</button>
        </div>
      </div>
    </div>
  );
}

export default function CalendarPage() {
  const events = [...mockCalendarEvents].sort((a, b) => a.startDate.localeCompare(b.startDate));

  // Group by date
  const grouped: Record<string, typeof mockCalendarEvents> = {};
  events.forEach(e => {
    if (!grouped[e.startDate]) grouped[e.startDate] = [];
    grouped[e.startDate].push(e);
  });

  const today = '2026-02-18';
  const upcoming = Object.keys(grouped).filter(d => d >= today).sort();
  const past = Object.keys(grouped).filter(d => d < today).sort().reverse();

  const typeStats = Object.values(EVENT_TYPE_COLORS);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1C1E]">Calendar</h1>
          <p className="text-sm text-[#636366] mt-0.5">{events.length} events scheduled</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #007AFF, #5856D6)' }}>
            + New Event
          </button>
        </div>
      </div>

      {/* Event type legend */}
      <div className="flex items-center gap-2 mb-5 flex-wrap">
        {Object.entries(EVENT_TYPE_COLORS).map(([type, meta]) => (
          <span key={type} className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
                style={{ backgroundColor: meta.bg, color: meta.text }}>
            {meta.label}
          </span>
        ))}
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-5 gap-2 mb-6">
        {Object.entries(EVENT_TYPE_COLORS).map(([type, meta]) => {
          const count = events.filter(e => e.eventType === type).length;
          return (
            <div key={type} className="card border border-[#E5E5EA]/50 p-3 text-center">
              <p className="text-xl font-bold" style={{ color: meta.text }}>{count}</p>
              <p className="text-[10px] text-[#636366] mt-0.5 capitalize">{type.replace('-', ' ')}</p>
            </div>
          );
        })}
      </div>

      {/* Upcoming Events */}
      {upcoming.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xs font-bold text-[#636366] uppercase tracking-wider mb-3">Upcoming</h2>
          <div className="flex flex-col gap-3">
            {upcoming.map(date => (
              <div key={date}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#1C1C1E]">
                    {new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </span>
                  {date === today && (
                    <span className="text-[10px] bg-[#007AFF] text-white px-2 py-0.5 rounded-full font-semibold">Today</span>
                  )}
                  <div className="flex-1 h-px bg-[#E5E5EA]"></div>
                </div>
                <div className="flex flex-col gap-2">
                  {grouped[date].map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Past Events */}
      {past.length > 0 && (
        <div>
          <h2 className="text-xs font-bold text-[#AEAEB2] uppercase tracking-wider mb-3">Past</h2>
          <div className="flex flex-col gap-3 opacity-60">
            {past.map(date => (
              <div key={date}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#636366]">
                    {new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </span>
                  <div className="flex-1 h-px bg-[#E5E5EA]"></div>
                </div>
                <div className="flex flex-col gap-2">
                  {grouped[date].map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
