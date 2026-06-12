import { useRef, useState, useEffect } from 'react';
import { PropertyCard } from './PropertyCard';

interface Property {
  id: string;
  image: string;
  title: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  price: string;
  status: 'available' | 'coming-soon';
  availableDate?: string;
}

interface PropertiesSectionProps {
  title: string;
  subtitle: string;
  properties: Property[];
  onViewAll?: () => void;
}

export function PropertiesSection({ title, subtitle, properties, onViewAll }: PropertiesSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const atStart = el.scrollLeft <= 8;
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 8;
    setCanScrollLeft(!atStart);
    setCanScrollRight(!atEnd);
    // Update dot indicator
    const cardWidth = el.scrollWidth / properties.length;
    setActiveIndex(Math.round(el.scrollLeft / cardWidth));
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [properties.length]);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    // Scroll by ~2 card widths on desktop
    const cardEl = el.firstElementChild as HTMLElement;
    const amount = cardEl ? cardEl.offsetWidth * 2 + 16 : 640;
    el.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' });
  };

  // Dot indicators — max 8 dots
  const totalDots = Math.min(properties.length, 8);

  return (
    <section className="w-full py-12 md:py-18">

      {/* Header — padded */}
      <div className="px-4 sm:px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex items-end justify-between mb-5 md:mb-7">
            <div className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">
                <span className="w-4 h-px bg-[#0a7b67]" />
                {subtitle}
              </span>
              <h2 className="font-['Geist:Bold',sans-serif] text-[22px] md:text-[30px] text-[#0D1117] tracking-[-1px] md:tracking-[-1.8px] leading-tight">
                {title}
              </h2>
            </div>

            {/* Arrow controls — desktop only */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                aria-label="Scroll left"
                className="w-9 h-9 rounded-full ring-1 ring-black/[0.10] bg-white flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:ring-black/20 hover:bg-[#f5f5f5] disabled:opacity-25 disabled:cursor-not-allowed active:scale-95"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M7.5 2L3.5 6L7.5 10" stroke="#0D1117" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                aria-label="Scroll right"
                className="w-9 h-9 rounded-full ring-1 ring-black/[0.10] bg-white flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:ring-black/20 hover:bg-[#f5f5f5] disabled:opacity-25 disabled:cursor-not-allowed active:scale-95"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M4.5 2L8.5 6L4.5 10" stroke="#0D1117" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {onViewAll && (
                <button
                  onClick={onViewAll}
                  className="group ml-2 flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-[#5A6270] hover:text-[#0D1117] tracking-[-0.3px] transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
                >
                  View all
                  <span className="w-6 h-6 rounded-full bg-[#F3F4F6] group-hover:bg-[#E5E6E8] flex items-center justify-center transition-all duration-200 group-hover:translate-x-0.5">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 8L8 2M8 2H3.5M8 2V6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal scroll row */}
      {/* Mobile: 80vw cards (peek at next), Desktop: fixed 300px */}
      <div
        ref={scrollRef}
        className="flex flex-row gap-3 md:gap-4 overflow-x-auto pl-4 sm:pl-6 md:pl-10 pr-4 sm:pr-6 md:pr-10 pb-1"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
          scrollSnapType: 'x mandatory',
        }}
      >
        {properties.map((property) => (
          <div
            key={property.id}
            className="flex-shrink-0"
            style={{
              width: 'clamp(240px, 78vw, 300px)',
              scrollSnapAlign: 'start',
            }}
          >
            <PropertyCard {...property} />
          </div>
        ))}

        {/* Ghost "View all" card */}
        {onViewAll && (
          <div
            className="flex-shrink-0 flex items-stretch"
            style={{ width: 'clamp(160px, 42vw, 200px)', scrollSnapAlign: 'start' }}
          >
            <button
              onClick={onViewAll}
              className="group flex flex-col items-center gap-3 p-5 rounded-[1.5rem] ring-1 ring-black/[0.08] hover:ring-black/15 bg-white/60 hover:bg-white transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] w-full min-h-[200px] justify-center"
            >
              <span className="w-10 h-10 rounded-full bg-[#0a7b67]/10 ring-1 ring-[#0a7b67]/20 flex items-center justify-center group-hover:bg-[#0a7b67]/15 transition-all duration-200 group-hover:scale-105">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 13L13 3M13 3H6M13 3V10" stroke="#0a7b67" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="font-['Geist:Medium',sans-serif] text-[12px] text-[#374151] tracking-[-0.2px] text-center leading-snug">
                View all listings
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Mobile dot indicators */}
      <div className="flex md:hidden items-center justify-center gap-1.5 mt-4 px-4">
        {Array.from({ length: totalDots }).map((_, i) => (
          <span
            key={i}
            className="rounded-full transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{
              width: i === activeIndex ? 18 : 5,
              height: 5,
              background: i === activeIndex ? '#0a7b67' : 'rgba(0,0,0,0.15)',
            }}
          />
        ))}
      </div>

      {/* Mobile "View all" link */}
      {onViewAll && (
        <div className="flex md:hidden justify-center mt-5 px-4">
          <button
            onClick={onViewAll}
            className="group flex items-center gap-2 font-['Geist:Medium',sans-serif] text-[13px] text-[#5A6270] tracking-[-0.3px] px-5 py-3 rounded-full ring-1 ring-black/[0.08] hover:ring-black/15 bg-white transition-all duration-200 active:scale-95"
          >
            View all listings
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="group-hover:translate-x-0.5 transition-transform duration-200">
              <path d="M2 8L8 2M8 2H3.5M8 2V6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
