import { useState } from 'react';
import { useNavigate } from 'react-router';

// ── Inline SVG atoms ──────────────────────────────────────────────────────────
const IBack = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M9 11.5L4.5 7L9 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IArrow = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ICheck = () => (
  <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
    <path d="M1 4.5L4 7.5L10 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ICheckG = () => (
  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
    <path d="M1 5L4.5 8.5L11 1" stroke="#0a7b67" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IUpload = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
    <path d="M18 24V12M18 12L13 17M18 12L23 17" stroke="#9aab9f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 27c-3.314 0-6-2.686-6-6 0-3.003 2.19-5.492 5.077-5.935A9.002 9.002 0 0118 9a9 9 0 018.923 9.065C29.81 18.508 33 20.997 33 24c0 1.657-1.343 3-3 3H9z" stroke="#9aab9f" strokeWidth="1.5" strokeLinejoin="round"/>
  </svg>
);
const IX = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M2 2L10 10M10 2L2 10" stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

// ── Amenity icons (inline) ────────────────────────────────────────────────────
const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M1.5 6.5C4.5 3.5 13.5 3.5 16.5 6.5M4.5 9.5C6.5 7.5 11.5 7.5 13.5 9.5M7.5 12.5C8.5 11.5 9.5 11.5 10.5 12.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><circle cx="9" cy="15" r="1" fill="currentColor"/></svg>,
  parking: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2.5" y="2.5" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.3"/><path d="M7 12V6h3a2 2 0 010 4H7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  security: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1.5L2.5 4v5.5c0 4 3 5.5 6.5 7 3.5-1.5 6.5-3 6.5-7V4L9 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M6.5 9l2 2 3-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  power: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M10.5 2L6 10h6l-4.5 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  ac: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="4" width="14" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.3"/><path d="M6 9v5M9 9v5M12 9v5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>,
  water: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2L5 9a4 4 0 008 0L9 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
};

// ── Property type icons ───────────────────────────────────────────────────────
const typeIcons: Record<string, React.ReactNode> = {
  apartment: <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="6" width="24" height="22" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M10 28V22h5v6M4 12h24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><rect x="10" y="16" width="3" height="3" stroke="currentColor" strokeWidth="1.2"/><rect x="19" y="16" width="3" height="3" stroke="currentColor" strokeWidth="1.2"/></svg>,
  house: <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M4 16L16 5L28 16v12H4V16z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><rect x="12" y="22" width="8" height="6" stroke="currentColor" strokeWidth="1.4"/></svg>,
  duplex: <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M2 16L10 8l8 8v12H2V16z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M14 16l8-8 8 8v12H14V16z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  bungalow: <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M2 18L16 7L30 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><rect x="4" y="18" width="24" height="10" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="13" y="22" width="6" height="6" stroke="currentColor" strokeWidth="1.4"/></svg>,
};

// ── Data ──────────────────────────────────────────────────────────────────────
interface PropertyData {
  propertyType: string;
  title: string;
  description: string;
  address: string;
  city: string;
  state: string;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  images: File[];
  rent: string;
  availableFrom: string;
}

const STEPS = ['Property Type', 'Location', 'Details', 'Photos', 'Pricing', 'Availability', 'Review'];

const PROPERTY_TYPES = [
  { id: 'apartment', name: 'Apartment' },
  { id: 'house', name: 'House' },
  { id: 'duplex', name: 'Duplex' },
  { id: 'bungalow', name: 'Bungalow' },
];

const AMENITIES = [
  { id: 'wifi', name: 'WiFi' },
  { id: 'parking', name: 'Parking' },
  { id: 'security', name: '24/7 Security' },
  { id: 'power', name: 'Backup Power' },
  { id: 'ac', name: 'Air Conditioning' },
  { id: 'water', name: 'Water Supply' },
];

const NG_STATES = ['Lagos', 'Abuja (FCT)', 'Oyo', 'Rivers', 'Kano', 'Kaduna', 'Enugu', 'Delta', 'Edo', 'Ogun'];

// ── Input helper ─────────────────────────────────────────────────────────────
function PInput({ label, type = 'text', value, onChange, placeholder }: {
  label: string; type?: string; value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">{label}</label>
      <div className="p-[1.5px] rounded-[14px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3.5 bg-white rounded-[12.5px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] outline-none placeholder:text-[#b5c0bb] transition-all"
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
          className="w-full px-4 py-3.5 bg-white rounded-[12.5px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] outline-none appearance-none transition-all"
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
    </div>
  );
}

// ── Counter ───────────────────────────────────────────────────────────────────
function Counter({ label, value, onDec, onInc }: { label: string; value: number; onDec: () => void; onInc: () => void }) {
  return (
    <div className="flex flex-col gap-3">
      <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">{label}</label>
      <div className="flex items-center gap-4">
        <button
          onClick={onDec}
          className="w-10 h-10 rounded-full flex items-center justify-center font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] transition-all hover:scale-105 active:scale-95"
          style={{ background: 'rgba(10,123,103,0.07)', boxShadow: '0 0 0 1px rgba(10,123,103,0.1)' }}
        >
          −
        </button>
        <span className="font-['Geist:Bold',sans-serif] text-[24px] text-[#0D1117] tracking-[-1px] w-8 text-center">{value}</span>
        <button
          onClick={onInc}
          className="w-10 h-10 rounded-full flex items-center justify-center font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] transition-all hover:scale-105 active:scale-95"
          style={{ background: 'rgba(10,123,103,0.07)', boxShadow: '0 0 0 1px rgba(10,123,103,0.1)' }}
        >
          +
        </button>
      </div>
    </div>
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────
export function AddPropertyPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<PropertyData>({
    propertyType: '', title: '', description: '', address: '', city: '', state: '',
    bedrooms: 1, bathrooms: 1, amenities: [], images: [], rent: '', availableFrom: '',
  });

  const upd = (patch: Partial<PropertyData>) => setData((d) => ({ ...d, ...patch }));

  const canProceed = () => {
    switch (step) {
      case 0: return !!data.propertyType;
      case 1: return !!(data.address && data.city && data.state);
      case 2: return !!(data.title && data.description);
      case 3: return data.images.length >= 1;
      case 4: return !!data.rent;
      case 5: return !!data.availableFrom;
      case 6: return true;
      default: return false;
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) upd({ images: [...data.images, ...Array.from(e.target.files)] });
  };

  const removeImage = (i: number) => upd({ images: data.images.filter((_, idx) => idx !== i) });

  const toggleAmenity = (id: string) =>
    upd({ amenities: data.amenities.includes(id) ? data.amenities.filter((a) => a !== id) : [...data.amenities, id] });

  const pct = ((step + 1) / STEPS.length) * 100;

  // ── Step content ──────────────────────────────────────────────────────────
  const renderStep = () => {
    switch (step) {

      // 0 · Property Type
      case 0: return (
        <div className="max-w-[640px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 1</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] text-[#0D1117] tracking-[-1.5px] leading-tight">What type of property<br />are you listing?</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">Choose the option that best describes your property</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {PROPERTY_TYPES.map((t) => {
              const sel = data.propertyType === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => upd({ propertyType: t.id })}
                  className="flex flex-col items-start gap-4 p-6 rounded-[20px] text-left transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
                  style={{
                    background: sel ? 'rgba(10,123,103,0.07)' : 'white',
                    boxShadow: sel ? '0 0 0 1.5px #0a7b67' : '0 0 0 1px rgba(0,0,0,0.07)',
                  }}
                >
                  <span style={{ color: sel ? '#0a7b67' : '#9aab9f' }}>{typeIcons[t.id]}</span>
                  <span className="font-['Geist:Bold',sans-serif] text-[16px] tracking-[-0.6px]" style={{ color: sel ? '#0a7b67' : '#0D1117' }}>{t.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      );

      // 1 · Location
      case 1: return (
        <div className="max-w-[560px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 2</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] text-[#0D1117] tracking-[-1.5px]">Where is your property?</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">Help tenants find it easily with an accurate address</p>
          </div>
          <div className="flex flex-col gap-4">
            <PInput label="Street address" value={data.address} onChange={(v) => upd({ address: v })} placeholder="12 Admiralty Way" />
            <div className="grid grid-cols-2 gap-4">
              <PInput label="City / Area" value={data.city} onChange={(v) => upd({ city: v })} placeholder="Bodija" />
              <PSelect label="State" value={data.state} onChange={(v) => upd({ state: v })} options={NG_STATES} placeholder="Select state" />
            </div>
          </div>
        </div>
      );

      // 2 · Details
      case 2: return (
        <div className="max-w-[640px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 3</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] text-[#0D1117] tracking-[-1.5px]">Tell us about your property</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">A detailed listing attracts better tenants</p>
          </div>
          <div className="flex flex-col gap-5">
            <PInput label="Listing title" value={data.title} onChange={(v) => upd({ title: v })} placeholder="Spacious 3-Bedroom Apartment in Bodija" />

            {/* Description */}
            <div className="flex flex-col gap-2">
              <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">Description</label>
              <div className="p-[1.5px] rounded-[14px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
                <textarea
                  value={data.description}
                  onChange={(e) => upd({ description: e.target.value })}
                  placeholder="Describe the property, highlight unique features, nearby amenities…"
                  rows={4}
                  className="w-full px-4 py-3.5 bg-white rounded-[12.5px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] outline-none placeholder:text-[#b5c0bb] resize-none"
                  style={{ caretColor: '#0a7b67' }}
                />
              </div>
            </div>

            {/* Bed + Bath */}
            <div className="grid grid-cols-2 gap-6">
              <Counter label="Bedrooms" value={data.bedrooms} onDec={() => upd({ bedrooms: Math.max(1, data.bedrooms - 1) })} onInc={() => upd({ bedrooms: data.bedrooms + 1 })} />
              <Counter label="Bathrooms" value={data.bathrooms} onDec={() => upd({ bathrooms: Math.max(1, data.bathrooms - 1) })} onInc={() => upd({ bathrooms: data.bathrooms + 1 })} />
            </div>

            {/* Amenities */}
            <div className="flex flex-col gap-3">
              <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">Amenities</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                {AMENITIES.map(({ id, name }) => {
                  const sel = data.amenities.includes(id);
                  return (
                    <button
                      key={id}
                      onClick={() => toggleAmenity(id)}
                      className="flex items-center gap-3 px-4 py-3 rounded-[14px] text-left transition-all duration-200"
                      style={{
                        background: sel ? 'rgba(10,123,103,0.07)' : 'white',
                        boxShadow: sel ? '0 0 0 1.5px #0a7b67' : '0 0 0 1px rgba(0,0,0,0.07)',
                        color: sel ? '#0a7b67' : '#6b7f78',
                      }}
                    >
                      <span className="flex-shrink-0">{amenityIcons[id]}</span>
                      <span className="font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px]" style={{ color: sel ? '#0a7b67' : '#0D1117' }}>{name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      );

      // 3 · Photos
      case 3: return (
        <div className="max-w-[640px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 4</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] text-[#0D1117] tracking-[-1.5px]">Add photos</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">High-quality photos help your listing stand out. Add at least 3.</p>
          </div>

          {data.images.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {data.images.map((img, i) => (
                <div key={i} className="relative aspect-square rounded-[14px] overflow-hidden group">
                  <img src={URL.createObjectURL(img)} alt="" className="w-full h-full object-cover" />
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ background: 'rgba(0,0,0,0.55)' }}
                  >
                    <IX />
                  </button>
                  {i === 0 && (
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full font-['Geist:Medium',sans-serif] text-[10px] text-white tracking-[-0.2px]" style={{ background: 'rgba(0,0,0,0.5)' }}>Cover</div>
                  )}
                </div>
              ))}
            </div>
          )}

          <label className="block cursor-pointer">
            <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
            <div
              className="flex flex-col items-center gap-3 py-12 rounded-[20px] transition-all duration-200 hover:border-[#0a7b67]"
              style={{ border: '2px dashed rgba(10,123,103,0.25)', background: 'rgba(10,123,103,0.02)' }}
            >
              <IUpload />
              <div className="text-center">
                <p className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">Click to upload photos</p>
                <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#9aab9f] tracking-[-0.3px] mt-1">JPG, PNG up to 10MB each</p>
              </div>
            </div>
          </label>

          {data.images.length > 0 && (
            <p className="text-center font-['Geist:Medium',sans-serif] text-[13px] text-[#0a7b67] tracking-[-0.3px]">
              {data.images.length} photo{data.images.length !== 1 ? 's' : ''} added
            </p>
          )}
        </div>
      );

      // 4 · Pricing
      case 4: return (
        <div className="max-w-[520px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 5</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] text-[#0D1117] tracking-[-1.5px]">Set your annual rent</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">Choose a competitive price for your area</p>
          </div>

          {/* Big price input */}
          <div
            className="p-[1.5px] rounded-[24px]"
            style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}
          >
            <div className="bg-white rounded-[22.5px] px-8 py-7 flex items-baseline gap-2">
              <span className="font-['Geist:Bold',sans-serif] text-[36px] text-[#0D1117] tracking-[-2px]">₦</span>
              <input
                type="text"
                value={data.rent ? parseInt(data.rent).toLocaleString() : ''}
                onChange={(e) => upd({ rent: e.target.value.replace(/\D/g, '') })}
                placeholder="0"
                className="flex-1 bg-transparent font-['Geist:Bold',sans-serif] text-[48px] md:text-[56px] text-[#0D1117] tracking-[-3px] outline-none placeholder:text-[#e0e7e4]"
                style={{ caretColor: '#0a7b67' }}
              />
              <span className="font-['Geist:Regular',sans-serif] text-[16px] text-[#9aab9f] tracking-[-0.3px] pb-2">/year</span>
            </div>
          </div>

          {data.rent && (
            <div
              className="flex flex-col gap-1 p-4 rounded-[16px]"
              style={{ background: 'rgba(77,240,199,0.07)', border: '1px solid rgba(77,240,199,0.2)' }}
            >
              <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#025042] tracking-[-0.3px]">After 3% platform fee</p>
              <p className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0a7b67] tracking-[-1px]">
                ₦{(parseInt(data.rent) * 0.97).toLocaleString()} / year
              </p>
            </div>
          )}

          <div
            className="p-4 rounded-[16px]"
            style={{ background: 'rgba(10,123,103,0.04)', border: '1px solid rgba(10,123,103,0.08)' }}
          >
            <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px] mb-1">💡 Pricing insight</p>
            <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] leading-[1.6]">
              Similar properties in {data.city || 'Ibadan'} are listed between ₦600,000 – ₦2,500,000 annually.
            </p>
          </div>
        </div>
      );

      // 5 · Availability
      case 5: return (
        <div className="max-w-[480px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Step 6</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] text-[#0D1117] tracking-[-1.5px]">When is it available?</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">Let tenants know the earliest move-in date</p>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">Available from</label>
            <div className="p-[1.5px] rounded-[14px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
              <input
                type="date"
                value={data.availableFrom}
                onChange={(e) => upd({ availableFrom: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3.5 bg-white rounded-[12.5px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] outline-none"
              />
            </div>
          </div>
        </div>
      );

      // 6 · Review
      case 6: return (
        <div className="max-w-[640px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3"><span className="w-4 h-px bg-[#0a7b67]" /><span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">Final step</span></div>
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] text-[#0D1117] tracking-[-1.5px]">Review your listing</h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">Make sure everything looks right before publishing</p>
          </div>

          {/* Preview card */}
          <div className="p-[1.5px] rounded-[22px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
            <div className="bg-white rounded-[20.5px] overflow-hidden">
              {data.images.length > 0 && (
                <div className="aspect-[16/9]">
                  <img src={URL.createObjectURL(data.images[0])} alt="" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-6 flex flex-col gap-4">
                <div>
                  <h3 className="font-['Geist:Bold',sans-serif] text-[22px] text-[#0D1117] tracking-[-1px] mb-1">{data.title || 'Untitled Property'}</h3>
                  <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px]">{[data.address, data.city, data.state].filter(Boolean).join(', ')}</p>
                </div>
                <div className="flex items-center gap-4 flex-wrap">
                  {[`${data.bedrooms} bed`, `${data.bathrooms} bath`, data.propertyType].filter(Boolean).map((v) => (
                    <span key={v} className="font-['Geist:Medium',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] px-3 py-1 rounded-full" style={{ background: 'rgba(10,123,103,0.06)' }}>{v}</span>
                  ))}
                </div>
                {data.description && <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] leading-[1.65]">{data.description}</p>}
                <div className="pt-4 border-t" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
                  <p className="font-['Geist:Bold',sans-serif] text-[26px] text-[#0a7b67] tracking-[-1.2px]">
                    ₦{data.rent ? parseInt(data.rent).toLocaleString() : '0'}/year
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="flex flex-col gap-2">
            {[
              { label: 'Property type set', ok: !!data.propertyType },
              { label: 'Address added', ok: !!(data.address && data.city && data.state) },
              { label: 'Title and description written', ok: !!(data.title && data.description) },
              { label: 'Photos uploaded', ok: data.images.length >= 1 },
              { label: 'Annual rent set', ok: !!data.rent },
              { label: 'Availability date set', ok: !!data.availableFrom },
            ].map(({ label, ok }) => (
              <div key={label} className="flex items-center gap-3">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: ok ? '#0a7b67' : 'rgba(0,0,0,0.06)' }}
                >
                  {ok ? <ICheck /> : null}
                </span>
                <span
                  className="font-['Geist:Regular',sans-serif] text-[13px] tracking-[-0.3px]"
                  style={{ color: ok ? '#0D1117' : '#9aab9f' }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] flex flex-col">

      {/* ── Header ────────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{ background: 'rgba(247,246,243,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(10,123,103,0.08)' }}
      >
        <div className="max-w-[1100px] mx-auto px-6 h-16 flex items-center justify-between">
          <div
            onClick={() => navigate('/manager/dashboard')}
            className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px] cursor-pointer"
          >
            homebase
          </div>
          <button
            onClick={() => navigate('/manager/dashboard')}
            className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] hover:text-[#0D1117] tracking-[-0.3px] transition-colors"
          >
            Exit
          </button>
        </div>
      </header>

      {/* ── Progress bar ──────────────────────────────────────────────── */}
      <div
        className="fixed top-16 left-0 right-0 z-40"
        style={{ background: 'rgba(247,246,243,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(10,123,103,0.06)' }}
      >
        <div className="max-w-[1100px] mx-auto px-6 py-4 flex items-center gap-4">
          {/* Step dots */}
          <div className="flex items-center gap-1.5">
            {STEPS.map((s, i) => (
              <button
                key={s}
                onClick={() => i < step && setStep(i)}
                className="transition-all duration-300"
                style={{
                  width: i === step ? '20px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: i < step ? '#0a7b67' : i === step ? '#0a7b67' : 'rgba(10,123,103,0.2)',
                  cursor: i < step ? 'pointer' : 'default',
                }}
              />
            ))}
          </div>
          <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(10,123,103,0.1)' }}>
            <div
              className="h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{ width: `${pct}%`, background: '#0a7b67' }}
            />
          </div>
          <span className="font-['Geist:Medium',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] whitespace-nowrap">
            {step + 1} / {STEPS.length}
          </span>
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────────────── */}
      <main className="flex-1 pt-36 pb-32 px-5 md:px-8">
        {renderStep()}
      </main>

      {/* ── Nav footer ────────────────────────────────────────────────── */}
      <footer
        className="fixed bottom-0 left-0 right-0 z-50"
        style={{ background: 'rgba(247,246,243,0.95)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(10,123,103,0.08)' }}
      >
        <div className="max-w-[1100px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* Back */}
          <button
            onClick={() => step > 0 && setStep(step - 1)}
            disabled={step === 0}
            className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[13px] text-[#6b7f78] hover:text-[#0D1117] tracking-[-0.3px] transition-colors disabled:opacity-30 disabled:cursor-not-allowed group"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform duration-200"><IBack /></span>
            Back
          </button>

          {/* Next / Publish */}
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
              <span>Publish listing</span>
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
