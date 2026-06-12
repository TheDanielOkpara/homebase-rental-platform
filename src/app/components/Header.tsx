import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Heart, Calendar, HelpCircle, LogOut, User, Search } from 'lucide-react';
import { LoginModal } from './LoginModal';
import { ProfileCompletionModal } from './ProfileCompletionModal';
import { useUser } from '../context/UserContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const { isLoggedIn, userProfile, savedProperties, logout, completeProfile } = useUser();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [dropdownOpen]);

  const handleLogout = () => { logout(); setDropdownOpen(false); navigate('/'); };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? 'shadow-[0_8px_40px_rgba(0,0,0,0.13)]'
            : 'shadow-[0_2px_16px_rgba(0,0,0,0.06)]'
        }`}
        style={{ width: 'calc(100vw - 32px)', maxWidth: 700 }}
      >
        <div className="relative flex items-center gap-2 px-3 h-14 bg-white/92 backdrop-blur-2xl rounded-full ring-1 ring-black/[0.07]">

          {/* Logo */}
          <Link
            to="/"
            className="font-['Geist:Bold',sans-serif] text-[15px] text-[#0a7b67] tracking-[-0.5px] whitespace-nowrap flex-shrink-0 px-2"
          >
            Homebase
          </Link>

          {/* Center search — non-homepage only */}
          {!isHomePage && (
            <form
              onSubmit={handleSearch}
              className="hidden md:flex items-center bg-[#F3F4F6] hover:bg-[#EDEEF1] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0a7b67]/25 rounded-full px-3.5 py-2 gap-2 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] flex-1"
            >
              <Search size={14} className="text-[#9CA3AF] flex-shrink-0" strokeWidth={1.5} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search properties…"
                className="flex-1 min-w-0 bg-transparent font-['Geist:Regular',sans-serif] text-[13px] text-[#0D1117] placeholder:text-[#9CA3AF] tracking-[-0.3px] outline-none"
              />
            </form>
          )}

          {isHomePage && <div className="flex-1" />}

          {/* Divider */}
          <div className="hidden md:block h-4 w-px bg-black/8 flex-shrink-0 mx-1" />

          {/* Actions */}
          {isLoggedIn ? (
            <div className="flex items-center gap-1">
              <button
                onClick={() => navigate('/saved-properties')}
                className="relative p-2.5 hover:bg-black/5 rounded-full transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95"
                aria-label="Saved properties"
              >
                <Heart size={16} className="text-[#374151]" strokeWidth={1.5} />
                {savedProperties.length > 0 && (
                  <span className="absolute top-1 right-1 bg-[#0a7b67] text-white text-[9px] font-['Geist:Bold',sans-serif] min-w-[15px] h-[15px] rounded-full flex items-center justify-center leading-none px-0.5">
                    {savedProperties.length}
                  </span>
                )}
              </button>

              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 h-9 pl-2.5 pr-3 rounded-full bg-[#F3F4F6] hover:bg-[#EDEEF1] transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95"
                >
                  <div className="w-5 h-5 rounded-full bg-[#0a7b67]/12 flex items-center justify-center flex-shrink-0">
                    <User size={12} className="text-[#0a7b67]" strokeWidth={2} />
                  </div>
                  <span className="hidden md:block font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.3px] whitespace-nowrap">
                    {userProfile?.fullName?.split(' ')[0] || 'Account'}
                  </span>
                  <svg
                    width="10" height="6" viewBox="0 0 10 6" fill="none"
                    className={`text-[#9CA3AF] transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                  >
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-[calc(100%+10px)] w-[228px] bg-white rounded-[20px] shadow-[0_8px_40px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.04)] py-2 z-50">
                    <div className="px-4 py-3">
                      <p className="font-['Geist:Semibold',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px]">{userProfile?.fullName || 'User'}</p>
                      <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#9CA3AF] tracking-[-0.2px] mt-0.5 truncate">{userProfile?.email || ''}</p>
                    </div>
                    <div className="h-px bg-[#F3F4F6] mx-3 mb-1" />
                    {([
                      { icon: Calendar, label: 'My Property', path: '/bookings' },
                      { icon: Heart, label: 'Saved', path: '/saved-properties', count: savedProperties.length },
                      { icon: User, label: 'Settings', path: '/settings' },
                      { icon: HelpCircle, label: 'Help', path: '#' },
                    ] as const).map(({ icon: Icon, label, path, count }) => (
                      <button
                        key={label}
                        onClick={() => { navigate(path as string); setDropdownOpen(false); }}
                        className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-[#F7F8F9] transition-colors text-left group"
                      >
                        <Icon size={14} className="text-[#B0B7C3] group-hover:text-[#0a7b67] transition-colors" strokeWidth={1.5} />
                        <span className="font-['Geist:Regular',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.3px] flex-1">{label}</span>
                        {count && count > 0 ? (
                          <span className="text-[11px] font-['Geist:Semibold',sans-serif] text-[#0a7b67] bg-[#E8FAF7] px-2 py-0.5 rounded-full">{count}</span>
                        ) : null}
                      </button>
                    ))}
                    <div className="h-px bg-[#F3F4F6] mx-3 mt-1 mb-1" />
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-red-50 transition-colors text-left group"
                    >
                      <LogOut size={14} className="text-[#B0B7C3] group-hover:text-red-400 transition-colors" strokeWidth={1.5} />
                      <span className="font-['Geist:Regular',sans-serif] text-[13px] text-[#374151] group-hover:text-red-500 tracking-[-0.3px] transition-colors">Sign out</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => navigate('/for-property-managers')}
                className="hidden md:block font-['Geist:Regular',sans-serif] text-[13px] text-[#5A6270] hover:text-[#0D1117] tracking-[-0.3px] px-3 py-2 rounded-full hover:bg-black/5 transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] whitespace-nowrap"
              >
                For managers
              </button>
              <button
                onClick={() => setLoginModalOpen(true)}
                className="group flex items-center gap-2 bg-[#0a7b67] hover:bg-[#085f4f] text-white font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px] pl-4 pr-2 py-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95 flex-shrink-0"
              >
                <span>Get started</span>
                <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/22 group-hover:translate-x-0.5 transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 8L8 2M8 2H3.5M8 2V6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
            </div>
          )}

          {/* Hamburger morph */}
          <button
            className="md:hidden relative w-8 h-8 flex items-center justify-center ml-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`absolute block w-[18px] h-[1.5px] bg-[#0D1117] rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] origin-center ${mobileMenuOpen ? 'rotate-45' : '-translate-y-[4px]'}`} />
            <span className={`absolute block w-[18px] h-[1.5px] bg-[#0D1117] rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] origin-center ${mobileMenuOpen ? '-rotate-45' : 'translate-y-[4px]'}`} />
          </button>
        </div>
      </header>

      {/* Mobile slide-down menu */}
      <div
        className={`fixed top-[88px] left-4 right-4 z-[99] transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          mobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="bg-white rounded-[22px] shadow-[0_16px_60px_rgba(0,0,0,0.14),0_0_0_1px_rgba(0,0,0,0.05)] overflow-hidden">
          {!isHomePage && (
            <div className="p-3 border-b border-[#F3F4F6]">
              <form onSubmit={handleSearch} className="flex items-center bg-[#F3F4F6] rounded-full px-4 py-2.5 gap-2">
                <Search size={14} className="text-[#9CA3AF]" strokeWidth={1.5} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search properties…"
                  className="flex-1 bg-transparent font-['Geist:Regular',sans-serif] text-[13px] outline-none text-[#0D1117] placeholder:text-[#9CA3AF]"
                />
              </form>
            </div>
          )}
          {isLoggedIn && (
            <div className="px-5 py-4 border-b border-[#F3F4F6]">
              <p className="font-['Geist:Semibold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">{userProfile?.fullName || 'User'}</p>
              <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#9CA3AF] mt-0.5 truncate">{userProfile?.email}</p>
            </div>
          )}
          <div className="p-3">
            {isLoggedIn ? (
              <>
                {[
                  { icon: Calendar, label: 'My Property', path: '/bookings' },
                  { icon: Heart, label: 'Saved Properties', path: '/saved-properties' },
                  { icon: User, label: 'Profile Settings', path: '/settings' },
                  { icon: HelpCircle, label: 'Help & Support', path: '#' },
                ].map(({ icon: Icon, label, path }) => (
                  <button
                    key={label}
                    onClick={() => { navigate(path); setMobileMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-[#F7F8F9] transition-colors text-left"
                  >
                    <Icon size={17} className="text-[#B0B7C3]" strokeWidth={1.5} />
                    <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px]">{label}</span>
                  </button>
                ))}
                <div className="h-px bg-[#F3F4F6] my-2" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-red-50 transition-colors text-left"
                >
                  <LogOut size={17} className="text-[#B0B7C3]" strokeWidth={1.5} />
                  <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#374151] tracking-[-0.3px]">Sign out</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => { navigate('/for-property-managers'); setMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center px-4 py-3 rounded-xl border border-black/[0.08] font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] mb-2 transition-colors hover:bg-[#F7F8F9]"
                >
                  For Property Managers
                </button>
                <button
                  onClick={() => { setLoginModalOpen(true); setMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center px-4 py-3 rounded-xl bg-[#0a7b67] font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.3px] hover:bg-[#085f4f] transition-colors"
                >
                  Get started
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[98] md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={() => { setLoginModalOpen(false); setProfileModalOpen(true); }}
      />
      <ProfileCompletionModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        email={userProfile?.email || ''}
        onComplete={(profile) => { completeProfile(profile); setProfileModalOpen(false); }}
      />
    </>
  );
}
