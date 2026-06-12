import { useState } from 'react';
import { useNavigate } from 'react-router';

// ── Inline SVG atoms ──────────────────────────────────────────────────────────
const IconMail = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.25"/>
    <path d="M1.5 5.5L8 9.5L14.5 5.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
  </svg>
);
const IconLock = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.25"/>
    <path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
    <circle cx="8" cy="10.5" r="1" fill="currentColor"/>
  </svg>
);
const IconUser = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.25"/>
    <path d="M2.5 13.5C2.5 11.015 5.015 9 8 9s5.5 2.015 5.5 4.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
  </svg>
);
const IconPhone = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="4" y="1.5" width="8" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.25"/>
    <circle cx="8" cy="12.5" r="0.75" fill="currentColor"/>
    <path d="M6.5 3.5h3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
  </svg>
);
const IconEye = ({ open }: { open: boolean }) => open ? (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M1.5 8C1.5 8 4 3.5 8 3.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" stroke="currentColor" strokeWidth="1.25"/>
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.25"/>
  </svg>
) : (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M1.5 8C1.5 8 4 3.5 8 3.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z" stroke="currentColor" strokeWidth="1.25"/>
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.25"/>
    <path d="M2 14L14 2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
  </svg>
);
const IconArrow = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconCheck = () => (
  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
    <path d="M1 4L3.5 6.5L9 1" stroke="#4DF0C7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconBack = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M9 11L5 7L9 3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ── Stat item ─────────────────────────────────────────────────────────────────
const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col gap-0.5">
    <span
      className="font-['Geist:Bold',sans-serif] text-[28px] text-white tracking-[-1.5px]"
      style={{ fontFeatureSettings: '"tnum"' }}
    >
      {value}
    </span>
    <span className="font-['Geist:Regular',sans-serif] text-[12px] text-white/50 tracking-[-0.2px]">
      {label}
    </span>
  </div>
);

// ── Benefit row ───────────────────────────────────────────────────────────────
const Benefit = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3">
    <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(77,240,199,0.15)' }}>
      <IconCheck />
    </span>
    <span className="font-['Geist:Regular',sans-serif] text-[14px] text-white/80 tracking-[-0.3px]">{text}</span>
  </div>
);

// ── Premium input ─────────────────────────────────────────────────────────────
function InputField({
  label,
  type,
  value,
  onChange,
  placeholder,
  icon,
  trailing,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  icon: React.ReactNode;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">
        {label}
      </label>
      {/* Double-bezel input */}
      <div
        className="p-[1.5px] rounded-[14px]"
        style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}
      >
        <div className="relative rounded-[12.5px] overflow-hidden bg-white">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9aab9f] pointer-events-none">
            {icon}
          </span>
          <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-10 pr-10 py-3.5 bg-transparent font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] outline-none placeholder:text-[#b5c0bb] transition-all duration-200"
            style={{ caretColor: '#0a7b67' }}
          />
          {trailing && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2">{trailing}</span>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export function PropertyManagerAuthPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/manager/onboarding');
  };

  return (
    <div className="min-h-screen flex bg-[#F7F6F3]">

      {/* ── LEFT PANEL ────────────────────────────────────────────────── */}
      <div
        className="hidden lg:flex lg:w-[52%] xl:w-[48%] relative flex-col justify-between overflow-hidden"
        style={{ background: '#042E24' }}
      >
        {/* Radial glow top-right */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at 80% 10%, rgba(77,240,199,0.08) 0%, transparent 60%)' }}
        />
        {/* Radial glow bottom-left */}
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at 20% 90%, rgba(10,123,103,0.15) 0%, transparent 60%)' }}
        />
        {/* Film grain */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: '200px 200px',
          }}
        />

        <div className="relative z-10 flex flex-col gap-0 h-full p-12 xl:p-16">
          {/* Logo */}
          <div
            onClick={() => navigate('/')}
            className="cursor-pointer self-start font-['Geist:Bold',sans-serif] text-[22px] text-white tracking-[-0.8px] mb-auto"
          >
            homebase
          </div>

          {/* Middle content */}
          <div className="flex flex-col gap-10 mt-auto mb-auto py-12">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="w-4 h-px bg-[#4DF0C7]" />
              <span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#4DF0C7] tracking-[0.15em] uppercase">
                For Property Managers
              </span>
            </div>

            {/* Headline */}
            <div className="flex flex-col gap-4">
              <h1 className="font-['Geist:Bold',sans-serif] text-[46px] xl:text-[52px] text-white tracking-[-2.5px] leading-[1.05]">
                Manage smarter.
                <br />
                <em className="font-['Instrument_Serif',serif] font-normal italic text-[#4DF0C7]">
                  Earn more.
                </em>
              </h1>
              <p className="font-['Geist:Regular',sans-serif] text-[15px] text-white/60 tracking-[-0.4px] leading-[1.7] max-w-[380px]">
                500+ property managers in Nigeria use Homebase to fill vacancies faster, eliminate agent fees, and collect rent on time — every time.
              </p>
            </div>

            {/* Benefits */}
            <div className="flex flex-col gap-3">
              <Benefit text="Pre-verified tenants — no unqualified applicants" />
              <Benefit text="Escrow-protected payments, released on move-in" />
              <Benefit text="Digital lease, zero paperwork, zero agents" />
            </div>
          </div>

          {/* Stats bar */}
          <div
            className="relative rounded-[20px] overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.04)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.07)' }}
          >
            <div className="grid grid-cols-3 divide-x divide-white/[0.07] px-2">
              {[
                { value: '₦3.2M', label: 'Avg. annual revenue' },
                { value: '97%', label: 'On-time payments' },
                { value: '500+', label: 'Active managers' },
              ].map((s) => (
                <div key={s.label} className="px-6 py-5">
                  <Stat value={s.value} label={s.label} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ───────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-10 lg:p-12 xl:p-16 min-h-screen">
        <div className="w-full max-w-[420px]">

          {/* Mobile logo */}
          <div
            className="lg:hidden mb-8 cursor-pointer font-['Geist:Bold',sans-serif] text-[22px] text-[#0D1117] tracking-[-0.8px]"
            onClick={() => navigate('/')}
          >
            homebase
          </div>

          {/* Back link */}
          <button
            onClick={() => navigate('/for-property-managers')}
            className="flex items-center gap-1.5 font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] hover:text-[#0a7b67] tracking-[-0.3px] transition-colors duration-200 mb-8 group"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]">
              <IconBack />
            </span>
            Back to managers page
          </button>

          {/* Heading */}
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] text-[#0D1117] tracking-[-1.5px] leading-tight">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6b7f78] tracking-[-0.3px] leading-[1.6]">
              {isLogin
                ? 'Sign in to manage your properties on Homebase.'
                : 'Start listing and earning with Homebase today.'}
            </p>
          </div>

          {/* Toggle tabs */}
          <div
            className="p-[3px] rounded-full mb-8 flex"
            style={{ background: 'rgba(10,123,103,0.07)', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.04)' }}
          >
            {(['Sign in', 'Sign up'] as const).map((label, i) => {
              const active = (i === 0) === isLogin;
              return (
                <button
                  key={label}
                  onClick={() => setIsLogin(i === 0)}
                  className="flex-1 py-2.5 rounded-full font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  style={{
                    background: active ? 'white' : 'transparent',
                    color: active ? '#0a7b67' : '#6b7f78',
                    boxShadow: active ? '0 1px 4px rgba(0,0,0,0.08), 0 0 0 1px rgba(10,123,103,0.1)' : 'none',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {!isLogin && (
              <InputField
                label="Full Name"
                type="text"
                value={formData.fullName}
                onChange={(v) => setFormData({ ...formData, fullName: v })}
                placeholder="Ada Okonkwo"
                icon={<IconUser />}
              />
            )}

            <InputField
              label="Email address"
              type="email"
              value={formData.email}
              onChange={(v) => setFormData({ ...formData, email: v })}
              placeholder="you@example.com"
              icon={<IconMail />}
            />

            {!isLogin && (
              <InputField
                label="Phone number"
                type="tel"
                value={formData.phone}
                onChange={(v) => setFormData({ ...formData, phone: v })}
                placeholder="+234 800 000 0000"
                icon={<IconPhone />}
              />
            )}

            <InputField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(v) => setFormData({ ...formData, password: v })}
              placeholder="Min. 8 characters"
              icon={<IconLock />}
              trailing={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#9aab9f] hover:text-[#0a7b67] transition-colors duration-150 p-1"
                >
                  <IconEye open={showPassword} />
                </button>
              }
            />

            {!isLogin && (
              <InputField
                label="Confirm password"
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(v) => setFormData({ ...formData, confirmPassword: v })}
                placeholder="Re-enter your password"
                icon={<IconLock />}
              />
            )}

            {isLogin && (
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <span
                    className="w-4 h-4 rounded flex items-center justify-center border"
                    style={{ borderColor: 'rgba(10,123,103,0.25)' }}
                  >
                    <input type="checkbox" className="sr-only" />
                  </span>
                  <span className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px]">
                    Remember me
                  </span>
                </label>
                <button
                  type="button"
                  className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0a7b67] hover:text-[#025042] tracking-[-0.3px] transition-colors duration-200"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit — button-in-button */}
            <button
              type="submit"
              className="group mt-2 w-full flex items-center justify-between pl-6 pr-2 py-2 rounded-full font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.3px] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
              style={{ background: '#0a7b67' }}
            >
              <span>{isLogin ? 'Sign in to dashboard' : 'Create my account'}</span>
              <span
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 group-hover:translate-x-0.5 transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                style={{ background: 'rgba(255,255,255,0.18)' }}
              >
                <IconArrow />
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: 'rgba(10,123,103,0.1)' }} />
            <span className="font-['Geist:Regular',sans-serif] text-[12px] text-[#9aab9f] tracking-[-0.2px]">
              or continue with
            </span>
            <div className="flex-1 h-px" style={{ background: 'rgba(10,123,103,0.1)' }} />
          </div>

          {/* Google SSO */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-full font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px] ring-1 ring-black/[0.08] hover:ring-[#0a7b67]/30 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
            style={{ background: 'white' }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
              <path d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {/* Toggle sign in / sign up */}
          <p className="mt-6 text-center font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px]">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-['Geist:Medium',sans-serif] text-[#0a7b67] hover:text-[#025042] transition-colors duration-200"
            >
              {isLogin ? 'Sign up free' : 'Sign in'}
            </button>
          </p>

          {/* Terms */}
          {!isLogin && (
            <p className="mt-5 text-center font-['Geist:Regular',sans-serif] text-[12px] text-[#9aab9f] tracking-[-0.2px] leading-[1.6]">
              By signing up you agree to our{' '}
              <button className="text-[#0a7b67] hover:text-[#025042] transition-colors">Terms</button>
              {' '}and{' '}
              <button className="text-[#0a7b67] hover:text-[#025042] transition-colors">Privacy Policy</button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
