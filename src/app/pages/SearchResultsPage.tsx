import { useNavigate, useSearchParams } from 'react-router';
import { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PropertyCard } from '../components/PropertyCard';
import { useUser } from '../context/UserContext';
import { propertiesData } from '../data/properties';

// Natural language search parser
function parseSearchQuery(query: string) {
  const lowerQuery = query.toLowerCase();
  const filters: Record<string, string | number> = {};

  const locationPatterns = [
    /in\s+(\w+)/i, /at\s+(\w+)/i, /(\w+)\s+area/i,
    /(bodija|dugbe|challenge|onireke|sango|iwo\s+road|jericho|agodi|ring\s+road|gra|oluyole|iyaganku|akobo|felele)/i
  ];
  for (const pattern of locationPatterns) {
    const match = lowerQuery.match(pattern);
    if (match) { filters.location = match[1]; break; }
  }

  const pricePatterns = [
    /under\s+(\d+)/i, /below\s+(\d+)/i, /less\s+than\s+(\d+)/i, /(\d+)\s*k/i, /budget\s+(\d+)/i,
  ];
  for (const pattern of pricePatterns) {
    const match = lowerQuery.match(pattern);
    if (match) {
      let budget = parseInt(match[1]);
      if (lowerQuery.includes('k')) budget = budget * 1000;
      if (budget < 10000) budget = budget * 1000;
      filters.maxPrice = budget;
      break;
    }
  }

  const bedroomPatterns = [/(\d+)\s+bedroom/i, /(\d+)\s+bed/i, /(\d+)br/i];
  for (const pattern of bedroomPatterns) {
    const match = lowerQuery.match(pattern);
    if (match) { filters.bedrooms = parseInt(match[1]); break; }
  }

  const types = ['studio', 'flat', 'apartment', 'duplex', 'bungalow', 'mansion', 'townhouse', 'villa', 'compound'];
  for (const type of types) {
    if (lowerQuery.includes(type)) {
      filters.type = type.charAt(0).toUpperCase() + type.slice(1);
      break;
    }
  }
  return filters;
}

const PROPERTY_TYPES = ['Studio', 'Flat', 'Apartment', 'Duplex', 'Bungalow', 'Townhouse', 'Villa', 'Mansion', 'Compound'];
const AMENITIES = ['WiFi', 'Parking', 'Security', 'Generator', 'Swimming Pool', 'Gym', 'Garden', 'CCTV', 'Air Conditioning'];

export function SearchResultsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isLoggedIn } = useUser();

  const searchQuery = searchParams.get('q') || '';
  const [showFilters, setShowFilters] = useState(false);

  const parsedFilters = parseSearchQuery(searchQuery);

  const [filters, setFilters] = useState({
    location: (parsedFilters.location as string) || '',
    minPrice: 0,
    maxPrice: (parsedFilters.maxPrice as number) || 10000000,
    bedrooms: (parsedFilters.bedrooms as number) || 0,
    bathrooms: 0,
    type: (parsedFilters.type as string) || '',
    amenities: [] as string[],
    status: 'all',
  });

  const filteredProperties = propertiesData.filter(p => {
    if (filters.location && !p.area.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (p.priceNumber < filters.minPrice || p.priceNumber > filters.maxPrice) return false;
    if (filters.bedrooms > 0 && p.bedrooms !== filters.bedrooms) return false;
    if (filters.bathrooms > 0 && p.bathrooms < filters.bathrooms) return false;
    if (filters.type && p.type !== filters.type) return false;
    if (filters.amenities.length > 0 && !filters.amenities.every(a => p.amenities.includes(a))) return false;
    if (filters.status !== 'all' && p.status !== filters.status) return false;
    return true;
  });

  const clearFilters = () => setFilters({ location: '', minPrice: 0, maxPrice: 10000000, bedrooms: 0, bathrooms: 0, type: '', amenities: [], status: 'all' });
  const toggleAmenity = (amenity: string) => setFilters(prev => ({ ...prev, amenities: prev.amenities.includes(amenity) ? prev.amenities.filter(a => a !== amenity) : [...prev.amenities, amenity] }));

  const activeFilterCount = [filters.bedrooms > 0, !!filters.type, filters.amenities.length > 0, !!filters.location, filters.status !== 'all'].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#F7F6F3] flex flex-col">
      <Header />

      {/* Clearance for floating pill nav */}
      <div className="pt-24 flex-1 flex flex-col">

        {/* Sticky search subheader */}
        <div
          className="sticky top-[76px] z-40 border-b border-black/[0.06]"
          style={{ background: 'rgba(247,246,243,0.92)', backdropFilter: 'blur(16px)' }}
        >
          <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-4 md:py-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="font-['Geist:Bold',sans-serif] text-[20px] md:text-[24px] text-[#0D1117] tracking-[-1px] md:tracking-[-1.2px]">
                  {searchQuery ? `"${searchQuery}"` : 'All properties'}
                </h1>
                <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6d7179] tracking-[-0.3px] mt-0.5">
                  {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
                </p>
              </div>

              {/* Filter button */}
              <button
                onClick={() => setShowFilters(true)}
                className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full ring-1 ring-black/[0.10] bg-white hover:ring-black/20 transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95"
              >
                <svg width="15" height="13" viewBox="0 0 15 13" fill="none">
                  <path d="M1 2h13M3.5 6.5h8M6 11h3" stroke="#0D1117" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.3px]">
                  Filters
                </span>
                {activeFilterCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-[#0a7b67] text-white font-['Geist:Bold',sans-serif] text-[10px] flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Active filter chips */}
            {activeFilterCount > 0 && (
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                {filters.location && (
                  <FilterChip label={filters.location} onRemove={() => setFilters(p => ({ ...p, location: '' }))} />
                )}
                {filters.bedrooms > 0 && (
                  <FilterChip label={`${filters.bedrooms} bed`} onRemove={() => setFilters(p => ({ ...p, bedrooms: 0 }))} />
                )}
                {filters.type && (
                  <FilterChip label={filters.type} onRemove={() => setFilters(p => ({ ...p, type: '' }))} />
                )}
                {filters.status !== 'all' && (
                  <FilterChip label="Available now" onRemove={() => setFilters(p => ({ ...p, status: 'all' }))} />
                )}
                {filters.amenities.map(a => (
                  <FilterChip key={a} label={a} onRemove={() => toggleAmenity(a)} />
                ))}
                <button
                  onClick={clearFilters}
                  className="font-['Geist:Medium',sans-serif] text-[12px] text-[#0a7b67] hover:text-[#025042] tracking-[-0.3px] underline transition-colors"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Results grid */}
        <div className="flex-1 max-w-[1400px] w-full mx-auto px-5 md:px-10 py-8 md:py-10">
          {filteredProperties.length === 0 ? (
            <EmptyState onClear={clearFilters} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {filteredProperties.map(property => (
                <PropertyCard
                  key={property.id}
                  id={property.id}
                  image={property.images[0]}
                  title={property.title}
                  location={property.location}
                  bedrooms={property.bedrooms}
                  bathrooms={property.bathrooms}
                  price={property.price}
                  status={property.status}
                  availableDate={property.availableDate}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-[60]">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowFilters(false)}
          />

          {/* Drawer */}
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-[420px] bg-[#F7F6F3] shadow-2xl flex flex-col overflow-hidden">

            {/* Drawer header */}
            <div className="px-6 py-5 border-b border-black/[0.06] flex items-center justify-between flex-shrink-0">
              <h2 className="font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] tracking-[-0.8px]">
                Refine search
              </h2>
              <button
                onClick={() => setShowFilters(false)}
                className="w-8 h-8 rounded-full bg-black/[0.06] hover:bg-black/10 flex items-center justify-center transition-colors active:scale-95"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 1L11 11M11 1L1 11" stroke="#0D1117" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Drawer body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">

              {/* Status */}
              <FilterSection label="Availability">
                <div className="grid grid-cols-2 gap-2">
                  {[{ v: 'all', l: 'All properties' }, { v: 'available', l: 'Available now' }].map(opt => (
                    <FilterPill
                      key={opt.v}
                      label={opt.l}
                      active={filters.status === opt.v}
                      onClick={() => setFilters(p => ({ ...p, status: opt.v }))}
                    />
                  ))}
                </div>
              </FilterSection>

              {/* Price range */}
              <FilterSection label="Price range (annual)">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-['Geist:Medium',sans-serif] text-[11px] text-[#6d7179] tracking-[0.1em] uppercase">Min</label>
                    <input
                      type="number"
                      value={filters.minPrice || ''}
                      onChange={e => setFilters(p => ({ ...p, minPrice: parseInt(e.target.value) || 0 }))}
                      placeholder="0"
                      className="w-full px-4 py-3 bg-white ring-1 ring-black/[0.08] rounded-[14px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] outline-none focus:ring-[#0a7b67] focus:ring-2 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-['Geist:Medium',sans-serif] text-[11px] text-[#6d7179] tracking-[0.1em] uppercase">Max</label>
                    <input
                      type="number"
                      value={filters.maxPrice === 10000000 ? '' : filters.maxPrice}
                      onChange={e => setFilters(p => ({ ...p, maxPrice: parseInt(e.target.value) || 10000000 }))}
                      placeholder="Any"
                      className="w-full px-4 py-3 bg-white ring-1 ring-black/[0.08] rounded-[14px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] outline-none focus:ring-[#0a7b67] focus:ring-2 transition-all"
                    />
                  </div>
                </div>
              </FilterSection>

              {/* Bedrooms */}
              <FilterSection label="Bedrooms">
                <div className="flex flex-wrap gap-2">
                  {[0, 1, 2, 3, 4, 5].map(n => (
                    <FilterPill
                      key={n}
                      label={n === 0 ? 'Any' : n === 5 ? '5+' : String(n)}
                      active={filters.bedrooms === n}
                      onClick={() => setFilters(p => ({ ...p, bedrooms: n }))}
                    />
                  ))}
                </div>
              </FilterSection>

              {/* Bathrooms */}
              <FilterSection label="Bathrooms">
                <div className="flex flex-wrap gap-2">
                  {[0, 1, 2, 3, 4].map(n => (
                    <FilterPill
                      key={n}
                      label={n === 0 ? 'Any' : n === 4 ? '4+' : String(n)}
                      active={filters.bathrooms === n}
                      onClick={() => setFilters(p => ({ ...p, bathrooms: n }))}
                    />
                  ))}
                </div>
              </FilterSection>

              {/* Property type */}
              <FilterSection label="Property type">
                <div className="flex flex-wrap gap-2">
                  {PROPERTY_TYPES.map(type => (
                    <FilterPill
                      key={type}
                      label={type}
                      active={filters.type === type}
                      onClick={() => setFilters(p => ({ ...p, type: p.type === type ? '' : type }))}
                    />
                  ))}
                </div>
              </FilterSection>

              {/* Amenities */}
              <FilterSection label="Amenities">
                <div className="flex flex-wrap gap-2">
                  {AMENITIES.map(a => (
                    <FilterPill
                      key={a}
                      label={a}
                      active={filters.amenities.includes(a)}
                      onClick={() => toggleAmenity(a)}
                    />
                  ))}
                </div>
              </FilterSection>
            </div>

            {/* Drawer footer */}
            <div className="px-6 py-5 border-t border-black/[0.06] flex gap-3 flex-shrink-0">
              <button
                onClick={clearFilters}
                className="flex-1 py-3.5 rounded-full ring-1 ring-black/[0.10] bg-white hover:ring-black/20 font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px] transition-all active:scale-[0.98]"
              >
                Clear all
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="flex-1 py-3.5 rounded-full bg-[#0a7b67] hover:bg-[#025042] font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.4px] transition-all active:scale-[0.98]"
              >
                Show {filteredProperties.length} results
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0a7b67]/10 ring-1 ring-[#0a7b67]/20">
      <span className="font-['Geist:Medium',sans-serif] text-[12px] text-[#025042] tracking-[-0.2px]">{label}</span>
      <button
        onClick={onRemove}
        className="w-3.5 h-3.5 rounded-full flex items-center justify-center hover:bg-[#0a7b67]/15 transition-colors"
      >
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <path d="M1 1L7 7M7 1L1 7" stroke="#025042" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      </button>
    </span>
  );
}

function FilterSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">{label}</p>
      {children}
    </div>
  );
}

function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.3px] transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-95 ${
        active
          ? 'bg-[#0a7b67] text-white ring-1 ring-[#0a7b67]'
          : 'bg-white text-[#374151] ring-1 ring-black/[0.10] hover:ring-black/20'
      }`}
    >
      {label}
    </button>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-28 text-center">
      <div className="w-16 h-16 rounded-full bg-[#0a7b67]/10 ring-1 ring-[#0a7b67]/20 flex items-center justify-center mb-5">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="#0a7b67" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="10" r="3" stroke="#0a7b67" strokeWidth="1.5"/>
        </svg>
      </div>
      <h2 className="font-['Geist:Bold',sans-serif] text-[20px] text-[#0D1117] tracking-[-0.8px] mb-2">
        No properties found
      </h2>
      <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.3px] max-w-[280px] mb-6 leading-[1.6]">
        Try adjusting your filters or search for a different area or property type.
      </p>
      <button
        onClick={onClear}
        className="group flex items-center gap-2 px-6 py-3 rounded-full bg-[#0a7b67] hover:bg-[#025042] font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.3px] transition-all duration-200 active:scale-95"
      >
        Clear filters
      </button>
    </div>
  );
}
