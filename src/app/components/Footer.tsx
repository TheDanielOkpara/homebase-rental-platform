import { useNavigate } from 'react-router';

export function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#0D1117] text-white pt-20 md:pt-24 pb-10 px-5 md:px-10">
      <div className="max-w-[1280px] mx-auto">

        {/* Top — brand + nav */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 md:gap-16 pb-16 border-b border-white/[0.07]">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <span
              className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0a7b67] tracking-[-0.6px] cursor-pointer"
              onClick={() => navigate('/')}
            >
              Homebase
            </span>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-white/45 tracking-[-0.3px] leading-[1.7] max-w-[240px]">
              Connecting people who need to rent with trusted, verified property managers across Nigeria.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3 mt-1">
              {['X', 'IG', 'FB'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-full ring-1 ring-white/12 hover:ring-white/25 flex items-center justify-center transition-all duration-200 hover:bg-white/5"
                  aria-label={s}
                >
                  <span className="font-['Geist:Medium',sans-serif] text-[10px] text-white/50 tracking-tight">{s}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-5">
            <h4 className="font-['Geist:Medium',sans-serif] text-[11px] text-white/30 tracking-[0.15em] uppercase">Company</h4>
            <ul className="flex flex-col gap-3">
              {['About us', 'How it works', 'Contact', 'Careers'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-['Geist:Regular',sans-serif] text-[14px] text-white/55 hover:text-white/90 transition-colors duration-200 tracking-[-0.3px]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Managers */}
          <div className="flex flex-col gap-5">
            <h4 className="font-['Geist:Medium',sans-serif] text-[11px] text-white/30 tracking-[0.15em] uppercase">Managers</h4>
            <ul className="flex flex-col gap-3">
              {['List a property', 'Pricing', 'Dashboard', 'Resources'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-['Geist:Regular',sans-serif] text-[14px] text-white/55 hover:text-white/90 transition-colors duration-200 tracking-[-0.3px]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-5">
            <h4 className="font-['Geist:Medium',sans-serif] text-[11px] text-white/30 tracking-[0.15em] uppercase">Legal</h4>
            <ul className="flex flex-col gap-3">
              {['Terms of service', 'Privacy policy', 'Cookie policy'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-['Geist:Regular',sans-serif] text-[14px] text-white/55 hover:text-white/90 transition-colors duration-200 tracking-[-0.3px]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-['Geist:Regular',sans-serif] text-[13px] text-white/30 tracking-[-0.2px]">
            © 2026 Homebase Technologies Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0a7b67]" style={{ boxShadow: '0 0 5px #0a7b67' }} />
            <span className="font-['Geist:Regular',sans-serif] text-[12px] text-white/25 tracking-[-0.2px]">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
