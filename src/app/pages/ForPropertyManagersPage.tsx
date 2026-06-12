import { useNavigate } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import imgContainer from "figma:asset/e93d12ea148e6f48ba8f907abe438324818d15c3.png";
import imgContainer1 from "figma:asset/6aaa9f6cf78029c90e0b40150301dd58e6b1debd.png";
import imgContainer2 from "figma:asset/c121ab621508690e0678114c06f1db7b45f4157d.png";

const stats = [
  { value: '2,400+', label: 'Active tenants' },
  { value: '98%', label: 'Payment success rate' },
  { value: '14 days', label: 'Avg. time to fill a vacancy' },
  { value: '₦0', label: 'Agent commission fee' },
];

const features = [
  {
    tag: '01 · INCOME',
    title: 'Guaranteed payment via escrow',
    desc: 'Every tenant pays into escrow the moment they\'re accepted. The money is secured before they even pick up the keys. You never chase a payment again.',
    highlight: 'Guaranteed',
  },
  {
    tag: '02 · TENANTS',
    title: 'Pre-screened, verified tenants only',
    desc: 'Every applicant has passed BVN verification, identity checks, and employer validation before they ever appear in your inbox. You choose from vetted candidates.',
    highlight: 'Vetted',
  },
  {
    tag: '03 · ADMIN',
    title: 'Digital lease, zero paperwork',
    desc: 'Sign-off on leases digitally. Track payment schedules, communicate with tenants, and manage your entire portfolio from one dashboard.',
    highlight: 'Digital',
  },
];

const testimonials = [
  {
    name: 'Funmilayo A.',
    role: 'Property manager · Ibadan',
    avatar: 'F',
    quote: 'I used to spend weeks finding tenants and months chasing rent. With Homebase, my properties fill in under two weeks and I\'ve not had a single late payment in a year.',
    properties: 6,
  },
  {
    name: 'Tunde B.',
    role: 'Estate manager · Bodija',
    avatar: 'T',
    quote: 'The escrow system is the best thing that\'s happened to property management in Nigeria. My tenants actually trust the process, which makes everything smoother.',
    properties: 12,
  },
  {
    name: 'Kemi O.',
    role: 'Independent landlord · GRA',
    avatar: 'K',
    quote: 'I list once, get verified applicants automatically, and confirm via the app. What used to take 3 agents and 6 weeks now takes me an afternoon.',
    properties: 3,
  },
];

export function ForPropertyManagersPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7F6F3]">
      <Header />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="pt-36 pb-20 md:pb-28 px-5 md:px-10 relative overflow-hidden">
        {/* Subtle bg accent */}
        <div className="absolute top-0 right-0 w-[600px] h-[500px] pointer-events-none" style={{ background: 'radial-gradient(ellipse at 100% 0%, rgba(10,123,103,0.07) 0%, transparent 60%)' }}/>

        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end gap-12 lg:gap-20">
            {/* Left */}
            <div className="flex-1 max-w-[620px]">
              <span className="inline-flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.18em] uppercase mb-5">
                <span className="w-4 h-px bg-[#0a7b67]"/>
                For property managers
              </span>
              <h1 className="font-['Geist:Bold',sans-serif] text-[44px] md:text-[64px] text-[#0D1117] tracking-[-2.5px] md:tracking-[-3.5px] leading-[1.02] mb-6">
                List once.{' '}
                <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#0a7b67' }}>Get paid.</em>
                <br />No agents. No chasing.
              </h1>
              <p className="font-['Geist:Regular',sans-serif] text-[16px] md:text-[18px] text-[#374151] tracking-[-0.5px] leading-[1.7] max-w-[480px] mb-8">
                Homebase connects you with pre-verified tenants and holds their rent in escrow from day one. You get paid when they move in — not when they feel like it.
              </p>
              <div className="flex flex-col sm:flex-row items-start gap-3">
                <button
                  onClick={() => navigate('/manager/auth')}
                  className="group flex items-center gap-2 pl-6 pr-2 py-3 rounded-full bg-[#0a7b67] hover:bg-[#025042] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
                >
                  <span className="font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.3px]">List your property</span>
                  <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/25 group-hover:translate-x-0.5 transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </button>
                <button
                  onClick={() => navigate('/manager/auth')}
                  className="flex items-center gap-2 px-6 py-3 rounded-full ring-1 ring-black/[0.10] bg-white hover:ring-black/20 font-['Geist:Medium',sans-serif] text-[14px] text-[#374151] tracking-[-0.3px] transition-all active:scale-[0.98]"
                >
                  Sign in to dashboard
                </button>
              </div>
            </div>
            {/* Right — property images stacked */}
            <div className="relative flex-shrink-0 w-full max-w-[480px] lg:w-[420px] xl:w-[480px]">
              <div className="p-1.5 rounded-[24px] ring-1 ring-black/[0.07]" style={{ background: 'rgba(0,0,0,0.02)' }}>
                <div className="rounded-[calc(24px-6px)] overflow-hidden grid grid-cols-2 grid-rows-2 gap-1.5 h-[320px] md:h-[380px]">
                  <div className="row-span-2 overflow-hidden"><img src={imgContainer} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"/></div>
                  <div className="overflow-hidden"><img src={imgContainer1} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"/></div>
                  <div className="overflow-hidden"><img src={imgContainer2} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"/></div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.label} className="p-1.5 rounded-[18px] ring-1 ring-black/[0.06]" style={{ background: 'rgba(0,0,0,0.02)' }}>
                <div className="bg-white rounded-[calc(18px-6px)] px-5 py-4">
                  <p className="font-['Geist:Bold',sans-serif] text-[28px] md:text-[32px] text-[#0a7b67] tracking-[-1.5px] leading-tight">{s.value}</p>
                  <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6d7179] tracking-[-0.3px] mt-0.5">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────── */}
      <section className="w-full bg-[#042E24] py-20 md:py-28 px-5 md:px-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] pointer-events-none" style={{ background: 'radial-gradient(ellipse at 100% 0%, rgba(77,240,199,0.08) 0%, transparent 60%)' }}/>
        <div className="absolute bottom-0 left-0 w-[400px] h-[300px] pointer-events-none" style={{ background: 'radial-gradient(ellipse at 0% 100%, rgba(10,123,103,0.12) 0%, transparent 65%)' }}/>
        <div className="max-w-[1280px] mx-auto relative">
          <div className="mb-14 md:mb-16 max-w-[560px]">
            <span className="inline-flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] text-[#4DF0C7] tracking-[0.18em] uppercase mb-4">
              <span className="w-4 h-px bg-[#4DF0C7]"/>
              How it works for you
            </span>
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] md:text-[48px] text-white tracking-[-2px] md:tracking-[-3px] leading-[1.05]">
              Built for managers who are{' '}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#4DF0C7' }}>done waiting.</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <div key={f.tag} className="p-[1.5px] rounded-[26px] ring-1 ring-white/[0.07]" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="h-full bg-[#053B31]/80 rounded-[calc(26px-1.5px)] p-7 md:p-8 flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#4DF0C7]/10 ring-1 ring-[#4DF0C7]/20">
                      <span className="font-['Geist:Medium',sans-serif] text-[10px] text-[#4DF0C7] tracking-[0.12em] uppercase">{f.tag}</span>
                    </span>
                    <span className="font-['Geist:Bold',sans-serif] text-[11px] text-[#4DF0C7] tracking-[0.08em] uppercase bg-[#4DF0C7]/10 px-2.5 py-1 rounded-full">{f.highlight}</span>
                  </div>
                  <div className="h-px bg-white/[0.06]"/>
                  <div className="flex flex-col gap-3 flex-1">
                    <h3 className="font-['Geist:Bold',sans-serif] text-[20px] md:text-[22px] text-white tracking-[-0.8px] leading-tight">{f.title}</h3>
                    <p className="font-['Geist:Regular',sans-serif] text-[14px] md:text-[15px] text-white/45 tracking-[-0.3px] leading-[1.7]">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <section className="py-20 md:py-28 px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="mb-12 md:mb-14">
            <span className="inline-flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.18em] uppercase mb-4">
              <span className="w-4 h-px bg-[#0a7b67]"/>
              Manager stories
            </span>
            <h2 className="font-['Geist:Bold',sans-serif] text-[32px] md:text-[44px] text-[#0D1117] tracking-[-2px] md:tracking-[-2.5px] leading-[1.05] max-w-[560px]">
              Managers who switched and never{' '}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#0a7b67' }}>looked back.</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map(t => (
              <div key={t.name} className="p-1.5 rounded-[22px] ring-1 ring-black/[0.07]" style={{ background: 'rgba(0,0,0,0.02)' }}>
                <div className="bg-white rounded-[calc(22px-6px)] p-6 md:p-7 h-full flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#0a7b67] flex items-center justify-center flex-shrink-0">
                      <span className="font-['Geist:Bold',sans-serif] text-[15px] text-white">{t.avatar}</span>
                    </div>
                    <div>
                      <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">{t.name}</p>
                      <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6d7179] tracking-[-0.3px]">{t.role}</p>
                    </div>
                    <span className="ml-auto font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] bg-[#0a7b67]/10 px-2.5 py-1 rounded-full tracking-[-0.2px]">
                      {t.properties} properties
                    </span>
                  </div>
                  <div className="h-px bg-black/[0.06]"/>
                  <p className="font-['Geist:Regular',sans-serif] text-[14px] md:text-[15px] text-[#374151] tracking-[-0.3px] leading-[1.75] flex-1">
                    "{t.quote}"
                  </p>
                  {/* Star rating */}
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} width="13" height="13" viewBox="0 0 13 13" fill="#F59E0B"><path d="M6.5 1l1.545 3.13L11.5 4.635l-2.5 2.435.59 3.43L6.5 8.875l-3.09 1.625.59-3.43L1.5 4.635l3.455-.505L6.5 1z"/></svg>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────── */}
      <section className="px-5 md:px-10 pb-20 md:pb-28">
        <div className="max-w-[1280px] mx-auto">
          <div className="p-1.5 rounded-[28px] md:rounded-[32px] ring-1 ring-white/[0.06]" style={{ background: 'rgba(255,255,255,0.04)' }}>
            <div className="relative rounded-[calc(28px-6px)] md:rounded-[calc(32px-6px)] overflow-hidden bg-[#025042] px-8 md:px-16 py-14 md:py-20">
              {/* Film grain */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: '200px 200px' }}/>
              <div className="relative flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
                <div className="max-w-[560px]">
                  <span className="inline-flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] text-[#4DF0C7] tracking-[0.18em] uppercase mb-4">
                    <span className="w-4 h-px bg-[#4DF0C7]"/>
                    Get started today
                  </span>
                  <h2 className="font-['Geist:Bold',sans-serif] text-[32px] md:text-[48px] text-white tracking-[-2px] md:tracking-[-2.5px] leading-[1.05] mb-4">
                    Your first listing is free.{' '}
                    <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#4DF0C7' }}>Always.</em>
                  </h2>
                  <p className="font-['Geist:Regular',sans-serif] text-[15px] text-white/50 tracking-[-0.4px] leading-[1.7]">
                    No setup fees. No subscription. Homebase earns only when you earn — a small success fee on completed bookings.
                  </p>
                </div>
                <button
                  onClick={() => navigate('/manager/auth')}
                  className="group flex items-center gap-2 pl-6 pr-2 py-3 rounded-full bg-white hover:bg-[#F7F6F3] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] flex-shrink-0"
                >
                  <span className="font-['Geist:Bold',sans-serif] text-[14px] text-[#025042] tracking-[-0.3px]">Start listing for free</span>
                  <span className="w-8 h-8 rounded-full bg-[#0a7b67]/15 flex items-center justify-center group-hover:bg-[#0a7b67]/25 group-hover:translate-x-0.5 transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="#025042" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
