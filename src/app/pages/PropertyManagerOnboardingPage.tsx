import { useState } from 'react';
import { useNavigate } from 'react-router';

// ── Inline SVG atoms ──────────────────────────────────────────────────────────
const IBack = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11.5L4.5 7L9 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IArrow = () => <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ICheck = () => <svg width="11" height="9" viewBox="0 0 11 9" fill="none"><path d="M1 4.5L4 7.5L10 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const ICheckG = () => <svg width="12" height="10" viewBox="0 0 12 10" fill="none"><path d="M1 5L4.5 8.5L11 1" stroke="#0a7b67" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IPin = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5C5.52 1.5 3.5 3.52 3.5 6c0 3.5 4.5 8.5 4.5 8.5S12.5 9.5 12.5 6c0-2.48-2.02-4.5-4.5-4.5z" stroke="currentColor" strokeWidth="1.2"/><circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.1"/></svg>;
const IShield = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5L2 4v4c0 3 2.5 4.5 6 5.5 3.5-1 6-2.5 6-5.5V4L8 1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M5.5 8l2 2 3-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;

// ── Goal icons ────────────────────────────────────────────────────────────────
const goalIcons: Record<string, React.ReactNode> = {
  'increase-revenue': <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M1.5 13L6.5 8L9.5 11L16.5 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  'reduce-vacancy': <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 9L9 2.5L16 9v7.5H12V12H6v4.5H2V9z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  'verified-tenants': <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1.5L2.5 4v5c0 4 3 5.5 6.5 7.5 3.5-2 6.5-3.5 6.5-7.5V4L9 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M6 9l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  'automate-payments': <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4.5" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3"/><path d="M2 8h14M6.5 11.5h2M10.5 11.5h1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  'expand-portfolio': <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  'better-insights': <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 13l3-4 3 2 3-5 3 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

// ── Business type icons ───────────────────────────────────────────────────────
const bizIcons: Record<string, React.ReactNode> = {
  individual: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="9" r="4" stroke="currentColor" strokeWidth="1.4"/><path d="M4.5 24.5c0-5.25 4.25-9.5 9.5-9.5s9.5 4.25 9.5 9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  agency: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="6" width="20" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M4 11h20M10 11V6.5M18 11V6.5M9 16h3M16 16h3M9 20h3M16 20h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  developer: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M3 24V13.5L14 4L25 13.5V24H17.5v-7h-5v7H3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><rect x="11" y="17" width="6" height="7" stroke="currentColor" strokeWidth="1.3"/></svg>,
  investor: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.4"/><path d="M14 8v6l4 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

// ── Data ──────────────────────────────────────────────────────────────────────
interface ManagerData {
  businessName: string; businessType: string; experience: string; propertyCount: string;
  locations: string[]; goals: string[]; bankName: string; accountNumber: string; accountName: string;
}

const STEPS = ['Welcome', 'Business Info', 'Experience', 'Locations', 'Goals', 'Payment', 'Complete'];

const BIZ_TYPES = [
  { id: 'individual', name: 'Individual Landlord', desc: 'Managing your own properties' },
  { id: 'agency', name: 'Property Agency', desc: 'Managing properties for clients' },
  { id: 'developer', name: 'Real Estate Developer', desc: 'Building and selling properties' },
  { id: 'investor', name: 'Property Investor', desc: 'Investment portfolio management' },
];

const EXP_LEVELS = [
  { id: 'new', name: 'Just Starting', desc: 'New to property management' },
  { id: '1-3', name: '1–3 Years', desc: 'Building my portfolio' },
  { id: '3-5', name: '3–5 Years', desc: 'Established manager' },
  { id: '5+', name: '5+ Years', desc: 'Experienced professional' },
];

const PROP_COUNTS = ['1–2 Properties', '3–5 Properties', '6–10 Properties', '10+ Properties'];

const NG_CITIES = ['Lagos', 'Abuja', 'Ibadan', 'Port Harcourt', 'Kano', 'Benin City', 'Kaduna', 'Enugu', 'Abeokuta', 'Jos'];

const GOALS = [
  { id: 'increase-revenue', name: 'Increase Revenue' },
  { id: 'reduce-vacancy', name: 'Reduce Vacancy Time' },
  { id: 'verified-tenants', name: 'Get Verified Tenants' },
  { id: 'automate-payments', name: 'Automate Payments' },
  { id: 'expand-portfolio', name: 'Expand Portfolio' },
  { id: 'better-insights', name: 'Better Analytics' },
];

const BANKS = ['GTBank', 'Access Bank', 'First Bank', 'UBA', 'Zenith Bank', 'Stanbic IBTC', 'Fidelity Bank', 'Kuda Bank', 'Opay', 'Moniepoint'];

// ── Input helper ─────────────────────────────────────────────────────────────
function PInput({ label, type = 'text', value, onChange, placeholder, max }: {
  label: string; type?: string; value: string; onChange: (v: string) => void; placeholder?: string; max?: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">{label}</label>
      <div className="p-[1.5px] rounded-[14px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(max ? e.target.value.replace(/\D/g, '').slice(0, max) : e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3.5 bg-white rounded-[12.5px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] outline-none placeholder:text-[#b5c0bb]"
          style={{ caretColor: '#0a7b67' }}
        />
      </div>
    </div>
  );
}

function PSelect({ label, value, onChange, options, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; options: string[]; placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">{label}</label>
      <div className="p-[1.5px] rounded-[14px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3.5 bg-white rounded-[12.5px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] outline-none appearance-none"
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
    </div>
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────
export function PropertyManagerOnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<ManagerData>({
    businessName: '', businessType: '', experience: '', propertyCount: '',
    locations: [], goals: [], bankName: '', accountNumber: '', accountName: '',
  });

  const upd = (patch: Partial<ManagerData>) => setData((d) => ({ ...d, ...patch }));
  const toggleLoc = (c: string) => upd({ locations: data.locations.includes(c) ? data.locations.filter((l) => l !== c) : [...data.locations, c] });
  const toggleGoal = (id: string) => upd({ goals: data.goals.includes(id) ? data.goals.filter((g) => g !== id) : [...data.goals, id] });

  const canProceed = () => {
    switch (step) {
      case 0: return true;
      case 1: return !!(data.businessName && data.businessType);
      case 2: return !!(data.experience && data.propertyCount);
      case 3: return data.locations.length > 0;
      case 4: return data.goals.length > 0;
      case 5: return !!(data.bankName && data.accountNumber.length === 10 && data.accountName);
      case 6: return true;
      default: return false;
    }
  };

  const pct = ((step + 1) / STEPS.length) * 100;

  const selStyle = (sel: boolean) => ({
    background: sel ? 'rgba(10,123,103,0.07)' : 'white',
    boxShadow: sel ? '0 0 0 1.5px #0a7b67' : '0 0 0 1px rgba(0,0,0,0.07)',
  });

  const renderStep = () => {
    switch (step) {

      // 0 · Welcome
      case 0: return (
        <div className="max-w-[600px] mx-auto flex flex-col items-center gap-10 text-center">
          {/* Bezel icon */}
          <div className="p-[2px] rounded-full" style={{ background: 'rgba(10,123,103,0.1)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
            <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'white' }}>
              <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
                <path d="M4 20L19 6L34 20V34H24V24H14V34H4V20z" stroke="#0a7b67" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M14 34V24h10v10" stroke="#0a7b67" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="font-['Geist:Bold',sans-serif] text-[40px] text-[#0D1117] tracking-[-2px] leading-tight">
              Welcome to<br />
              <em className="font-['Instrument_Serif',serif] font-normal not-italic text-[#0a7b67]">Homebase</em>
            </h1>
            <p className="font-['Geist:Regular',sans-serif] text-[15px] text-[#6b7f78] tracking-[-0.4px] leading-[1.7] max-w-[420px]">
              Let's learn about you and your portfolio so we can tailor the experience to your needs. Takes under 3 minutes.
            </p>
          </div>

          {/* 3-step mini cards */}
          <div className="grid grid-cols-3 gap-3 w-full">
            {[
              { icon: '🏢', label: 'About you' },
              { icon: '🎯', label: 'Your goals' },
              { icon: '🚀', label: 'Start earning' },
            ].map(({ icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 py-5 px-3 rounded-[18px]"
                style={{ background: 'white', boxShadow: '0 0 0 1px rgba(10,123,103,0.08)' }}
              >
                <span className="text-2xl">{icon}</span>
                <span className="font-['Geist:Medium',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.2px]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      );

      // 1 · Business Info
      case 1: return (
        <div className="max-w-[640px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 2 of {STEPS.length}</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[30px] text-[#0D1117] tracking-[-1.4px]">Tell us about your business</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">Help us understand what type of property manager you are</p>
          </div>
          <PInput label="Business or full name" value={data.businessName} onChange={(v) => upd({ businessName: v })} placeholder="Adewale Properties or Ada Okonkwo" />
          <div className="flex flex-col gap-3">
            <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">What best describes you?</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BIZ_TYPES.map((t) => {
                const sel = data.businessType === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => upd({ businessType: t.id })}
                    className="flex items-start gap-4 p-5 rounded-[18px] text-left transition-all duration-200 active:scale-[0.99]"
                    style={selStyle(sel)}
                  >
                    <span style={{ color: sel ? '#0a7b67' : '#9aab9f' }}>{bizIcons[t.id]}</span>
                    <div>
                      <p className="font-['Geist:Bold',sans-serif] text-[14px] tracking-[-0.5px]" style={{ color: sel ? '#0a7b67' : '#0D1117' }}>{t.name}</p>
                      <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#9aab9f] tracking-[-0.3px] mt-0.5">{t.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );

      // 2 · Experience
      case 2: return (
        <div className="max-w-[640px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 3 of {STEPS.length}</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[30px] text-[#0D1117] tracking-[-1.4px]">Your experience level</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">This helps us provide better guidance and recommendations</p>
          </div>

          <div className="flex flex-col gap-3">
            <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">How long have you been managing properties?</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EXP_LEVELS.map((l) => {
                const sel = data.experience === l.id;
                return (
                  <button key={l.id} onClick={() => upd({ experience: l.id })}
                    className="flex flex-col gap-1 p-5 rounded-[16px] text-left transition-all duration-200"
                    style={selStyle(sel)}
                  >
                    <p className="font-['Geist:Bold',sans-serif] text-[15px] tracking-[-0.5px]" style={{ color: sel ? '#0a7b67' : '#0D1117' }}>{l.name}</p>
                    <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#9aab9f] tracking-[-0.3px]">{l.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">How many properties do you currently manage?</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PROP_COUNTS.map((c) => {
                const sel = data.propertyCount === c;
                return (
                  <button key={c} onClick={() => upd({ propertyCount: c })}
                    className="py-3 px-3 rounded-[14px] font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px] transition-all duration-200"
                    style={{ ...selStyle(sel), color: sel ? '#0a7b67' : '#6b7f78' }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );

      // 3 · Locations
      case 3: return (
        <div className="max-w-[600px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 4 of {STEPS.length}</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[30px] text-[#0D1117] tracking-[-1.4px]">Where are your properties?</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">Select all the cities where you have or plan to have properties</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {NG_CITIES.map((city) => {
              const sel = data.locations.includes(city);
              return (
                <button key={city} onClick={() => toggleLoc(city)}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-[14px] text-left transition-all duration-200"
                  style={{ ...selStyle(sel), color: sel ? '#0a7b67' : '#6b7f78' }}
                >
                  <IPin />
                  <span className="font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px]" style={{ color: sel ? '#0a7b67' : '#0D1117' }}>{city}</span>
                </button>
              );
            })}
          </div>
          {data.locations.length > 0 && (
            <p className="text-center font-['Geist:Medium',sans-serif] text-[13px] text-[#0a7b67] tracking-[-0.3px]">
              {data.locations.length} location{data.locations.length !== 1 ? 's' : ''} selected
            </p>
          )}
        </div>
      );

      // 4 · Goals
      case 4: return (
        <div className="max-w-[600px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 5 of {STEPS.length}</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[30px] text-[#0D1117] tracking-[-1.4px]">What are your goals?</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">Select what you want to achieve with Homebase</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {GOALS.map(({ id, name }) => {
              const sel = data.goals.includes(id);
              return (
                <button key={id} onClick={() => toggleGoal(id)}
                  className="flex items-center gap-3 px-5 py-4 rounded-[16px] text-left transition-all duration-200"
                  style={selStyle(sel)}
                >
                  <span
                    className="w-9 h-9 rounded-[10px] flex items-center justify-center flex-shrink-0"
                    style={{ background: sel ? 'rgba(10,123,103,0.1)' : 'rgba(10,123,103,0.04)', color: sel ? '#0a7b67' : '#9aab9f' }}
                  >
                    {goalIcons[id]}
                  </span>
                  <span className="font-['Geist:Medium',sans-serif] text-[14px] tracking-[-0.4px]" style={{ color: sel ? '#0a7b67' : '#0D1117' }}>{name}</span>
                  {sel && (
                    <span className="ml-auto flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: '#0a7b67' }}>
                      <ICheck />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      );

      // 5 · Payment
      case 5: return (
        <div className="max-w-[520px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 6 of {STEPS.length}</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[30px] text-[#0D1117] tracking-[-1.4px]">Payment details</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">Where should we send your rental payments?</p>
          </div>
          <div className="flex flex-col gap-4">
            <PSelect label="Bank name" value={data.bankName} onChange={(v) => upd({ bankName: v })} options={BANKS} placeholder="Select your bank" />
            <PInput label="Account number" value={data.accountNumber} onChange={(v) => upd({ accountNumber: v })} placeholder="10-digit account number" max={10} />
            <PInput label="Account name" value={data.accountName} onChange={(v) => upd({ accountName: v })} placeholder="Account name" />

            {/* Security note */}
            <div
              className="flex items-start gap-3 p-4 rounded-[16px] mt-1"
              style={{ background: 'rgba(77,240,199,0.07)', border: '1px solid rgba(77,240,199,0.2)' }}
            >
              <span className="text-[#0a7b67] mt-0.5 flex-shrink-0"><IShield /></span>
              <div>
                <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#025042] tracking-[-0.3px] mb-1">Secure & Encrypted</p>
                <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#025042]/70 tracking-[-0.2px] leading-[1.5]">
                  Your payment details are fully encrypted. Funds release within 24 hours after tenant move-in confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      );

      // 6 · Complete
      case 6: return (
        <div className="max-w-[560px] mx-auto flex flex-col items-center gap-10 text-center">
          <div className="p-[2px] rounded-full" style={{ background: 'rgba(10,123,103,0.1)' }}>
            <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: 'white' }}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" stroke="#0a7b67" strokeWidth="1.8"/>
                <path d="M15 24l6 6 12-12" stroke="#0a7b67" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-['Geist:Bold',sans-serif] text-[38px] text-[#0D1117] tracking-[-2px]">You're all set!</h1>
            <p className="font-['Geist:Regular',sans-serif] text-[15px] text-[#6b7f78] tracking-[-0.4px] leading-[1.7]">
              Welcome, {data.businessName || 'there'}! Your dashboard is ready. Start adding properties and managing your portfolio.
            </p>
          </div>

          {/* Summary stats */}
          <div className="w-full p-[1.5px] rounded-[22px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
            <div className="bg-white rounded-[20.5px] grid grid-cols-3 divide-x" style={{ divideColor: 'rgba(10,123,103,0.08)' }}>
              {[
                { val: data.propertyCount || '0', label: 'Properties' },
                { val: String(data.locations.length), label: 'Locations' },
                { val: String(data.goals.length), label: 'Goals set' },
              ].map(({ val, label }) => (
                <div key={label} className="flex flex-col items-center gap-1 py-6 px-4">
                  <p className="font-['Geist:Bold',sans-serif] text-[28px] text-[#0a7b67] tracking-[-1.5px]">{val}</p>
                  <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#9aab9f] tracking-[-0.2px]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] flex flex-col">
      {/* ── Header ────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{ background: 'rgba(247,246,243,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(10,123,103,0.08)' }}
      >
        <div className="max-w-[1100px] mx-auto px-6 h-16 flex items-center justify-between">
          <div onClick={() => navigate('/')} className="cursor-pointer font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px]">homebase</div>
          <button onClick={() => navigate('/manager/auth')} className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] hover:text-[#0D1117] tracking-[-0.3px] transition-colors">Exit</button>
        </div>
      </header>

      {/* ── Progress ──────────────────────────────────────────────── */}
      <div className="fixed top-16 left-0 right-0 z-40" style={{ background: 'rgba(247,246,243,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(10,123,103,0.06)' }}>
        <div className="max-w-[1100px] mx-auto px-6 py-4 flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            {STEPS.map((_, i) => (
              <div key={i} className="transition-all duration-300" style={{ width: i === step ? '20px' : '6px', height: '6px', borderRadius: '3px', background: i < step ? '#0a7b67' : i === step ? '#0a7b67' : 'rgba(10,123,103,0.2)' }} />
            ))}
          </div>
          <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(10,123,103,0.1)' }}>
            <div className="h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]" style={{ width: `${pct}%`, background: '#0a7b67' }} />
          </div>
          <span className="font-['Geist:Medium',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] whitespace-nowrap">{step + 1} / {STEPS.length}</span>
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────────── */}
      <main className="flex-1 pt-36 pb-32 px-5 md:px-8">
        {renderStep()}
      </main>

      {/* ── Footer nav ────────────────────────────────────────────── */}
      <footer className="fixed bottom-0 left-0 right-0 z-50" style={{ background: 'rgba(247,246,243,0.95)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(10,123,103,0.08)' }}>
        <div className="max-w-[1100px] mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => step > 0 && setStep(step - 1)}
            disabled={step === 0}
            className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[13px] text-[#6b7f78] hover:text-[#0D1117] tracking-[-0.3px] transition-colors disabled:opacity-30 disabled:cursor-not-allowed group"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform duration-200"><IBack /></span>
            Back
          </button>

          {step < STEPS.length - 1 ? (
            <button
              onClick={() => canProceed() && setStep(step + 1)}
              disabled={!canProceed()}
              className="group flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] pl-5 pr-2 py-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] disabled:opacity-40"
              style={{ background: '#0a7b67' }}
            >
              <span>Continue</span>
              <span className="w-8 h-8 rounded-full flex items-center justify-center group-hover:translate-x-0.5 transition-transform duration-200" style={{ background: 'rgba(255,255,255,0.18)' }}>
                <IArrow />
              </span>
            </button>
          ) : (
            <button
              onClick={() => navigate('/manager/dashboard')}
              className="group flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] pl-5 pr-2 py-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
              style={{ background: '#0a7b67' }}
            >
              <span>Go to Dashboard</span>
              <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.18)' }}>
                <ICheckG />
              </span>
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
