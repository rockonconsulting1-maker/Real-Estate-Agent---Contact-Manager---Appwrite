import { getClients, mockProperties } from '@/lib/mock-data';

function PipelineProgress({ stage }: { stage?: string }) {
  const stages = ['Consultation Scheduled', 'Pre-Approval', 'Property Search', 'Offer Submitted', 'Under Contract', 'Inspection/Appraisal', 'Closing', 'Closed Won'];
  const sellerStages = ['CMA/Listing Presentation', 'Listing Agreement', 'Pre-Market Prep', 'Active Listing', 'Offer Received', 'Under Contract', 'Closing', 'Closed Won'];

  const allStages = [...stages, ...sellerStages];
  const idx = allStages.indexOf(stage ?? '');
  const progress = idx >= 0 ? Math.round((idx / (stages.length - 1)) * 100) : 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <p className="text-[10px] text-[#AEAEB2]">{stage}</p>
        <p className="text-[10px] text-[#AEAEB2]">{progress}%</p>
      </div>
      <div className="h-1.5 bg-[#F2F2F7] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.max(progress, 5)}%`,
            background: progress >= 80 ? '#34C759' : '#007AFF',
          }}
        />
      </div>
    </div>
  );
}

export default function ClientsPage() {
  const clients = getClients();
  const activeClients = clients.filter(c => c.lifecycleStage === 'client');
  const pastClients = clients.filter(c => c.lifecycleStage === 'past-client');

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1C1E]">Clients</h1>
          <p className="text-sm text-[#636366] mt-0.5">{activeClients.length} active · {pastClients.length} past</p>
        </div>
        <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #007AFF, #5856D6)' }}>
          + New Client
        </button>
      </div>

      {/* Active Clients */}
      <h2 className="text-xs font-bold text-[#636366] uppercase tracking-wider mb-3">Active Clients</h2>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {activeClients.map(client => (
          <div key={client.id} className="card border border-[#E5E5EA]/50 p-4 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0"
                   style={{ backgroundColor: client.avatarColor }}>
                {client.avatarInitials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#1C1C1E]">{client.firstName} {client.lastName}</p>
                <p className="text-[11px] text-[#636366]">{client.email}</p>
                <p className="text-[11px] text-[#636366]">{client.phone}</p>
              </div>
              <span className={`text-[10px] px-2 py-1 rounded-lg font-semibold ${
                client.leadType === 'buyer'
                  ? 'bg-[#EBF5FF] text-[#007AFF]'
                  : 'bg-[#EDFFF2] text-[#34C759]'
              }`}>
                {client.leadType === 'buyer' ? '🏠 Buyer' : '🏷 Seller'}
              </span>
            </div>

            <PipelineProgress stage={client.pipelineStage} />

            <div className="grid grid-cols-2 gap-3 mt-4">
              {client.closingDate && (
                <div className="bg-[#F2F2F7] rounded-lg p-2.5">
                  <p className="text-[10px] text-[#AEAEB2]">Closing Date</p>
                  <p className="text-sm font-semibold text-[#1C1C1E]">{client.closingDate}</p>
                </div>
              )}
              {client.commissionAmount && (
                <div className="bg-[#EDFFF2] rounded-lg p-2.5">
                  <p className="text-[10px] text-[#AEAEB2]">Commission</p>
                  <p className="text-sm font-semibold text-[#34C759]">${client.commissionAmount.toLocaleString()}</p>
                </div>
              )}
              {client.preapprovalAmount && (
                <div className="bg-[#F2F2F7] rounded-lg p-2.5">
                  <p className="text-[10px] text-[#AEAEB2]">Pre-Approved</p>
                  <p className="text-sm font-semibold text-[#1C1C1E]">${(client.preapprovalAmount / 1000).toFixed(0)}K</p>
                </div>
              )}
              <div className="bg-[#F2F2F7] rounded-lg p-2.5">
                <p className="text-[10px] text-[#AEAEB2]">Next Follow-up</p>
                <p className="text-sm font-semibold text-[#FF9500]">{client.nextFollowupDate ?? '—'}</p>
              </div>
            </div>

            {client.address && (
              <div className="mt-3 pt-3 border-t border-[#F2F2F7]">
                <p className="text-[11px] text-[#636366]">📍 {client.address}</p>
              </div>
            )}

            <div className="flex gap-2 mt-3">
              <button className="flex-1 py-2 rounded-lg text-xs font-semibold bg-[#007AFF]/10 text-[#007AFF] hover:bg-[#007AFF]/20 transition-all">
                View Profile
              </button>
              <button className="flex-1 py-2 rounded-lg text-xs font-semibold bg-[#34C759]/10 text-[#34C759] hover:bg-[#34C759]/20 transition-all">
                Add Note
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Active Listings */}
      <h2 className="text-xs font-bold text-[#636366] uppercase tracking-wider mb-3">Active Listings</h2>
      <div className="grid grid-cols-3 gap-3 mb-8">
        {mockProperties.map(prop => (
          <div key={prop.id} className="card border border-[#E5E5EA]/50 p-4 hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                prop.listingStatus === 'Active' ? 'bg-[#EDFFF2] text-[#34C759]' :
                prop.listingStatus === 'Pending' ? 'bg-[#FFF3E0] text-[#FF9500]' :
                'bg-[#F2F2F7] text-[#636366]'
              }`}>
                {prop.listingStatus}
              </span>
              {prop.daysOnMarket > 0 && (
                <span className="text-[10px] text-[#AEAEB2]">{prop.daysOnMarket} DOM</span>
              )}
            </div>
            <p className="text-sm font-semibold text-[#1C1C1E] mb-1">{prop.address}</p>
            <p className="text-[11px] text-[#636366] mb-2">{prop.neighborhood}, {prop.city}</p>
            <p className="text-xl font-bold text-[#007AFF] mb-2">${prop.listingPrice.toLocaleString()}</p>
            <div className="flex items-center gap-3 text-[11px] text-[#636366]">
              <span>🛏 {prop.bedrooms}</span>
              <span>🚿 {prop.bathrooms}</span>
              <span>📐 {prop.sqft.toLocaleString()} sqft</span>
            </div>
            <p className="text-[10px] text-[#AEAEB2] mt-2">MLS# {prop.mlsNumber}</p>
          </div>
        ))}
      </div>

      {/* Past Clients */}
      <h2 className="text-xs font-bold text-[#636366] uppercase tracking-wider mb-3">Past Clients (SOI)</h2>
      <div className="card border border-[#E5E5EA]/50">
        {pastClients.map(client => (
          <div key={client.id} className="px-4 py-3.5 border-b border-[#F2F2F7] last:border-b-0 flex items-center gap-3 hover:bg-[#F9F9F9] transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0"
                 style={{ backgroundColor: client.avatarColor }}>
              {client.avatarInitials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#1C1C1E]">{client.firstName} {client.lastName}</p>
              <p className="text-[11px] text-[#636366]">{client.email} · {client.phone}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-[#AEAEB2]">Last Contact</p>
              <p className="text-[11px] font-medium text-[#1C1C1E]">{client.lastContactDate}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-[#AEAEB2]">Next Touch</p>
              <p className="text-[11px] font-medium text-[#007AFF]">{client.nextFollowupDate ?? '—'}</p>
            </div>
            <div className="flex flex-wrap gap-1 max-w-[120px]">
              {client.tags.slice(0, 2).map(t => (
                <span key={t} className="text-[9px] bg-[#F2F2F7] text-[#636366] px-1.5 py-0.5 rounded">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
