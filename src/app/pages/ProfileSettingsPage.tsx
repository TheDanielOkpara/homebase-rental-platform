import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useUser } from '../context/UserContext';

// ── Inline SVG atoms ──────────────────────────────────────────────────────────
const IUser = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <circle cx="7.5" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M2 13.5C2 10.5 4.5 8.5 7.5 8.5S13 10.5 13 13.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);
const IMail = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <rect x="1.5" y="3" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M1.5 5L7.5 9L13.5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);
const IPhone = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <rect x="4" y="1.5" width="7" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
    <circle cx="7.5" cy="11.5" r="0.75" fill="currentColor"/>
  </svg>
);
const ILock = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <rect x="3" y="7" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M5 7V5.5a2.5 2.5 0 015 0V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    <circle cx="7.5" cy="10" r="1" fill="currentColor"/>
  </svg>
);
const IHome = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M1.5 7L7.5 2L13.5 7V13H9.5V9.5H5.5V13H1.5V7z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
  </svg>
);
const IBell = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M7.5 2a4 4 0 00-4 4v3.5L2 11h11l-1.5-1.5V6a4 4 0 00-4-4z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="M6 11.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);
const IShield = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M7.5 1.5L2 3.5v4.5c0 3 2 4.5 5.5 5.5 3.5-1 5.5-2.5 5.5-5.5V3.5L7.5 1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="M5 7.5L6.5 9L10 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IEye = ({ open }: { open: boolean }) => open ? (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M1.5 7.5S4 3.5 7.5 3.5 13.5 7.5 13.5 7.5 11 11.5 7.5 11.5 1.5 7.5 1.5 7.5z" stroke="currentColor" strokeWidth="1.2"/>
    <circle cx="7.5" cy="7.5" r="1.75" stroke="currentColor" strokeWidth="1.2"/>
  </svg>
) : (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M1.5 7.5S4 3.5 7.5 3.5 13.5 7.5 13.5 7.5 11 11.5 7.5 11.5 1.5 7.5 1.5 7.5z" stroke="currentColor" strokeWidth="1.2"/>
    <circle cx="7.5" cy="7.5" r="1.75" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M2 13L13 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);
const IChev = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M5 10L9 6.5L5 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ITrash = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M2 3.5h9M5 3.5V2.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v1M3.5 3.5l.5 7h5l.5-7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IDollar = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M7.5 2v11M5 4.5a2.5 1.5 0 015 0c0 1-5 1.5-5 3s2.236 1.5 5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);
const IPin = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M7.5 1.5C5.29 1.5 3.5 3.29 3.5 5.5c0 3 4 8 4 8s4-5 4-8c0-2.21-1.79-4-4-4z" stroke="currentColor" strokeWidth="1.2"/>
    <circle cx="7.5" cy="5.5" r="1.25" stroke="currentColor" strokeWidth="1.1"/>
  </svg>
);
const ICheck = () => (
  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
    <path d="M1 5L4.5 8.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ── Helpers ───────────────────────────────────────────────────────────────────
type Section = 'personal' | 'password' | 'preferences' | 'notifications' | 'security';

const navItems: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: 'personal', label: 'Personal Info', icon: <IUser /> },
  { id: 'password', label: 'Password', icon: <ILock /> },
  { id: 'preferences', label: 'Preferences', icon: <IHome /> },
  { id: 'notifications', label: 'Notifications', icon: <IBell /> },
  { id: 'security', label: 'Security', icon: <IShield /> },
];

// Premium input
function PInput({
  label, type, value, onChange, placeholder, icon, disabled, trailing, hint,
}: {
  label: string; type: string; value: string; onChange?: (v: string) => void;
  placeholder?: string; icon: React.ReactNode; disabled?: boolean;
  trailing?: React.ReactNode; hint?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">{label}</label>
      <div
        className="p-[1.5px] rounded-[14px]"
        style={{
          background: disabled ? 'rgba(0,0,0,0.03)' : 'rgba(10,123,103,0.08)',
          boxShadow: disabled ? 'none' : '0 0 0 1px rgba(10,123,103,0.12)',
        }}
      >
        <div className={`relative rounded-[12.5px] overflow-hidden ${disabled ? 'bg-[#f6f5f2]' : 'bg-white'}`}>
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9aab9f] pointer-events-none">{icon}</span>
          <input
            type={type}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className="w-full pl-10 pr-10 py-3.5 bg-transparent font-['Geist:Regular',sans-serif] text-[14px] tracking-[-0.3px] outline-none placeholder:text-[#b5c0bb] disabled:cursor-not-allowed transition-all"
            style={{ color: disabled ? '#9aab9f' : '#0D1117', caretColor: '#0a7b67' }}
          />
          {trailing && <span className="absolute right-3 top-1/2 -translate-y-1/2">{trailing}</span>}
        </div>
      </div>
      {hint && <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#9aab9f] tracking-[-0.2px] ml-1">{hint}</p>}
    </div>
  );
}

// Toggle switch
function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="flex-shrink-0 w-11 h-6 rounded-full transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] relative"
      style={{ background: on ? '#0a7b67' : 'rgba(0,0,0,0.1)' }}
    >
      <div
        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
        style={{ transform: on ? 'translateX(21px)' : 'translateX(2px)' }}
      />
    </button>
  );
}

// Save CTA
function SaveBtn({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="group self-end flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] pl-5 pr-2 py-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] disabled:opacity-40"
      style={{ background: '#0a7b67' }}
    >
      <span>{label}</span>
      <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.18)' }}>
        <ICheck />
      </span>
    </button>
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────
export function ProfileSettingsPage() {
  const navigate = useNavigate();
  const { userProfile, logout, completeProfile } = useUser();

  const [fullName, setFullName] = useState(userProfile?.fullName || '');
  const [email] = useState(userProfile?.email || '');
  const [phone, setPhone] = useState(userProfile?.phone || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [budget, setBudget] = useState(userProfile?.budget || '');
  const [locations, setLocations] = useState(userProfile?.preferredLocations?.join(', ') || '');
  const [propertyTypes, setPropertyTypes] = useState<string[]>(userProfile?.propertyTypes || []);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [marketingEmails, setMarketingEmails] = useState(true);
  const [active, setActive] = useState<Section>('personal');
  const [saved, setSaved] = useState(false);

  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 3000); };

  const propertyTypeOptions = ['Studio', 'Flat', 'Apartment', 'Duplex', 'Bungalow', 'Townhouse', 'Villa', 'Mansion'];

  const handleSave = () => {
    completeProfile({
      fullName, phone, budget,
      preferredLocations: locations.split(',').map((l) => l.trim()).filter(Boolean),
      propertyTypes,
    });
    flash();
  };

  const handlePassword = () => {
    if (newPassword !== confirmPassword) { alert('Passwords do not match'); return; }
    if (newPassword.length < 8) { alert('Password must be at least 8 characters'); return; }
    setCurrentPassword(''); setNewPassword(''); setConfirmPassword('');
    flash();
  };

  const handleDelete = () => {
    if (window.confirm('Permanently delete your account?')) { logout(); navigate('/'); }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] flex flex-col">
      <Header />

      <div className="pt-28 flex-1">
        <div className="max-w-[1160px] mx-auto px-5 md:px-8 py-8">

          {/* Page header */}
          <div className="flex flex-col gap-1 mb-8">
            <h1 className="font-['Geist:Bold',sans-serif] text-[30px] text-[#0D1117] tracking-[-1.4px]">
              Account settings
            </h1>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px]">
              Manage your profile, security and preferences
            </p>
          </div>

          {/* Save success banner */}
          {saved && (
            <div
              className="mb-6 flex items-center gap-2.5 px-5 py-3.5 rounded-[14px]"
              style={{ background: 'rgba(77,240,199,0.1)', border: '1px solid rgba(77,240,199,0.25)' }}
            >
              <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[#025042]" style={{ background: 'rgba(77,240,199,0.2)' }}>
                <ICheck />
              </span>
              <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#025042] tracking-[-0.3px]">
                Changes saved successfully
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">

            {/* ── Sidebar ──────────────────────────────────────────── */}
            <div
              className="p-[1.5px] rounded-[20px] self-start"
              style={{ background: 'rgba(10,123,103,0.06)', boxShadow: '0 0 0 1px rgba(10,123,103,0.08)' }}
            >
              <nav className="bg-white rounded-[18.5px] overflow-hidden p-1.5 flex flex-row lg:flex-col gap-0.5">
                {navItems.map(({ id, label, icon }) => {
                  const isActive = active === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setActive(id)}
                      className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-left transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                      style={{
                        background: isActive ? 'rgba(10,123,103,0.07)' : 'transparent',
                        color: isActive ? '#0a7b67' : '#6b7f78',
                      }}
                    >
                      <span className="flex-shrink-0">{icon}</span>
                      <span className="font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px] hidden lg:block">{label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* ── Panel ────────────────────────────────────────────── */}
            <div
              className="p-[1.5px] rounded-[20px]"
              style={{ background: 'rgba(10,123,103,0.06)', boxShadow: '0 0 0 1px rgba(10,123,103,0.08)' }}
            >
              <div className="bg-white rounded-[18.5px] p-6 md:p-8">

                {/* Personal Info */}
                {active === 'personal' && (
                  <div className="flex flex-col gap-6">
                    <div>
                      <h2 className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px]">Personal Information</h2>
                      <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-1">Update your contact details and display name</p>
                    </div>
                    <div className="flex flex-col gap-4">
                      <PInput label="Full name" type="text" value={fullName} onChange={setFullName} placeholder="Ada Okonkwo" icon={<IUser />} />
                      <PInput label="Email address" type="email" value={email} placeholder={email} icon={<IMail />} disabled hint="Email cannot be changed for security reasons" />
                      <PInput label="Phone number" type="tel" value={phone} onChange={setPhone} placeholder="+234 800 000 0000" icon={<IPhone />} />
                    </div>
                    <div className="flex justify-end pt-2">
                      <SaveBtn label="Save changes" onClick={handleSave} />
                    </div>
                  </div>
                )}

                {/* Password */}
                {active === 'password' && (
                  <div className="flex flex-col gap-6">
                    <div>
                      <h2 className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px]">Change Password</h2>
                      <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-1">Keep your account secure with a strong password</p>
                    </div>
                    <div className="flex flex-col gap-4">
                      <PInput label="Current password" type={showCurrent ? 'text' : 'password'} value={currentPassword} onChange={setCurrentPassword} placeholder="Enter current password" icon={<ILock />}
                        trailing={
                          <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="text-[#9aab9f] hover:text-[#0a7b67] transition-colors p-1">
                            <IEye open={showCurrent} />
                          </button>
                        }
                      />
                      <PInput label="New password" type={showNew ? 'text' : 'password'} value={newPassword} onChange={setNewPassword} placeholder="Min. 8 characters" icon={<ILock />}
                        hint="Must be at least 8 characters"
                        trailing={
                          <button type="button" onClick={() => setShowNew(!showNew)} className="text-[#9aab9f] hover:text-[#0a7b67] transition-colors p-1">
                            <IEye open={showNew} />
                          </button>
                        }
                      />
                      <PInput label="Confirm new password" type="password" value={confirmPassword} onChange={setConfirmPassword} placeholder="Re-enter new password" icon={<ILock />} />
                    </div>
                    <div className="flex justify-end pt-2">
                      <SaveBtn label="Update password" onClick={handlePassword} disabled={!currentPassword || !newPassword || !confirmPassword} />
                    </div>
                  </div>
                )}

                {/* Preferences */}
                {active === 'preferences' && (
                  <div className="flex flex-col gap-6">
                    <div>
                      <h2 className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px]">Search Preferences</h2>
                      <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-1">Set your preferences for better property recommendations</p>
                    </div>
                    <div className="flex flex-col gap-4">
                      <PInput label="Annual budget" type="text" value={budget} onChange={setBudget} placeholder="e.g. ₦500k – ₦2M" icon={<IDollar />} />
                      <PInput label="Preferred locations" type="text" value={locations} onChange={setLocations} placeholder="Bodija, Dugbe, Challenge…" icon={<IPin />} hint="Separate multiple locations with commas" />

                      <div className="flex flex-col gap-2">
                        <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">Property types</label>
                        <div className="flex flex-wrap gap-2">
                          {propertyTypeOptions.map((type) => {
                            const sel = propertyTypes.includes(type);
                            return (
                              <button
                                key={type}
                                onClick={() => setPropertyTypes((p) => sel ? p.filter((t) => t !== type) : [...p, type])}
                                className="px-4 py-2 rounded-full font-['Geist:Medium',sans-serif] text-[12px] tracking-[-0.2px] transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                                style={{
                                  background: sel ? '#0a7b67' : 'rgba(10,123,103,0.06)',
                                  color: sel ? 'white' : '#6b7f78',
                                  boxShadow: sel ? 'none' : '0 0 0 1px rgba(10,123,103,0.12)',
                                }}
                              >
                                {type}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end pt-2">
                      <SaveBtn label="Save preferences" onClick={handleSave} />
                    </div>
                  </div>
                )}

                {/* Notifications */}
                {active === 'notifications' && (
                  <div className="flex flex-col gap-6">
                    <div>
                      <h2 className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px]">Notifications</h2>
                      <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-1">Choose how you receive updates from Homebase</p>
                    </div>
                    <div className="flex flex-col gap-3">
                      {[
                        { label: 'Email notifications', sub: 'Booking confirmations, messages and alerts', on: emailNotifs, toggle: () => setEmailNotifs(!emailNotifs) },
                        { label: 'SMS notifications', sub: 'Text messages for important updates', on: smsNotifs, toggle: () => setSmsNotifs(!smsNotifs) },
                        { label: 'Marketing emails', sub: 'Property recommendations and special offers', on: marketingEmails, toggle: () => setMarketingEmails(!marketingEmails) },
                      ].map(({ label, sub, on, toggle }) => (
                        <div
                          key={label}
                          className="flex items-center justify-between p-4 rounded-[14px]"
                          style={{ background: 'rgba(10,123,103,0.03)', border: '1px solid rgba(10,123,103,0.07)' }}
                        >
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

                {/* Security */}
                {active === 'security' && (
                  <div className="flex flex-col gap-6">
                    <div>
                      <h2 className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px]">Security & Privacy</h2>
                      <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px] mt-1">Control your account security and data</p>
                    </div>
                    <div className="flex flex-col gap-3">
                      {/* 2FA */}
                      <div
                        className="flex items-center justify-between p-4 rounded-[14px]"
                        style={{ background: 'rgba(10,123,103,0.03)', border: '1px solid rgba(10,123,103,0.07)' }}
                      >
                        <div>
                          <p className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">Two-factor authentication</p>
                          <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] mt-0.5">Add an extra layer of security to your account</p>
                        </div>
                        <button
                          className="font-['Geist:Medium',sans-serif] text-[12px] text-[#0a7b67] px-4 py-1.5 rounded-full transition-colors hover:bg-[#0a7b67]/10"
                          style={{ border: '1px solid rgba(10,123,103,0.2)' }}
                        >
                          Enable
                        </button>
                      </div>

                      {/* Login history */}
                      <div
                        className="flex items-center justify-between p-4 rounded-[14px]"
                        style={{ background: 'rgba(10,123,103,0.03)', border: '1px solid rgba(10,123,103,0.07)' }}
                      >
                        <div>
                          <p className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">Login history</p>
                          <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] tracking-[-0.3px] mt-0.5">View recent login activity</p>
                        </div>
                        <button className="flex items-center gap-1 font-['Geist:Medium',sans-serif] text-[12px] text-[#0a7b67] hover:text-[#025042] transition-colors">
                          View <IChev />
                        </button>
                      </div>

                      {/* Danger zone */}
                      <div
                        className="flex items-center justify-between p-4 rounded-[14px]"
                        style={{ background: 'rgba(220,38,38,0.04)', border: '1px solid rgba(220,38,38,0.15)' }}
                      >
                        <div>
                          <p className="font-['Geist:Medium',sans-serif] text-[14px] text-red-600 tracking-[-0.4px]">Delete account</p>
                          <p className="font-['Geist:Regular',sans-serif] text-[12px] text-red-400 tracking-[-0.3px] mt-0.5">Permanently delete all your data. This cannot be undone.</p>
                        </div>
                        <button
                          onClick={handleDelete}
                          className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[12px] text-white px-4 py-1.5 rounded-full transition-all duration-200 active:scale-95"
                          style={{ background: '#dc2626' }}
                        >
                          <ITrash />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
