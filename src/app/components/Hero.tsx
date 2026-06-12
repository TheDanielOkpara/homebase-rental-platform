import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import imgHero from "figma:asset/bb9e5f7c8a37b15ca526a440b033c469bd206956.png";

export function Hero() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <section className="relative w-full" style={{ minHeight: '100dvh' }}>
      {/* Full-bleed image container */}
      <div className="relative w-full overflow-hidden" style={{ minHeight: '100dvh' }}>
        <img
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          src={imgHero}
        />

        {/* Atmospheric gradient — top light, bottom heavy */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(165deg, rgba(2,62,51,0.25) 0%, rgba(2,62,51,0.60) 40%, rgba(1,35,28,0.92) 100%)',
          }}
        />

        {/* Film-grain noise overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.045]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: '300px 300px',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center px-5 md:px-8 text-center" style={{ minHeight: '100dvh', paddingTop: 128, paddingBottom: 80 }}>

          {/* Eyebrow tag */}
          <div
            className="mb-7 md:mb-8 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(16px)', transitionDelay: '0ms' }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white/90 font-['Geist:Medium',sans-serif] text-[11px] tracking-[0.18em] uppercase px-4 py-2 rounded-full ring-1 ring-white/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4DF0C7] shrink-0" style={{ boxShadow: '0 0 6px #4DF0C7' }} />
              Nigeria's most trusted rental platform
            </span>
          </div>

          {/* Headline */}
          <div
            className="mb-5 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '80ms' }}
          >
            <h1
              className="font-['Geist:Black',sans-serif] font-black text-white leading-[0.93] tracking-[-2px] md:tracking-[-3.5px] lg:tracking-[-5px]"
              style={{ fontSize: 'clamp(44px, 9vw, 100px)' }}
            >
              Find a home
            </h1>
            <h1
              className="font-['Geist:Black',sans-serif] font-black text-white leading-[0.93] tracking-[-2px] md:tracking-[-3.5px] lg:tracking-[-5px]"
              style={{ fontSize: 'clamp(44px, 9vw, 100px)' }}
            >
              you can{' '}
              <em
                className="not-italic"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: 'italic',
                  color: '#4DF0C7',
                }}
              >
                actually
              </em>{' '}
              trust.
            </h1>
          </div>

          {/* Subtitle */}
          <p
            className="max-w-[460px] font-['Geist:Regular',sans-serif] text-[15px] md:text-[17px] text-white/65 tracking-[-0.4px] leading-[1.65] mb-10 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '140ms' }}
          >
            Every listing verified. Every payment in escrow until you confirm move-in. No fraud, no stress.
          </p>

          {/* Double-bezel search */}
          <div
            className="w-full max-w-[580px] mb-8 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(24px)', transitionDelay: '200ms' }}
          >
            {/* Outer shell */}
            <div
              className="p-1.5 rounded-full ring-1 ring-white/20 backdrop-blur-md"
              style={{ background: 'rgba(255,255,255,0.10)', boxShadow: '0 4px 32px rgba(0,0,0,0.24)' }}
            >
              {/* Inner core */}
              <form
                onSubmit={handleSearch}
                className="flex items-center bg-white rounded-full overflow-hidden"
                style={{ boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.07)' }}
              >
                <div className="flex items-center flex-1 px-5 py-3.5 gap-3 min-w-0">
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" className="text-[#B0B7C3] flex-shrink-0">
                    <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M11 11L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by area, type, or budget…"
                    className="flex-1 min-w-0 font-['Geist:Regular',sans-serif] text-[14px] md:text-[15px] text-[#0D1117] placeholder:text-[#B0B7C3] tracking-[-0.4px] outline-none bg-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="group flex items-center gap-2 bg-[#0a7b67] hover:bg-[#085f4f] text-white font-['Geist:Medium',sans-serif] text-[13px] md:text-[14px] tracking-[-0.3px] pl-5 pr-2 py-2.5 m-1 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95 whitespace-nowrap flex-shrink-0"
                >
                  <span>Search</span>
                  <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/22 group-hover:translate-x-0.5 transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
              </form>
            </div>
          </div>

          {/* Trust pills */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 md:gap-3 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(16px)', transitionDelay: '280ms' }}
          >
            {[
              'Verified landlords',
              'Zero agent fees',
              'Escrow-protected payments',
              'Move in, then confirm',
            ].map((text) => (
              <span
                key={text}
                className="inline-flex items-center gap-2 text-white/75 font-['Geist:Regular',sans-serif] text-[12px] tracking-[-0.2px] px-4 py-2 rounded-full ring-1 ring-white/15"
                style={{ background: 'rgba(255,255,255,0.07)' }}
              >
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 4L3 5.5L6.5 2" stroke="#4DF0C7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {text}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-700"
          style={{ opacity: mounted ? 0.4 : 0, transitionDelay: '500ms' }}
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-white/60" />
        </div>
      </div>
    </section>
  );
}
