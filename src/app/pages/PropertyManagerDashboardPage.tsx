import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useUser } from '../context/UserContext';

import imgContainer from "figma:asset/e93d12ea148e6f48ba8f907abe438324818d15c3.png";
import imgContainer1 from "figma:asset/6aaa9f6cf78029c90e0b40150301dd58e6b1debd.png";
import imgContainer2 from "figma:asset/c121ab621508690e0678114c06f1db7b45f4157d.png";

// ── SVG atoms ─────────────────────────────────────────────────────────────────
const IHome    = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1.5 8L8 2L14.5 8V14.5H10V10H6V14.5H1.5V8z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round"/></svg>;
const IMsg     = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2.5h12a1 1 0 011 1v8a1 1 0 01-1 1H5L2 15V3.5a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round"/></svg>;
const ICal     = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="3" width="13" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.25"/><path d="M1.5 7h13M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/></svg>;
const IWallet  = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="4" width="13" height="9.5" rx="1.5" stroke="currentColor" strokeWidth="1.25"/><path d="M1.5 7.5h13" stroke="currentColor" strokeWidth="1.25"/><circle cx="11.5" cy="10.5" r="1" fill="currentColor"/></svg>;
const ISettings= () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.25"/><path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/></svg>;
const ILogout  = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6.5 14H3A1.5 1.5 0 011.5 12.5v-9A1.5 1.5 0 013 2h3.5M10.5 11.5l4-3.5-4-3.5M14.5 8H6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IPlus    = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 2v9M2 6.5h9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>;
const IShield  = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1.5L1.5 3.5V7c0 2.5 2 4 5 5 3-1 5-2.5 5-5V3.5L6.5 1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M4.5 7l1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IClock   = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.2"/><path d="M6.5 4v3l2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ICheck   = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.2"/><path d="M4 6.5l2 2 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IEye     = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1.5 6.5S4 3 6.5 3S11.5 6.5 11.5 6.5 9 10 6.5 10 1.5 6.5 1.5 6.5z" stroke="currentColor" strokeWidth="1.2"/><circle cx="6.5" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.2"/></svg>;
const IEyeOff  = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1.5 6.5S4 3 6.5 3S11.5 6.5 11.5 6.5 9 10 6.5 10 1.5 6.5 1.5 6.5z" stroke="currentColor" strokeWidth="1.2"/><circle cx="6.5" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M2 11L11 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IEdit    = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M9 2.5l1.5 1.5L4.5 10H3V8.5L9 2.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>;
const IMore    = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="6.5" cy="2.5" r="1" fill="currentColor"/><circle cx="6.5" cy="6.5" r="1" fill="currentColor"/><circle cx="6.5" cy="10.5" r="1" fill="currentColor"/></svg>;
const ISend    = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1.5 7L12.5 1.5L7.5 12.5L6.5 7.5L1.5 7z" stroke="white" strokeWidth="1.3" strokeLinejoin="round"/></svg>;
const ISearch  = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="5.5" cy="5.5" r="3.5" stroke="currentColor" strokeWidth="1.2"/><path d="M8.5 8.5L11.5 11.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IArrow   = () => <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IDown    = () => <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 2v9M6.5 11l-3-3M6.5 11l3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ITrend   = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1.5 10L5 6.5L7.5 9L12.5 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IUser    = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2"/><path d="M2 13.5C2 10.5 4.5 8.5 7.5 8.5S13 10.5 13 13.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IMail    = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><rect x="1.5" y="3" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M1.5 5L7.5 9L13.5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IPhone   = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><rect x="4" y="1.5" width="7" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.2"/><circle cx="7.5" cy="11.5" r="0.75" fill="currentColor"/></svg>;
const ILock    = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><rect x="3" y="7" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M5 7V5.5a2.5 2.5 0 015 0V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><circle cx="7.5" cy="10" r="1" fill="currentColor"/></svg>;
const IBell    = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 2a4 4 0 00-4 4v3.5L2 11h11l-1.5-1.5V6a4 4 0 00-4-4z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M6 11.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const ICheckSm = () => <svg width="11" height="9" viewBox="0 0 11 9" fill="none"><path d="M1 4.5L4 7.5L10 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IChev      = () => <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4.5 9.5L8 6L4.5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IChevLeft  = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M8.5 11L5 7L8.5 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IChevRight = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5.5 11L9 7L5.5 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ITrash   = () => <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 3.5h8M4.5 3.5V2.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v1M3 3.5l.5 6.5h5l.5-6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IDollar  = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 2v11M5 4.5c0-1 1-1.5 2.5-1.5S10 3.5 10 4.5s-1.5 1.5-5 2 0 2.5 5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
const IPin     = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 1.5C5.3 1.5 3.5 3.3 3.5 5.5c0 3 4 8 4 8s4-5 4-8c0-2.2-1.8-4-4-4z" stroke="currentColor" strokeWidth="1.2"/><circle cx="7.5" cy="5.5" r="1.25" stroke="currentColor" strokeWidth="1.1"/></svg>;
const IOverview= () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.25"/><rect x="9" y="1.5" width="5.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.25"/><rect x="1.5" y="9" width="5.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.25"/><rect x="9" y="9" width="5.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.25"/></svg>;

// ── Types ─────────────────────────────────────────────────────────────────────
type TabType = 'overview' | 'properties' | 'messages' | 'bookings' | 'wallet' | 'settings';

// ── Mock data ─────────────────────────────────────────────────────────────────
const properties = [
  { id: '1', title: '3 Bedroom Apartment', location: 'Lekki Phase 1, Lagos', image: imgContainer, bedrooms: 3, bathrooms: 2, rent: 1800000, status: 'active' as const, isVerified: true, bookings: 3 },
  { id: '2', title: '4 Bedroom Duplex', location: 'Bodija, Ibadan', image: imgContainer1, bedrooms: 4, bathrooms: 3, rent: 2500000, status: 'active' as const, isVerified: true, bookings: 2 },
  { id: '3', title: '2 Bedroom Flat', location: 'Challenge, Ibadan', image: imgContainer2, bedrooms: 2, bathrooms: 1, rent: 950000, status: 'pending-verification' as const, isVerified: false, bookings: 0 },
];

const bookings = [
  { id: '1', propertyTitle: '3 Bedroom Apartment', tenant: { name: 'Adebayo Johnson' }, moveInDate: '2026-05-15', status: 'confirmed' as const, amount: 1800000 },
  { id: '2', propertyTitle: '4 Bedroom Duplex', tenant: { name: 'Chioma Nwosu' }, moveInDate: '2026-06-01', status: 'pending' as const, amount: 2500000 },
  { id: '3', propertyTitle: '3 Bedroom Apartment', tenant: { name: 'Tunde Bakare' }, moveInDate: '2026-07-10', status: 'pending' as const, amount: 1800000 },
];

const msgList = [
  { id: '1', propertyTitle: '3 Bedroom Apartment', tenant: { name: 'Adebayo Johnson' }, lastMessage: 'When can I schedule a viewing?', timestamp: '2h ago', unread: 2 },
  { id: '2', propertyTitle: '4 Bedroom Duplex', tenant: { name: 'Chioma Nwosu' }, lastMessage: 'Is the property still available?', timestamp: '1d ago', unread: 0 },
];

const transactions = [
  { id: '1', type: 'escrow' as const, title: '3 Bedroom Apartment — Adebayo Johnson', amount: 1800000, date: '2026-04-20', status: 'In Escrow' },
  { id: '2', type: 'pending' as const, title: '4 Bedroom Duplex — Chioma Nwosu', amount: 2500000, date: '2026-04-18', status: 'Pending Release' },
  { id: '3', type: 'completed' as const, title: '3 Bedroom Apartment — Previous Tenant', amount: 1746000, date: '2026-03-15', status: 'Completed' },
];

const wallet = { available: 1746000, escrow: 1800000, pending: 2500000, total: 8450000 };

// ── Shared sub-components ─────────────────────────────────────────────────────
function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div
      className="rounded-full flex items-center justify-center flex-shrink-0 font-['Geist:Bold',sans-serif] text-white select-none"
      style={{ width: size, height: size, fontSize: size * 0.35, background: 'linear-gradient(135deg, #0a7b67 0%, #025042 100%)' }}
    >
      {initials}
    </div>
  );
}

function StatusBadge({ status }: { status: 'confirmed' | 'pending' }) {
  return status === 'confirmed' ? (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-['Geist:Medium',sans-serif] text-[11px] tracking-[-0.2px]" style={{ background: 'rgba(10,123,103,0.08)', color: '#0a7b67' }}>
      <ICheck /> Confirmed
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-['Geist:Medium',sans-serif] text-[11px] tracking-[-0.2px]" style={{ background: 'rgba(245,158,11,0.08)', color: '#d97706' }}>
      <IClock /> Pending
    </span>
  );
}

// Double-bezel card shell
function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`p-[1.5px] rounded-[20px] ${className}`} style={{ background: 'rgba(10,123,103,0.07)', boxShadow: '0 0 0 1px rgba(10,123,103,0.1)' }}>
      <div className="bg-white rounded-[18.5px] overflow-hidden h-full">
        {children}
      </div>
    </div>
  );
}

// Section heading
function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div>
      <h2 className="font-['Geist:Bold',sans-serif] text-[24px] text-[#0D1117] tracking-[-1.1px]">{title}</h2>
      {sub && <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-0.5">{sub}</p>}
    </div>
  );
}

// Premium toggle
function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="flex-shrink-0 w-11 h-6 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] relative"
      style={{ background: on ? '#0a7b67' : 'rgba(0,0,0,0.12)' }}
    >
      <div className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
        style={{ transform: on ? 'translateX(21px)' : 'translateX(2px)' }} />
    </button>
  );
}

// Settings input
function SInput({ label, type, value, onChange, placeholder, icon, disabled, trailing, hint }: {
  label: string; type: string; value: string; onChange?: (v: string) => void;
  placeholder?: string; icon: React.ReactNode; disabled?: boolean;
  trailing?: React.ReactNode; hint?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">{label}</label>
      <div className="p-[1.5px] rounded-[14px]" style={{ background: disabled ? 'rgba(0,0,0,0.03)' : 'rgba(10,123,103,0.08)', boxShadow: disabled ? 'none' : '0 0 0 1px rgba(10,123,103,0.12)' }}>
        <div className={`relative rounded-[12.5px] overflow-hidden ${disabled ? 'bg-[#f6f5f2]' : 'bg-white'}`}>
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9aab9f] pointer-events-none">{icon}</span>
          <input type={type} value={value} onChange={(e) => onChange?.(e.target.value)} placeholder={placeholder} disabled={disabled}
            className="w-full pl-10 pr-10 py-3.5 bg-transparent font-['Geist:Regular',sans-serif] text-[14px] tracking-[-0.3px] outline-none placeholder:text-[#b5c0bb] disabled:cursor-not-allowed"
            style={{ color: disabled ? '#9aab9f' : '#0D1117', caretColor: '#0a7b67' }}
          />
          {trailing && <span className="absolute right-3 top-1/2 -translate-y-1/2">{trailing}</span>}
        </div>
      </div>
      {hint && <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#9aab9f] tracking-[-0.2px] ml-1">{hint}</p>}
    </div>
  );
}

// Save CTA button
function SaveBtn({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className="group self-end flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] pl-5 pr-2 py-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] disabled:opacity-40"
      style={{ background: '#0a7b67' }}
    >
      <span>{label}</span>
      <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.18)' }}>
        <ICheckSm />
      </span>
    </button>
  );
}

// ── OVERVIEW TAB ──────────────────────────────────────────────────────────────
function OverviewTab({ setTab }: { setTab: (t: TabType) => void }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  const stats = [
    { label: 'Active properties', value: '3', sub: '1 pending review', icon: <IHome />, accent: false },
    { label: 'Total earnings', value: '₦8.45M', sub: 'All-time', icon: <ITrend />, accent: true },
    { label: 'Pending bookings', value: '2', sub: 'Awaiting approval', icon: <ICal />, accent: false },
    { label: 'Unread messages', value: '2', sub: 'From tenants', icon: <IMsg />, accent: false },
  ];

  return (
    <div className="flex flex-col gap-7">
      {/* Greeting */}
      <div className="flex items-end justify-between">
        <div>
          <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#9aab9f] tracking-[-0.2px]">{today}</p>
          <h2 className="font-['Geist:Bold',sans-serif] text-[28px] text-[#0D1117] tracking-[-1.3px] mt-0.5">
            {greeting}, <em className="font-['Instrument_Serif',serif] font-normal italic text-[#0a7b67]">Funmilayo.</em>
          </h2>
        </div>
        <button
          onClick={() => setTab('properties')}
          className="group hidden md:flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] pl-4 pr-2 py-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
          style={{ background: '#0a7b67' }}
        >
          <span>Add property</span>
          <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.18)' }}>
            <IPlus />
          </span>
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon, accent }) => (
          <div
            key={label}
            className="p-[1.5px] rounded-[20px]"
            style={{
              background: accent ? 'linear-gradient(135deg, #0a7b67, #025042)' : 'rgba(10,123,103,0.07)',
              boxShadow: accent ? 'none' : '0 0 0 1px rgba(10,123,103,0.1)',
            }}
          >
            <div
              className="rounded-[18.5px] px-5 py-5 flex flex-col gap-4 h-full"
              style={{ background: accent ? 'linear-gradient(135deg, #0a7b67 0%, #025042 100%)' : 'white' }}
            >
              <span style={{ color: accent ? 'rgba(255,255,255,0.7)' : '#9aab9f' }}>{icon}</span>
              <div>
                <p className="font-['Geist:Regular',sans-serif] text-[12px] tracking-[-0.2px] mb-1" style={{ color: accent ? 'rgba(255,255,255,0.6)' : '#6b7f78' }}>{label}</p>
                <p className="font-['Geist:Bold',sans-serif] text-[26px] tracking-[-1.3px]" style={{ color: accent ? 'white' : '#0D1117' }}>{value}</p>
                <p className="font-['Geist:Regular',sans-serif] text-[11px] tracking-[-0.2px] mt-0.5" style={{ color: accent ? 'rgba(255,255,255,0.5)' : '#9aab9f' }}>{sub}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom: recent bookings + quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5">
        {/* Recent bookings */}
        <Card>
          <div className="px-6 py-5 border-b flex items-center justify-between" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
            <h3 className="font-['Geist:Bold',sans-serif] text-[16px] text-[#0D1117] tracking-[-0.6px]">Recent Bookings</h3>
            <button onClick={() => setTab('bookings')} className="font-['Geist:Medium',sans-serif] text-[12px] text-[#0a7b67] hover:text-[#025042] tracking-[-0.3px] transition-colors">
              View all
            </button>
          </div>
          <div className="divide-y" style={{ borderColor: 'rgba(10,123,103,0.06)' }}>
            {bookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-3">
                  <Avatar name={b.tenant.name} size={38} />
                  <div>
                    <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px]">{b.tenant.name}</p>
                    <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#9aab9f] tracking-[-0.2px] mt-0.5 truncate max-w-[200px]">{b.propertyTitle}</p>
                  </div>
                </div>
                <StatusBadge status={b.status} />
              </div>
            ))}
          </div>
        </Card>

        {/* Quick actions */}
        <Card>
          <div className="px-6 py-5 border-b" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
            <h3 className="font-['Geist:Bold',sans-serif] text-[16px] text-[#0D1117] tracking-[-0.6px]">Quick Actions</h3>
          </div>
          <div className="p-4 flex flex-col gap-2">
            {[
              { label: 'Add a new property', icon: <IPlus />, tab: 'properties' as TabType },
              { label: 'View messages', icon: <IMsg />, tab: 'messages' as TabType },
              { label: 'Check wallet', icon: <IWallet />, tab: 'wallet' as TabType },
              { label: 'Account settings', icon: <ISettings />, tab: 'settings' as TabType },
            ].map(({ label, icon, tab }) => (
              <button
                key={label}
                onClick={() => setTab(tab)}
                className="flex items-center gap-3 px-4 py-3 rounded-[12px] text-left group transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[rgba(10,123,103,0.05)]"
              >
                <span className="w-8 h-8 rounded-[9px] flex items-center justify-center text-[#0a7b67] flex-shrink-0 transition-colors" style={{ background: 'rgba(10,123,103,0.07)' }}>
                  {icon}
                </span>
                <span className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.3px]">{label}</span>
                <span className="ml-auto text-[#c5d1cc] group-hover:text-[#0a7b67] transition-colors"><IChev /></span>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── PROPERTIES TAB ────────────────────────────────────────────────────────────
function PropertiesTab({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="flex flex-col gap-7">
      <div className="flex items-end justify-between">
        <SectionHead title="My Properties" sub="Manage and track all your listings" />
        <button
          onClick={() => navigate('/manager/add-property')}
          className="group flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] pl-4 pr-2 py-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
          style={{ background: '#0a7b67' }}
        >
          <span>Add property</span>
          <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.18)' }}><IPlus /></span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {properties.map((p) => (
          <Card key={p.id}>
            <div className="relative">
              <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />
              <div className="absolute top-3 right-3">
                {p.isVerified ? (
                  <span className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] text-white px-2.5 py-1 rounded-full" style={{ background: '#0a7b67' }}>
                    <IShield /> Verified
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] px-2.5 py-1 rounded-full" style={{ background: 'rgba(245,158,11,0.92)', color: 'white' }}>
                    <IClock /> Pending
                  </span>
                )}
              </div>
              {p.bookings > 0 && (
                <div className="absolute top-3 left-3">
                  <span className="font-['Geist:Bold',sans-serif] text-[11px] text-white px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}>
                    {p.bookings} booking{p.bookings !== 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-['Geist:Bold',sans-serif] text-[15px] text-[#0D1117] tracking-[-0.6px] mb-0.5">{p.title}</h3>
              <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.2px] mb-3">{p.location}</p>
              <div className="flex items-center gap-2 mb-4">
                {[`${p.bedrooms} bed`, `${p.bathrooms} bath`].map((v) => (
                  <span key={v} className="font-['Geist:Medium',sans-serif] text-[11px] text-[#6b7f78] tracking-[-0.2px] px-2.5 py-1 rounded-full" style={{ background: 'rgba(10,123,103,0.05)' }}>{v}</span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
                <p className="font-['Geist:Bold',sans-serif] text-[17px] text-[#0D1117] tracking-[-0.8px]">
                  ₦{(p.rent / 1000).toFixed(0)}k<span className="font-['Geist:Regular',sans-serif] text-[12px] text-[#9aab9f]">/yr</span>
                </p>
                <div className="flex items-center gap-1">
                  {[IEye, IEdit, IMore].map((Icon, i) => (
                    <button key={i} className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[#9aab9f] hover:text-[#0a7b67] transition-colors" style={{ background: 'rgba(10,123,103,0.05)' }}>
                      <Icon />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── MESSAGES TAB ──────────────────────────────────────────────────────────────
function MessagesTab() {
  const [selMsg, setSelMsg] = useState<typeof msgList[0] | null>(null);
  const [msgText, setMsgText] = useState('');
  const [search, setSearch] = useState('');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-5" style={{ height: 'calc(100vh - 140px)' }}>
      {/* List */}
      <Card className="flex flex-col">
        <div className="flex flex-col h-full">
          <div className="px-5 py-5 border-b" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
            <h2 className="font-['Geist:Bold',sans-serif] text-[17px] text-[#0D1117] tracking-[-0.7px] mb-4">Messages</h2>
            <div className="p-[1.5px] rounded-[12px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
              <div className="flex items-center bg-white rounded-[10.5px] pl-3 overflow-hidden">
                <span className="text-[#9aab9f] flex-shrink-0"><ISearch /></span>
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search conversations…"
                  className="flex-1 px-2 py-2.5 bg-transparent font-['Geist:Regular',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.3px] outline-none placeholder:text-[#b5c0bb]" />
              </div>
            </div>
          </div>
          <div className="overflow-y-auto flex-1">
            {msgList.map((m) => (
              <button key={m.id} onClick={() => setSelMsg(m)} className="w-full px-5 py-4 text-left border-b transition-colors duration-150" style={{ borderColor: 'rgba(10,123,103,0.07)', background: selMsg?.id === m.id ? 'rgba(10,123,103,0.04)' : 'transparent' }}>
                <div className="flex items-start gap-3">
                  <Avatar name={m.tenant.name} size={40} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <p className="font-['Geist:Bold',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px] truncate">{m.tenant.name}</p>
                      <span className="font-['Geist:Regular',sans-serif] text-[11px] text-[#9aab9f] ml-2 flex-shrink-0">{m.timestamp}</span>
                    </div>
                    <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#9aab9f] tracking-[-0.2px] mb-1 truncate">{m.propertyTitle}</p>
                    <div className="flex items-center justify-between">
                      <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] truncate flex-1">{m.lastMessage}</p>
                      {m.unread > 0 && (
                        <span className="w-5 h-5 rounded-full flex items-center justify-center font-['Geist:Bold',sans-serif] text-[10px] text-white ml-2 flex-shrink-0" style={{ background: '#0a7b67' }}>{m.unread}</span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Chat */}
      <Card className="flex flex-col">
        <div className="flex flex-col h-full">
          {selMsg ? (
            <>
              <div className="flex items-center gap-3 px-5 py-4 border-b" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
                <Avatar name={selMsg.tenant.name} size={40} />
                <div>
                  <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">{selMsg.tenant.name}</p>
                  <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px]">{selMsg.propertyTitle}</p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-5" style={{ background: 'rgba(10,123,103,0.02)' }}>
                <div className="flex items-end gap-2.5">
                  <Avatar name={selMsg.tenant.name} size={32} />
                  <div className="px-4 py-3 rounded-[14px] rounded-tl-[4px] max-w-[70%]" style={{ background: 'white', boxShadow: '0 1px 4px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.04)' }}>
                    <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.3px] leading-[1.6]">{selMsg.lastMessage}</p>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
                <div className="p-[1.5px] rounded-full" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
                  <div className="flex items-center bg-white rounded-full overflow-hidden pl-4 pr-1.5 py-1.5">
                    <input type="text" value={msgText} onChange={(e) => setMsgText(e.target.value)} placeholder="Type a message…"
                      className="flex-1 bg-transparent font-['Geist:Regular',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.3px] outline-none placeholder:text-[#9aab9f]" />
                    <button className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all active:scale-95" style={{ background: '#0a7b67' }}>
                      <ISend />
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 p-8">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-[#9aab9f]" style={{ background: 'rgba(10,123,103,0.05)' }}>
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M4 5h18a2 2 0 012 2v11a2 2 0 01-2 2H7l-4 3V7a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
              </div>
              <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#9aab9f] tracking-[-0.3px]">Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

// ── BOOKINGS TAB ──────────────────────────────────────────────────────────────
function BookingsTab() {
  return (
    <div className="flex flex-col gap-7">
      <SectionHead title="Bookings" sub="Track all tenant bookings and their status" />
      <div className="flex flex-col gap-3">
        {bookings.map((b) => (
          <Card key={b.id}>
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar name={b.tenant.name} size={44} />
                  <div>
                    <p className="font-['Geist:Bold',sans-serif] text-[15px] text-[#0D1117] tracking-[-0.5px]">{b.tenant.name}</p>
                    <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] mt-0.5">{b.propertyTitle}</p>
                  </div>
                </div>
                <StatusBadge status={b.status} />
              </div>
              <div className="grid grid-cols-3 gap-3 pt-4 border-t" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
                <div>
                  <p className="font-['Geist:Regular',sans-serif] text-[10px] text-[#9aab9f] tracking-[0.08em] uppercase mb-1">Move-in</p>
                  <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px]">
                    {new Date(b.moveInDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <div>
                  <p className="font-['Geist:Regular',sans-serif] text-[10px] text-[#9aab9f] tracking-[0.08em] uppercase mb-1">Amount</p>
                  <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px]">₦{b.amount.toLocaleString()}</p>
                </div>
                <div className="flex items-end justify-end">
                  <button className="flex items-center gap-1 font-['Geist:Medium',sans-serif] text-[12px] text-[#0a7b67] hover:text-[#025042] tracking-[-0.3px] transition-colors">
                    View details <IChev />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── WALLET TAB ────────────────────────────────────────────────────────────────
function WalletTab() {
  const balanceCards = [
    { label: 'Available Balance', value: `₦${(wallet.available / 1000000).toFixed(1)}M`, icon: <IDown />, accent: true },
    { label: 'In Escrow', value: `₦${(wallet.escrow / 1000000).toFixed(1)}M`, icon: <IShield />, accent: false },
    { label: 'Pending Release', value: `₦${(wallet.pending / 1000000).toFixed(1)}M`, icon: <IClock />, accent: false },
    { label: 'Total Earnings', value: `₦${(wallet.total / 1000000).toFixed(1)}M`, icon: <ITrend />, accent: false },
  ];

  return (
    <div className="flex flex-col gap-7">
      <SectionHead title="Wallet" sub="Track your earnings and manage payouts" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {balanceCards.map(({ label, value, icon, accent }) => (
          <div key={label} className="p-[1.5px] rounded-[20px]" style={{ background: accent ? 'linear-gradient(135deg, #0a7b67, #025042)' : 'rgba(10,123,103,0.07)', boxShadow: accent ? 'none' : '0 0 0 1px rgba(10,123,103,0.1)' }}>
            <div className="rounded-[18.5px] px-5 py-5 flex flex-col gap-4 h-full" style={{ background: accent ? 'linear-gradient(135deg, #0a7b67 0%, #025042 100%)' : 'white' }}>
              <span style={{ color: accent ? 'rgba(255,255,255,0.7)' : '#9aab9f' }}>{icon}</span>
              <div>
                <p className="font-['Geist:Regular',sans-serif] text-[12px] tracking-[-0.2px] mb-1" style={{ color: accent ? 'rgba(255,255,255,0.6)' : '#6b7f78' }}>{label}</p>
                <p className="font-['Geist:Bold',sans-serif] text-[22px] tracking-[-1.2px]" style={{ color: accent ? 'white' : '#0D1117' }}>{value}</p>
              </div>
              {accent && (
                <button className="self-start flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[12px] text-white/80 hover:text-white tracking-[-0.2px] transition-colors">
                  <IDown /> Withdraw
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <Card>
        <div className="px-6 py-5 border-b" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
          <h3 className="font-['Geist:Bold',sans-serif] text-[16px] text-[#0D1117] tracking-[-0.6px]">Recent Transactions</h3>
        </div>
        <div>
          {transactions.map((t) => {
            const colors = { escrow: '#3b82f6', pending: '#f59e0b', completed: '#0a7b67' };
            const bg = { escrow: 'rgba(59,130,246,0.07)', pending: 'rgba(245,158,11,0.07)', completed: 'rgba(10,123,103,0.07)' };
            return (
              <div key={t.id} className="flex items-center justify-between px-6 py-4 border-b hover:bg-[rgba(10,123,103,0.02)] transition-colors" style={{ borderColor: 'rgba(10,123,103,0.06)' }}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: bg[t.type], color: colors[t.type] }}>
                    {t.type === 'completed' ? <ICheck /> : t.type === 'escrow' ? <IShield /> : <IClock />}
                  </div>
                  <div>
                    <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px]">{t.title}</p>
                    <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#9aab9f] tracking-[-0.2px] mt-0.5">
                      {new Date(t.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} · {t.status}
                    </p>
                  </div>
                </div>
                <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">₦{t.amount.toLocaleString()}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

// ── SETTINGS TAB (embedded, no public header) ─────────────────────────────────
type SettingsSection = 'personal' | 'password' | 'notifications' | 'security';

function SettingsTab() {
  const { userProfile, logout, completeProfile } = useUser();
  const navigate = useNavigate();

  const [settingsSection, setSettingsSection] = useState<SettingsSection>('personal');
  const [fullName, setFullName] = useState(userProfile?.fullName || '');
  const [email] = useState(userProfile?.email || '');
  const [phone, setPhone] = useState(userProfile?.phone || '');
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [marketingEmails, setMarketingEmails] = useState(true);
  const [saved, setSaved] = useState(false);

  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 3000); };

  const handleSave = () => {
    completeProfile({ fullName, phone, budget: userProfile?.budget || '', preferredLocations: userProfile?.preferredLocations || [], propertyTypes: userProfile?.propertyTypes || [] });
    flash();
  };
  const handlePassword = () => {
    if (newPwd !== confirmPwd) { alert('Passwords do not match'); return; }
    setCurrentPwd(''); setNewPwd(''); setConfirmPwd(''); flash();
  };
  const handleDelete = () => {
    if (window.confirm('Permanently delete your account?')) { logout(); navigate('/'); }
  };

  const settingsNav: { id: SettingsSection; label: string; icon: React.ReactNode }[] = [
    { id: 'personal', label: 'Personal Info', icon: <IUser /> },
    { id: 'password', label: 'Password', icon: <ILock /> },
    { id: 'notifications', label: 'Notifications', icon: <IBell /> },
    { id: 'security', label: 'Security', icon: <IShield /> },
  ];

  return (
    <div className="flex flex-col gap-7">
      <SectionHead title="Account Settings" sub="Manage your profile, security and preferences" />

      {saved && (
        <div className="flex items-center gap-2.5 px-5 py-3.5 rounded-[14px]" style={{ background: 'rgba(77,240,199,0.1)', border: '1px solid rgba(77,240,199,0.25)' }}>
          <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[#025042]" style={{ background: 'rgba(77,240,199,0.2)' }}>
            <ICheckSm />
          </span>
          <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#025042] tracking-[-0.3px]">Changes saved successfully</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-5">
        {/* Settings sub-nav */}
        <div className="p-[1.5px] rounded-[20px] self-start" style={{ background: 'rgba(10,123,103,0.06)', boxShadow: '0 0 0 1px rgba(10,123,103,0.08)' }}>
          <nav className="bg-white rounded-[18.5px] overflow-hidden p-1.5 flex flex-row lg:flex-col gap-0.5">
            {settingsNav.map(({ id, label, icon }) => {
              const isActive = settingsSection === id;
              return (
                <button key={id} onClick={() => setSettingsSection(id)}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-left transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  style={{ background: isActive ? 'rgba(10,123,103,0.07)' : 'transparent', color: isActive ? '#0a7b67' : '#6b7f78' }}
                >
                  <span className="flex-shrink-0">{icon}</span>
                  <span className="font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px] hidden lg:block">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Panel */}
        <div className="p-[1.5px] rounded-[20px]" style={{ background: 'rgba(10,123,103,0.06)', boxShadow: '0 0 0 1px rgba(10,123,103,0.08)' }}>
          <div className="bg-white rounded-[18.5px] p-6 md:p-8">

            {settingsSection === 'personal' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-['Geist:Bold',sans-serif] text-[19px] text-[#0D1117] tracking-[-0.8px]">Personal Information</h3>
                  <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-1">Update your contact details and display name</p>
                </div>
                <div className="flex flex-col gap-4">
                  <SInput label="Full name" type="text" value={fullName} onChange={setFullName} placeholder="Ada Okonkwo" icon={<IUser />} />
                  <SInput label="Email address" type="email" value={email} placeholder={email} icon={<IMail />} disabled hint="Email cannot be changed for security reasons" />
                  <SInput label="Phone number" type="tel" value={phone} onChange={setPhone} placeholder="+234 800 000 0000" icon={<IPhone />} />
                </div>
                <div className="flex justify-end pt-2"><SaveBtn label="Save changes" onClick={handleSave} /></div>
              </div>
            )}

            {settingsSection === 'password' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-['Geist:Bold',sans-serif] text-[19px] text-[#0D1117] tracking-[-0.8px]">Change Password</h3>
                  <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-1">Keep your account secure with a strong password</p>
                </div>
                <div className="flex flex-col gap-4">
                  <SInput label="Current password" type={showCurrent ? 'text' : 'password'} value={currentPwd} onChange={setCurrentPwd} placeholder="Enter current password" icon={<ILock />}
                    trailing={<button type="button" onClick={() => setShowCurrent(!showCurrent)} className="text-[#9aab9f] hover:text-[#0a7b67] transition-colors p-1">{showCurrent ? <IEye /> : <IEyeOff />}</button>}
                  />
                  <SInput label="New password" type={showNew ? 'text' : 'password'} value={newPwd} onChange={setNewPwd} placeholder="Min. 8 characters" icon={<ILock />} hint="Must be at least 8 characters"
                    trailing={<button type="button" onClick={() => setShowNew(!showNew)} className="text-[#9aab9f] hover:text-[#0a7b67] transition-colors p-1">{showNew ? <IEye /> : <IEyeOff />}</button>}
                  />
                  <SInput label="Confirm new password" type="password" value={confirmPwd} onChange={setConfirmPwd} placeholder="Re-enter new password" icon={<ILock />} />
                </div>
                <div className="flex justify-end pt-2"><SaveBtn label="Update password" onClick={handlePassword} disabled={!currentPwd || !newPwd || !confirmPwd} /></div>
              </div>
            )}

            {settingsSection === 'notifications' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-['Geist:Bold',sans-serif] text-[19px] text-[#0D1117] tracking-[-0.8px]">Notifications</h3>
                  <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-1">Choose how you receive updates from Homebase</p>
                </div>
                <div className="flex flex-col gap-3">
                  {[
                    { label: 'Email notifications', sub: 'Booking confirmations, messages and alerts', on: emailNotifs, toggle: () => setEmailNotifs(!emailNotifs) },
                    { label: 'SMS notifications', sub: 'Text messages for important updates', on: smsNotifs, toggle: () => setSmsNotifs(!smsNotifs) },
                    { label: 'Marketing emails', sub: 'Property recommendations and special offers', on: marketingEmails, toggle: () => setMarketingEmails(!marketingEmails) },
                  ].map(({ label, sub, on, toggle }) => (
                    <div key={label} className="flex items-center justify-between p-4 rounded-[14px]" style={{ background: 'rgba(10,123,103,0.03)', border: '1px solid rgba(10,123,103,0.07)' }}>
                      <div>
                        <p className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">{label}</p>
                        <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] mt-0.5">{sub}</p>
                      </div>
                      <Toggle on={on} onToggle={toggle} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {settingsSection === 'security' && (
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="font-['Geist:Bold',sans-serif] text-[19px] text-[#0D1117] tracking-[-0.8px]">Security & Privacy</h3>
                  <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-1">Control your account security and data</p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between p-4 rounded-[14px]" style={{ background: 'rgba(10,123,103,0.03)', border: '1px solid rgba(10,123,103,0.07)' }}>
                    <div>
                      <p className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">Two-factor authentication</p>
                      <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] mt-0.5">Add an extra layer of security to your account</p>
                    </div>
                    <button className="font-['Geist:Medium',sans-serif] text-[12px] text-[#0a7b67] px-4 py-1.5 rounded-full transition-colors hover:bg-[#0a7b67]/10" style={{ border: '1px solid rgba(10,123,103,0.2)' }}>Enable</button>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-[14px]" style={{ background: 'rgba(10,123,103,0.03)', border: '1px solid rgba(10,123,103,0.07)' }}>
                    <div>
                      <p className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">Login history</p>
                      <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] mt-0.5">View recent login activity</p>
                    </div>
                    <button className="flex items-center gap-1 font-['Geist:Medium',sans-serif] text-[12px] text-[#0a7b67] hover:text-[#025042] transition-colors">View <IChev /></button>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-[14px]" style={{ background: 'rgba(220,38,38,0.04)', border: '1px solid rgba(220,38,38,0.15)' }}>
                    <div>
                      <p className="font-['Geist:Medium',sans-serif] text-[14px] text-red-600 tracking-[-0.4px]">Delete account</p>
                      <p className="font-['Geist:Regular',sans-serif] text-[12px] text-red-400 tracking-[-0.3px] mt-0.5">Permanently delete all your data. This cannot be undone.</p>
                    </div>
                    <button onClick={handleDelete} className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[12px] text-white px-4 py-1.5 rounded-full transition-all active:scale-95" style={{ background: '#dc2626' }}>
                      <ITrash /> Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ROOT COMPONENT ────────────────────────────────────────────────────────────
const EXPANDED_W  = 228;
const COLLAPSED_W = 64;
const SIDE_GAP    = 16; // top-4 / left-4 / bottom-4 = 1rem = 16px

export function PropertyManagerDashboardPage() {
  const navigate    = useNavigate();
  const [tab, setTab]           = useState<TabType>('overview');
  const [expanded, setExpanded] = useState(true);

  const totalUnread = msgList.reduce((s, m) => s + m.unread, 0);
  const sidebarW    = expanded ? EXPANDED_W : COLLAPSED_W;
  const mainML      = SIDE_GAP + sidebarW + SIDE_GAP; // gap + sidebar + gap between sidebar and content

  const navItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'overview',   label: 'Overview',   icon: <IOverview /> },
    { id: 'properties', label: 'Properties', icon: <IHome /> },
    { id: 'messages',   label: 'Messages',   icon: <IMsg /> },
    { id: 'bookings',   label: 'Bookings',   icon: <ICal /> },
    { id: 'wallet',     label: 'Wallet',     icon: <IWallet /> },
  ];

  const bottomItems: { id: TabType | 'logout'; label: string; icon: React.ReactNode }[] = [
    { id: 'settings', label: 'Settings', icon: <ISettings /> },
    { id: 'logout',   label: 'Log out',  icon: <ILogout /> },
  ];

  const tr = 'transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]';

  return (
    <div className="min-h-screen bg-[#F7F6F3]">

      {/* ── Floating sidebar ──────────────────────────────────────────────── */}
      <aside
        className={`fixed top-4 left-4 bottom-4 z-50 flex flex-col rounded-[22px] overflow-hidden ${tr}`}
        style={{
          width: sidebarW,
          background: '#042E24',
          boxShadow: '0 8px 40px rgba(0,0,0,0.22), 0 0 0 1px rgba(255,255,255,0.05)',
        }}
      >
        {/* Film grain */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: '200px 200px',
          }}
        />

        {/* ── Logo / toggle row ──────────────────────────────────────────── */}
        <div
          className={`relative flex items-center border-b px-3 ${tr}`}
          style={{ borderColor: 'rgba(255,255,255,0.06)', height: 68, minHeight: 68 }}
        >
          {/* Homebase wordmark — fades out when collapsed */}
          <div
            onClick={() => navigate('/')}
            className={`flex-1 cursor-pointer overflow-hidden ${tr}`}
            style={{ opacity: expanded ? 1 : 0, maxWidth: expanded ? 160 : 0 }}
          >
            <span className="font-['Geist:Bold',sans-serif] text-[20px] text-white tracking-[-0.8px] whitespace-nowrap block leading-tight">
              homebase
            </span>
            <p className="font-['Geist:Regular',sans-serif] text-[10px] text-white/40 tracking-[-0.2px] whitespace-nowrap mt-0.5">
              Manager Portal
            </p>
          </div>

          {/* Toggle button */}
          <button
            onClick={() => setExpanded(!expanded)}
            className={`flex-shrink-0 w-8 h-8 rounded-[10px] flex items-center justify-center text-white/50 hover:text-white/90 transition-colors duration-200 ${tr}`}
            style={{
              background: 'rgba(255,255,255,0.07)',
              marginLeft: expanded ? 4 : 'auto',
              marginRight: expanded ? 0 : 'auto',
            }}
            title={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {expanded ? <IChevLeft /> : <IChevRight />}
          </button>
        </div>

        {/* ── Nav ───────────────────────────────────────────────────────── */}
        <nav className="relative flex-1 overflow-y-auto py-2.5 px-2">
          {navItems.map(({ id, label, icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`w-full flex items-center rounded-[12px] mb-0.5 ${tr}`}
                style={{
                  justifyContent: expanded ? 'flex-start' : 'center',
                  gap: expanded ? 10 : 0,
                  padding: expanded ? '10px 14px' : '10px 0',
                  background: active ? 'rgba(77,240,199,0.1)' : 'transparent',
                  color: active ? '#4DF0C7' : 'rgba(255,255,255,0.5)',
                  boxShadow: active ? 'inset 0 0 0 1px rgba(77,240,199,0.15)' : 'none',
                }}
              >
                {/* Icon — with unread dot overlay when collapsed */}
                <span className="relative flex-shrink-0">
                  {icon}
                  {id === 'messages' && totalUnread > 0 && !expanded && (
                    <span
                      className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border border-[#042E24]"
                      style={{ background: '#4DF0C7' }}
                    />
                  )}
                </span>

                {/* Label */}
                <span
                  className="font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px] whitespace-nowrap overflow-hidden"
                  style={{
                    maxWidth: expanded ? 140 : 0,
                    opacity: expanded ? 1 : 0,
                    transition: `max-width 300ms cubic-bezier(0.32,0.72,0,1), opacity ${expanded ? '220ms' : '100ms'}`,
                  }}
                >
                  {label}
                </span>

                {/* Unread badge (expanded only) */}
                {id === 'messages' && totalUnread > 0 && expanded && (
                  <span
                    className="ml-auto w-5 h-5 rounded-full flex items-center justify-center font-['Geist:Bold',sans-serif] text-[10px] text-white flex-shrink-0"
                    style={{ background: '#0a7b67' }}
                  >
                    {totalUnread}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* ── Bottom: settings + logout + user strip ─────────────────────── */}
        <div className="relative border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="px-2 pt-2">
            {bottomItems.map(({ id, label, icon }) => {
              const isSettings = id === 'settings';
              const active = isSettings && tab === 'settings';
              return (
                <button
                  key={id}
                  onClick={() => isSettings ? setTab('settings') : navigate('/')}
                  className={`w-full flex items-center rounded-[12px] mb-0.5 ${tr}`}
                  style={{
                    justifyContent: expanded ? 'flex-start' : 'center',
                    gap: expanded ? 10 : 0,
                    padding: expanded ? '10px 14px' : '10px 0',
                    background: active ? 'rgba(77,240,199,0.1)' : 'transparent',
                    color: active ? '#4DF0C7' : 'rgba(255,255,255,0.4)',
                    boxShadow: active ? 'inset 0 0 0 1px rgba(77,240,199,0.15)' : 'none',
                  }}
                  onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; }}
                  onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = active ? '#4DF0C7' : 'rgba(255,255,255,0.4)'; }}
                >
                  <span className="flex-shrink-0">{icon}</span>
                  <span
                    className="font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px] whitespace-nowrap overflow-hidden"
                    style={{
                      maxWidth: expanded ? 140 : 0,
                      opacity: expanded ? 1 : 0,
                      transition: `max-width 300ms cubic-bezier(0.32,0.72,0,1), opacity ${expanded ? '220ms' : '100ms'}`,
                    }}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* User profile strip */}
          <div className={`px-2 pb-3 pt-1 ${tr}`}>
            <div
              className={`flex items-center rounded-[14px] overflow-hidden ${tr}`}
              style={{
                background: 'rgba(255,255,255,0.04)',
                padding: expanded ? '10px 12px' : '10px 0',
                justifyContent: expanded ? 'flex-start' : 'center',
                gap: expanded ? 10 : 0,
              }}
            >
              <div
                className="flex-shrink-0 rounded-full flex items-center justify-center font-['Geist:Bold',sans-serif] text-white text-[12px]"
                style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #0a7b67 0%, #025042 100%)' }}
              >
                FA
              </div>
              <div
                className="overflow-hidden"
                style={{
                  maxWidth: expanded ? 140 : 0,
                  opacity: expanded ? 1 : 0,
                  transition: `max-width 300ms cubic-bezier(0.32,0.72,0,1), opacity ${expanded ? '220ms' : '100ms'}`,
                }}
              >
                <p className="font-['Geist:Medium',sans-serif] text-[12px] text-white tracking-[-0.3px] whitespace-nowrap">Funmilayo A.</p>
                <p className="font-['Geist:Regular',sans-serif] text-[10px] text-white/40 tracking-[-0.2px] whitespace-nowrap">3 properties</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main content ──────────────────────────────────────────────────── */}
      <main
        className={`min-h-screen p-6 md:p-8 overflow-x-hidden ${tr}`}
        style={{ marginLeft: mainML }}
      >
        {tab === 'overview'   && <OverviewTab setTab={setTab} />}
        {tab === 'properties' && <PropertiesTab navigate={navigate} />}
        {tab === 'messages'   && <MessagesTab />}
        {tab === 'bookings'   && <BookingsTab />}
        {tab === 'wallet'     && <WalletTab />}
        {tab === 'settings'   && <SettingsTab />}
      </main>
    </div>
  );
}
