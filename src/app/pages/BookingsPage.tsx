import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import imgContainer from "figma:asset/e93d12ea148e6f48ba8f907abe438324818d15c3.png";
import imgContainer1 from "figma:asset/6aaa9f6cf78029c90e0b40150301dd58e6b1debd.png";

interface Booking {
  id: string; propertyId: string; propertyTitle: string; propertyImage: string;
  location: string; moveInDate: string; leaseEndDate: string;
  status: 'active' | 'upcoming' | 'pending-payment';
  totalAmount: number; paidAmount: number;
  nextPaymentDate?: string; nextPaymentAmount?: number;
  manager: { name: string }; hasKey: boolean; unreadMessages: number;
}

const mockBookings: Booking[] = [
  { id: '1', propertyId: '1', propertyTitle: '3 Bedroom Duplex - Bodija', propertyImage: imgContainer,
    location: 'Bodija, Ibadan', moveInDate: '2026-05-01', leaseEndDate: '2027-04-30',
    status: 'active', totalAmount: 1800000, paidAmount: 1800000,
    manager: { name: 'Adewale Properties' }, hasKey: true, unreadMessages: 0 },
  { id: '2', propertyId: '9', propertyTitle: '2 Bedroom Apartment - Sango', propertyImage: imgContainer1,
    location: 'Sango, Ibadan', moveInDate: '2026-07-01', leaseEndDate: '2027-06-30',
    status: 'upcoming', totalAmount: 1500000, paidAmount: 750000,
    nextPaymentDate: '2026-06-15', nextPaymentAmount: 750000,
    manager: { name: 'Sango Estates' }, hasKey: false, unreadMessages: 2 },
];

const fmt = (n: number) => `NGN ${n.toLocaleString()}`;
const fmtDate = (s: string) => new Date(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export function BookingsPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Booking | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [chatMsg, setChatMsg] = useState('');

  const active = mockBookings.filter(b => b.status === 'active');
  const upcoming = mockBookings.filter(b => b.status !== 'active');

  return (
    <div className="min-h-screen bg-[#F7F6F3] flex flex-col">
      <Header />

      <div className="pt-28 flex-1">
        <div className="max-w-[1100px] mx-auto px-5 md:px-10 pb-20">

          {/* Page header */}
          <div className="mb-10">
            <span className="inline-flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase mb-3">
              <span className="w-4 h-px bg-[#0a7b67]" />
              Tenant portal
            </span>
            <h1 className="font-['Geist:Bold',sans-serif] text-[32px] md:text-[44px] text-[#0D1117] tracking-[-2px] md:tracking-[-2.5px] leading-[1.05]">
              My bookings
            </h1>
          </div>

          {mockBookings.length === 0 ? (
            <EmptyBookings onBrowse={() => navigate('/')} />
          ) : (
            <div className="flex flex-col gap-10">
              {active.length > 0 && (
                <BookingGroup label="Active" bookings={active} onSelect={setSelected} />
              )}
              {upcoming.length > 0 && (
                <BookingGroup label="Upcoming" bookings={upcoming} onSelect={setSelected} />
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />

      {/* Booking details modal */}
      {selected && !showChat && (
        <Modal onClose={() => setSelected(null)}>
          <div className="flex items-center justify-between px-6 py-5 border-b border-black/[0.06]">
            <h2 className="font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] tracking-[-0.8px]">Booking details</h2>
            <CloseBtn onClick={() => setSelected(null)} />
          </div>
          <div className="p-6 flex flex-col gap-5 overflow-y-auto max-h-[calc(90vh-80px)]">
            <img src={selected.propertyImage} alt={selected.propertyTitle} className="w-full h-[180px] object-cover rounded-[14px]"/>
            <div>
              <h3 className="font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] tracking-[-0.7px] mb-1">{selected.propertyTitle}</h3>
              <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6d7179] tracking-[-0.3px]">{selected.location}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Move-in', value: fmtDate(selected.moveInDate) },
                { label: 'Lease ends', value: fmtDate(selected.leaseEndDate) },
              ].map(item => (
                <div key={item.label} className="bg-[#F7F6F3] rounded-[12px] p-4">
                  <p className="font-['Geist:Medium',sans-serif] text-[10px] text-[#9ca3af] tracking-[0.1em] uppercase mb-1">{item.label}</p>
                  <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">{item.value}</p>
                </div>
              ))}
            </div>
            {/* Payment */}
            <div className="p-1.5 rounded-[18px] ring-1 ring-[#0a7b67]/15" style={{ background: 'rgba(10,123,103,0.04)' }}>
              <div className="bg-white rounded-[calc(18px-6px)] p-5">
                <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px] mb-4">Payment status</p>
                <div className="flex flex-col gap-2 mb-3">
                  {[
                    { label: 'Total', value: fmt(selected.totalAmount), color: '#0D1117' },
                    { label: 'Paid', value: fmt(selected.paidAmount), color: '#0a7b67' },
                    ...(selected.paidAmount < selected.totalAmount ? [{ label: 'Remaining', value: fmt(selected.totalAmount - selected.paidAmount), color: '#DC2626' }] : []),
                  ].map(row => (
                    <div key={row.label} className="flex items-center justify-between">
                      <span className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6d7179] tracking-[-0.3px]">{row.label}</span>
                      <span className="font-['Geist:Bold',sans-serif] text-[14px] tracking-[-0.5px]" style={{ color: row.color }}>{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="w-full bg-[#E8F3F0] rounded-full h-1.5 mb-1">
                  <div className="bg-[#0a7b67] h-1.5 rounded-full transition-all" style={{ width: `${(selected.paidAmount / selected.totalAmount) * 100}%` }} />
                </div>
                <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#6d7179] tracking-[-0.3px]">
                  {Math.round((selected.paidAmount / selected.totalAmount) * 100)}% paid
                </p>
              </div>
            </div>
            {/* Manager */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0a7b67]/10 ring-1 ring-[#0a7b67]/20 flex items-center justify-center">
                  <span className="font-['Geist:Bold',sans-serif] text-[13px] text-[#0a7b67]">{selected.manager.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">{selected.manager.name}</p>
                  <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6d7179] tracking-[-0.3px]">Property manager</p>
                </div>
              </div>
              <button onClick={() => setShowChat(true)} className="px-4 py-2 rounded-full bg-[#0a7b67] hover:bg-[#025042] font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] transition-all active:scale-95">
                Message
              </button>
            </div>
            <button onClick={() => navigate(`/property/${selected.propertyId}`)} className="w-full py-3 rounded-full ring-1 ring-black/[0.10] bg-white hover:ring-black/20 font-['Geist:Medium',sans-serif] text-[13px] text-[#374151] tracking-[-0.3px] transition-all active:scale-[0.98]">
              View property
            </button>
          </div>
        </Modal>
      )}

      {/* Chat modal */}
      {showChat && selected && (
        <Modal onClose={() => setShowChat(false)}>
          <div className="flex items-center justify-between px-5 py-4 border-b border-black/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#0a7b67]/10 flex items-center justify-center">
                <span className="font-['Geist:Bold',sans-serif] text-[12px] text-[#0a7b67]">{selected.manager.name.charAt(0)}</span>
              </div>
              <div>
                <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">{selected.manager.name}</p>
                <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#6d7179] tracking-[-0.3px]">{selected.propertyTitle}</p>
              </div>
            </div>
            <CloseBtn onClick={() => setShowChat(false)} />
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-4 min-h-[320px]">
            <div className="flex justify-center">
              <span className="px-3 py-1 rounded-full bg-black/[0.05] font-['Geist:Regular',sans-serif] text-[11px] text-[#6d7179] tracking-[-0.3px]">Today</span>
            </div>
            <div className="flex gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0a7b67]/10 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="font-['Geist:Bold',sans-serif] text-[11px] text-[#0a7b67]">{selected.manager.name.charAt(0)}</span>
              </div>
              <div className="bg-white ring-1 ring-black/[0.07] rounded-[16px] rounded-tl-[4px] px-4 py-3 max-w-[360px]">
                <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] leading-[1.55]">
                  Hello! Welcome to your new home. Please let me know if you have any questions.
                </p>
                <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#9ca3af] tracking-[-0.3px] mt-1">10:30 AM</p>
              </div>
            </div>
          </div>
          <div className="border-t border-black/[0.06] p-4">
            <div className="flex items-end gap-2">
              <input
                type="text" value={chatMsg} onChange={e => setChatMsg(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 bg-[#F7F6F3] ring-1 ring-black/[0.07] rounded-full px-4 py-3 font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] placeholder:text-[#9ca3af] tracking-[-0.3px] outline-none focus:ring-[#0a7b67] focus:ring-2 transition-all"
                onKeyDown={e => { if (e.key === 'Enter') setChatMsg(''); }}
              />
              <button className="w-10 h-10 rounded-full bg-[#0a7b67] hover:bg-[#025042] flex items-center justify-center transition-all active:scale-95">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M12 7L2 2.5 4.5 7 2 11.5 12 7z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function BookingGroup({ label, bookings, onSelect }: { label: string; bookings: Booking[]; onSelect: (b: Booking) => void }) {
  const navigate = useNavigate();
  return (
    <div>
      <h2 className="font-['Geist:Bold',sans-serif] text-[16px] text-[#0D1117] tracking-[-0.6px] mb-4">{label}</h2>
      <div className="flex flex-col gap-4">
        {bookings.map(b => {
          const progress = Math.round((b.paidAmount / b.totalAmount) * 100);
          return (
            <div key={b.id} className="p-1.5 rounded-[22px] ring-1 ring-black/[0.07] cursor-pointer hover:ring-black/15 transition-all duration-200" style={{ background: 'rgba(0,0,0,0.02)' }} onClick={() => onSelect(b)}>
              <div className="bg-white rounded-[calc(22px-6px)] overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <img src={b.propertyImage} alt={b.propertyTitle} className="w-full md:w-[200px] h-[160px] md:h-auto object-cover flex-shrink-0"/>
                  <div className="flex-1 p-5 md:p-6 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-['Geist:Bold',sans-serif] text-[17px] text-[#0D1117] tracking-[-0.7px] mb-1">{b.propertyTitle}</h3>
                        <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6d7179] tracking-[-0.3px]">{b.location}</p>
                      </div>
                      <span className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-['Geist:Medium',sans-serif] tracking-[-0.2px] ${b.status === 'active' ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FEF3C7] text-[#B45309]'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${b.status === 'active' ? 'bg-[#22C55E]' : 'bg-[#F59E0B]'}`}/>
                        {b.status === 'active' ? 'Active' : 'Upcoming'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[13px]">
                      <div><p className="text-[10px] text-[#9ca3af] tracking-[0.1em] uppercase font-['Geist:Medium',sans-serif] mb-0.5">Move-in</p><p className="font-['Geist:Bold',sans-serif] text-[#0D1117] tracking-[-0.4px]">{fmtDate(b.moveInDate)}</p></div>
                      <div><p className="text-[10px] text-[#9ca3af] tracking-[0.1em] uppercase font-['Geist:Medium',sans-serif] mb-0.5">Lease ends</p><p className="font-['Geist:Bold',sans-serif] text-[#0D1117] tracking-[-0.4px]">{fmtDate(b.leaseEndDate)}</p></div>
                    </div>
                    {/* Payment bar */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6d7179] tracking-[-0.3px]">Payment: {progress}% of {fmt(b.totalAmount)}</span>
                        <span className="font-['Geist:Bold',sans-serif] text-[12px] text-[#0a7b67] tracking-[-0.3px]">{fmt(b.paidAmount)} paid</span>
                      </div>
                      <div className="w-full bg-[#E8F3F0] rounded-full h-1.5">
                        <div className="bg-[#0a7b67] h-1.5 rounded-full transition-all" style={{ width: `${progress}%` }}/>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 pt-1">
                      <button onClick={e => { e.stopPropagation(); onSelect(b); }} className="group flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a7b67]/10 hover:bg-[#0a7b67]/15 transition-colors relative">
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1 11.5L4 8M1 11.5h3M1 11.5V8.5M11.5 1.5c-3.5 0-7 2.5-7 5.5 0 1.5.7 2.7 1.5 3.5" stroke="#0a7b67" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        <span className="font-['Geist:Medium',sans-serif] text-[12px] text-[#0a7b67] tracking-[-0.3px]">Message manager</span>
                        {b.unreadMessages > 0 && <span className="absolute -top-1 -right-1 bg-[#DC2626] text-white text-[9px] font-['Geist:Bold',sans-serif] w-4 h-4 rounded-full flex items-center justify-center">{b.unreadMessages}</span>}
                      </button>
                      {b.hasKey && (
                        <span className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[12px] text-[#0a7b67] tracking-[-0.3px]">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 6l4 4 6-7" stroke="#0a7b67" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          Key received
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EmptyBookings({ onBrowse }: { onBrowse: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="p-1.5 rounded-[24px] ring-1 ring-black/[0.07] mb-6" style={{ background: 'rgba(0,0,0,0.02)' }}>
        <div className="bg-white rounded-[calc(24px-6px)] p-10 flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#0a7b67]/10 ring-1 ring-[#0a7b67]/20 flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="3" y="5" width="16" height="14" rx="2" stroke="#0a7b67" strokeWidth="1.4"/><path d="M7 3v4M15 3v4M3 10h16" stroke="#0a7b67" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </div>
          <div><h2 className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px] mb-1">No bookings yet</h2><p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.3px] max-w-[240px] leading-[1.6]">Browse properties and make your first booking to see it here.</p></div>
          <button onClick={onBrowse} className="group flex items-center gap-2 pl-5 pr-2 py-2.5 rounded-full bg-[#0a7b67] hover:bg-[#025042] transition-all active:scale-95">
            <span className="font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px]">Browse properties</span>
            <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/25 group-hover:translate-x-0.5 transition-all">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 8L8 2M8 2H3.5M8 2V6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}/>
      <div className="relative bg-[#F7F6F3] w-full md:max-w-[560px] md:rounded-[24px] rounded-t-[24px] shadow-2xl flex flex-col max-h-[92vh] md:max-h-[88vh] overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function CloseBtn({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-8 h-8 rounded-full bg-black/[0.06] hover:bg-black/10 flex items-center justify-center transition-colors active:scale-95">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1l10 10M11 1L1 11" stroke="#0D1117" strokeWidth="1.5" strokeLinecap="round"/></svg>
    </button>
  );
}
