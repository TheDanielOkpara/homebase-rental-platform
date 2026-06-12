import { useNavigate } from 'react-router';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PropertyCard } from '../components/PropertyCard';
import { useUser } from '../context/UserContext';
import { propertiesData } from '../data/properties';

export function SavedPropertiesPage() {
  const navigate = useNavigate();
  const { savedProperties, isLoggedIn } = useUser();

  if (!isLoggedIn) {
    navigate('/');
    return null;
  }

  const saved = propertiesData.filter(p => savedProperties.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F7F6F3] flex flex-col">
      <Header />

      <div className="pt-28 flex-1">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 pb-20">

          {/* Header */}
          <div className="mb-10">
            <span className="inline-flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase mb-3">
              <span className="w-4 h-px bg-[#0a7b67]" />
              Your collection
            </span>
            <h1 className="font-['Geist:Bold',sans-serif] text-[32px] md:text-[44px] text-[#0D1117] tracking-[-2px] md:tracking-[-2.5px] leading-[1.05]">
              Saved properties
            </h1>
            {saved.length > 0 && (
              <p className="font-['Geist:Regular',sans-serif] text-[15px] text-[#6d7179] tracking-[-0.3px] mt-2">
                {saved.length} {saved.length === 1 ? 'property' : 'properties'} saved
              </p>
            )}
          </div>

          {saved.length === 0 ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="p-1.5 rounded-[24px] ring-1 ring-black/[0.07] mb-6" style={{ background: 'rgba(0,0,0,0.02)' }}>
                <div className="bg-white rounded-[calc(24px-6px)] p-8 flex flex-col items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#0a7b67]/10 ring-1 ring-[#0a7b67]/20 flex items-center justify-center">
                    <svg width="22" height="20" viewBox="0 0 22 20" fill="none">
                      <path d="M11 18.5S1.5 12.5 1.5 6.5A5 5 0 0111 3.5a5 5 0 019.5 3C20.5 12.5 11 18.5 11 18.5z" stroke="#0a7b67" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <h2 className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px] mb-1">No saved properties yet</h2>
                    <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.3px] max-w-[260px] leading-[1.6]">
                      Tap the heart on any listing to save it for later.
                    </p>
                  </div>
                  <button
                    onClick={() => navigate('/search')}
                    className="group flex items-center gap-2 pl-5 pr-2 py-2.5 rounded-full bg-[#0a7b67] hover:bg-[#025042] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95"
                  >
                    <span className="font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px]">Browse listings</span>
                    <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/25 group-hover:translate-x-0.5 transition-all duration-200">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 8L8 2M8 2H3.5M8 2V6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {saved.map(p => (
                <PropertyCard
                  key={p.id}
                  id={p.id}
                  image={p.images[0]}
                  title={p.title}
                  location={p.location}
                  bedrooms={p.bedrooms}
                  bathrooms={p.bathrooms}
                  price={p.price}
                  status={p.status}
                  availableDate={p.availableDate}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
