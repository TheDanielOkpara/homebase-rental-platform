import { useNavigate } from 'react-router';

const CheckItem = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3">
    <span className="w-5 h-5 rounded-full bg-[#0a7b67]/20 flex items-center justify-center flex-shrink-0">
      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
        <path d="M1 4L3.5 6.5L9 1" stroke="#4DF0C7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </span>
    <span className="font-['Geist:Regular',sans-serif] text-[14px] text-white/85 tracking-[-0.3px]">{text}</span>
  </div>
);

export function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="w-full py-16 md:py-20 px-5 md:px-10">
      <div className="max-w-[1280px] mx-auto">

        {/* Outer bezel */}
        <div
          className="p-1.5 rounded-[28px] md:rounded-[32px] ring-1 ring-white/[0.06]"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          {/* Inner dark panel */}
          <div
            className="relative rounded-[calc(28px-6px)] md:rounded-[calc(32px-6px)] overflow-hidden"
            style={{ background: '#025042' }}
          >
            {/* Film grain overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.04] rounded-[inherit]"
              style={{
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
                backgroundSize: '200px 200px',
              }}
            />

            <div className="relative grid grid-cols-1 md:grid-cols-2">
              {/* Tenants panel */}
              <div className="p-8 md:p-12 flex flex-col gap-8">
                <div className="flex flex-col gap-5">
                  <span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#4DF0C7] tracking-[0.18em] uppercase">
                    For tenants
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-['Geist:Bold',sans-serif] text-[24px] md:text-[28px] text-white tracking-[-1.2px] leading-tight">
                      Find a place you can trust before you pay anything.
                    </h3>
                    <p className="font-['Geist:Regular',sans-serif] text-[14px] md:text-[15px] text-white/60 tracking-[-0.3px] leading-[1.65]">
                      Browse verified listings, apply for free, and only pay once accepted. Your money stays in escrow until you walk through the door.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <CheckItem text="No agent fees" />
                    <CheckItem text="Escrow-protected payments" />
                    <CheckItem text="Verified landlords only" />
                  </div>
                </div>

                {/* Button-in-button CTA */}
                <button
                  onClick={() => navigate('/search')}
                  className="group self-start flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] pl-5 pr-2 py-2.5 rounded-full ring-1 ring-white/20 hover:ring-white/35 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                >
                  <span>Find a home</span>
                  <span className="w-7 h-7 rounded-full bg-white/12 flex items-center justify-center group-hover:bg-white/20 group-hover:translate-x-0.5 transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
              </div>

              {/* Divider */}
              <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px" style={{ background: 'rgba(77,240,199,0.12)' }} />
              <div className="block md:hidden h-px mx-8" style={{ background: 'rgba(77,240,199,0.12)' }} />

              {/* Managers panel */}
              <div className="p-8 md:p-12 flex flex-col gap-8">
                <div className="flex flex-col gap-5">
                  <span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#4DF0C7] tracking-[0.18em] uppercase">
                    For property managers
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-['Geist:Bold',sans-serif] text-[24px] md:text-[28px] text-white tracking-[-1.2px] leading-tight">
                      Stop chasing tenants who can't or won't pay.
                    </h3>
                    <p className="font-['Geist:Regular',sans-serif] text-[14px] md:text-[15px] text-white/60 tracking-[-0.3px] leading-[1.65]">
                      Every tenant has passed identity verification. Review their profile before accepting. Payment goes into escrow the moment they're accepted.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <CheckItem text="Pre-screened, verified tenants" />
                    <CheckItem text="Guaranteed payment via escrow" />
                    <CheckItem text="Digital lease, zero paperwork" />
                  </div>
                </div>

                <button
                  onClick={() => navigate('/for-property-managers')}
                  className="group self-start flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] pl-5 pr-2 py-2.5 rounded-full ring-1 ring-white/20 hover:ring-white/35 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                >
                  <span>List a property</span>
                  <span className="w-7 h-7 rounded-full bg-white/12 flex items-center justify-center group-hover:bg-white/20 group-hover:translate-x-0.5 transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
