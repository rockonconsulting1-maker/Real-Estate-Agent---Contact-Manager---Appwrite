import { mockDashboardStats, mockActivityFeed, mockTasks, mockCalendarEvents, getLeads } from '@/lib/mock-data';

function StatCard({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color?: string }) {
  return (
    <div className="card p-4 border border-[#E5E5EA]/50">
      <p className="text-[11px] font-medium text-[#636366] uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-bold mt-1" style={{ color: color || '#1C1C1E' }}>{value}</p>
      {sub && <p className="text-[11px] text-[#AEAEB2] mt-0.5">{sub}</p>}
    </div>
  );
}

export default function DashboardPage() {
  const stats = mockDashboardStats;
  const leads = getLeads();
  const hotLeads = leads.filter(l => l.leadTemperature === 'Hot');
  const upcomingTasks = mockTasks.filter(t => !t.completed).slice(0, 5);
  const upcomingEvents = mockCalendarEvents.slice(0, 4);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1C1C1E]">Good morning, Alex 👋</h1>
        <p className="text-sm text-[#636366] mt-0.5">Wednesday, February 18, 2026 · Calgary, AB</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        <StatCard label="Total Leads" value={stats.totalLeads} sub="This month" />
        <StatCard label="Hot Leads" value={stats.hotLeads} sub="Need attention" color="#FF3B30" />
        <StatCard label="Active Clients" value={stats.activeClients} sub="In pipeline" color="#34C759" />
        <StatCard label="Revenue YTD" value={`$${stats.revenueYTD.toLocaleString()}`} sub="Commission earned" color="#007AFF" />
        <StatCard label="Pending Tasks" value={stats.pendingTasks} sub="Requiring action" color="#FF9500" />
        <StatCard label="Showings" value={stats.upcomingShowings} sub="This week" />
        <StatCard label="Closings" value={stats.closingsThisMonth} sub="This month" color="#5856D6" />
        <StatCard label="Conversion" value={`${stats.conversionRate}%`} sub="Lead to client" color="#32ADE6" />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Hot Leads */}
        <div className="col-span-1">
          <div className="card border border-[#E5E5EA]/50">
            <div className="px-4 py-3 border-b border-[#F2F2F7] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#1C1C1E]">🔥 Hot Leads</h2>
              <a href="/leads" className="text-[11px] text-[#007AFF] font-medium">View all</a>
            </div>
            <div className="divide-y divide-[#F2F2F7]">
              {hotLeads.map(lead => (
                <div key={lead.id} className="px-4 py-3 hover:bg-[#F9F9F9] transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
                         style={{ backgroundColor: lead.avatarColor }}>
                      {lead.avatarInitials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#1C1C1E] truncate">{lead.firstName} {lead.lastName}</p>
                      <p className="text-[11px] text-[#636366] truncate">{lead.pipelineStage}</p>
                    </div>
                    <span className="text-sm font-bold text-[#1C1C1E]">{lead.leadScore}</span>
                  </div>
                  {lead.nextFollowupDate && (
                    <p className="text-[10px] text-[#FF9500] mt-1.5 ml-10">Follow-up: {lead.nextFollowupDate}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="col-span-1">
          <div className="card border border-[#E5E5EA]/50">
            <div className="px-4 py-3 border-b border-[#F2F2F7] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#1C1C1E]">✓ Pending Tasks</h2>
              <a href="/tasks" className="text-[11px] text-[#007AFF] font-medium">View all</a>
            </div>
            <div className="divide-y divide-[#F2F2F7]">
              {upcomingTasks.map(task => (
                <div key={task.id} className="px-4 py-3 hover:bg-[#F9F9F9] transition-colors cursor-pointer">
                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-[#C7C7CC] mt-0.5 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#1C1C1E] leading-tight">{task.title}</p>
                      {task.contactName && (
                        <p className="text-[11px] text-[#636366] mt-0.5">{task.contactName}</p>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${
                          task.priority === 'High' ? 'bg-[#FFE5E5] text-[#FF3B30]' :
                          task.priority === 'Medium' ? 'bg-[#FFF3E0] text-[#FF9500]' :
                          'bg-[#F2F2F7] text-[#636366]'
                        }`}>
                          {task.priority}
                        </span>
                        <span className="text-[10px] text-[#AEAEB2]">Due {task.dueDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="col-span-1">
          <div className="card border border-[#E5E5EA]/50">
            <div className="px-4 py-3 border-b border-[#F2F2F7]">
              <h2 className="text-sm font-semibold text-[#1C1C1E]">📋 Recent Activity</h2>
            </div>
            <div className="divide-y divide-[#F2F2F7]">
              {mockActivityFeed.map(item => (
                <div key={item.id} className="px-4 py-3 hover:bg-[#F9F9F9] transition-colors">
                  <div className="flex items-start gap-2">
                    <span className="text-base flex-shrink-0">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#1C1C1E] leading-tight">{item.description}</p>
                      {item.contactName && (
                        <p className="text-[11px] text-[#007AFF] mt-0.5">{item.contactName}</p>
                      )}
                      <p className="text-[10px] text-[#AEAEB2] mt-0.5">
                        {new Date(item.timestamp).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Calendar */}
        <div className="col-span-3">
          <div className="card border border-[#E5E5EA]/50">
            <div className="px-4 py-3 border-b border-[#F2F2F7] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#1C1C1E]">📅 Upcoming Events</h2>
              <a href="/calendar" className="text-[11px] text-[#007AFF] font-medium">View calendar</a>
            </div>
            <div className="grid grid-cols-4 gap-0 divide-x divide-[#F2F2F7]">
              {upcomingEvents.map(event => (
                <div key={event.id} className="px-4 py-3 hover:bg-[#F9F9F9] transition-colors cursor-pointer">
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: event.color }}></div>
                    <span className="text-[10px] font-semibold text-[#636366] uppercase">
                      {event.eventType}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#1C1C1E] leading-snug" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{event.title}</p>
                  <p className="text-[11px] text-[#636366] mt-1">{event.startDate}</p>
                  <p className="text-[11px] text-[#007AFF]">{event.startTime} – {event.endTime}</p>
                  {event.contactName && (
                    <p className="text-[10px] text-[#AEAEB2] mt-1">{event.contactName}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
