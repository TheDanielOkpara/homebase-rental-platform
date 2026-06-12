import { useParams, useNavigate } from 'react-router';
import { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { LoginModal } from '../components/LoginModal';
import { ProfileCompletionModal } from '../components/ProfileCompletionModal';
import { PropertyCard } from '../components/PropertyCard';
import { useUser } from '../context/UserContext';
import { propertiesData } from '../data/properties';

/* ─── Inline SVG atoms ─── */
const IconBed = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 11V6a1 1 0 011-1h12a1 1 0 011 1v5M1 11h14M1 11v2M15 11v2M4 5V4a1 1 0 011-1h2a1 1 0 011 1v1M8 5V4a1 1 0 011-1h2a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconBath = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 9h12v2a3 3 0 01-3 3H5a3 3 0 01-3-3V9z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 9V5a2 2 0 114 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
);
const IconSize = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 2h4M2 2v4M14 2h-4M14 2v4M2 14h4M2 14v-4M14 14h-4M14 14v-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconPin = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1a4 4 0 014 4c0 3-4 8-4 8S3 8 3 5a4 4 0 014-4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="7" cy="5" r="1.5" stroke="currentColor" strokeWidth="1.2"/></svg>
);
const IconHeart = ({ filled }: { filled?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? '#0a7b67' : 'none'}><path d="M8 13.5S1.5 9.5 1.5 5.5A3.5 3.5 0 018 3a3.5 3.5 0 016.5 2.5C14.5 9.5 8 13.5 8 13.5z" stroke={filled ? '#0a7b67' : 'currentColor'} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconShare = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="12" cy="3" r="1.5" stroke="currentColor" strokeWidth="1.2"/><circle cx="3" cy="7.5" r="1.5" stroke="currentColor" strokeWidth="1.2"/><circle cx="12" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M4.5 8.5l6 3M10.5 4.5l-6 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
);
const IconArrow = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 9L9 2M9 2H3.5M9 2V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconShield = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1.5L2 3.5v4c0 3 2.5 5.2 5 5.5 2.5-.3 5-2.5 5-5.5v-4L7 1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 7l1.5 1.5L9 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconCheck = () => (
  <svg width="12" height="10" viewBox="0 0 12 10" fill="none"><path d="M1 5l3.5 3.5L11 1" stroke="#4DF0C7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconStar = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="#F59E0B"><path d="M6.5 1l1.545 3.13L11.5 4.635l-2.5 2.435.59 3.43L6.5 8.875l-3.09 1.625.59-3.43L1.5 4.635l3.455-.505L6.5 1z"/></svg>
);
const IconGrid = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/><rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/><rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/><rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2"/></svg>
);
const IconChevLeft = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconChevRight = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IconX = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
);
const IconCalendar = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><rect x="1.5" y="3" width="12" height="10.5" rx="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M1.5 6.5h12M5 1.5V4M10 1.5V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
);

/* ─── Amenity icon map ─── */
function AmenityIcon({ name }: { name: string }) {
  const icons: Record<string, JSX.Element> = {
    'WiFi': <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 5c1.6-1.6 3.7-2.5 6-2.5s4.4.9 6 2.5M3.5 7.5A5 5 0 017 6.5a5 5 0 013.5 1M5.5 10A2.5 2.5 0 017 9.5a2.5 2.5 0 011.5.5M7 12.5v.01" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    'Parking': <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1.5" y="1.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.2"/><path d="M5 10V4h3a2 2 0 010 4H5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    'Security': <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1L2 3v3.5c0 3 2.5 5.2 5 5.5 2.5-.3 5-2.5 5-5.5V3L7 1z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    'Generator': <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M8 1.5L3 8h4.5L6 12.5 11 6H6.5L8 1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    'Swimming Pool': <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 9.5c1 1 2 1 3 0s2-1 3 0 2 1 3 0M1 11.5c1 1 2 1 3 0s2-1 3 0 2 1 3 0M2.5 3.5L5 6M9 3.5L11.5 6M2.5 3.5h9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    'Gym': <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1.5 7h11M1.5 7V5.5M12.5 7V5.5M1.5 5.5H3M12.5 5.5H11M3 5.5V8.5M11 5.5V8.5M3 8.5H1.5M11 8.5h1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    'Garden': <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 12V6M7 6C7 3.5 4 2 2 3c0 2 2 4 5 3zM7 6c0-2.5 3-4 5-3 0 2-2 4-5 3z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 12h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>,
    'Air Conditioning': <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12M3 3l8 8M11 3L3 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.2"/></svg>,
    'CCTV': <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 4h8l3 2-3 2H1V4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 12L8 8M9 12L6 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>,
  };
  return icons[name] ?? <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/><path d="M7 4.5v3l2 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
}

export function PropertyDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const { isLoggedIn, profileComplete, isPropertySaved, toggleSaveProperty, completeProfile } = useUser();
  const isFavorite = id ? isPropertySaved(id) : false;

  const property = propertiesData.find(p => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen bg-[#F7F6F3] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-['Geist:Bold',sans-serif] text-[24px] text-[#0D1117] mb-4 tracking-[-1px]">Property not found</h1>
          <button onClick={() => navigate('/')} className="text-[#0a7b67] hover:underline font-['Geist:Medium',sans-serif] text-[14px]">
            Return to home
          </button>
        </div>
      </div>
    );
  }

  const nextImage = () => setCurrentImageIndex(i => (i + 1) % property.images.length);
  const prevImage = () => setCurrentImageIndex(i => (i - 1 + property.images.length) % property.images.length);

  const similarProperties = propertiesData
    .filter(p => p.id !== id && p.city === property.city)
    .slice(0, 4);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    });
  };

  const handleBookNow = () => {
    if (isLoggedIn) {
      if (profileComplete) navigate(`/booking/${id}`);
      else setShowProfileModal(true);
    } else {
      setShowLoginModal(true);
    }
  };

  const handleToggleFavorite = () => {
    if (isLoggedIn && id) toggleSaveProperty(id);
    else setShowLoginModal(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3]">
      <Header />

      {/* ── Lightbox ─────────────────────────────────────── */}
      {showAllPhotos && (
        <div className="fixed inset-0 z-[100] bg-black/96 flex flex-col">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
            <span className="font-['Geist:Medium',sans-serif] text-white/70 text-[13px] tracking-[-0.3px]">
              {currentImageIndex + 1} / {property.images.length} — <span className="text-white">{property.title}</span>
            </span>
            <button
              onClick={() => setShowAllPhotos(false)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <IconX />
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center relative px-16 min-h-0">
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white active:scale-95"
            >
              <IconChevLeft />
            </button>
            <img
              src={property.images[currentImageIndex]}
              alt={`${property.title} — ${currentImageIndex + 1}`}
              className="max-h-[75vh] max-w-full object-contain rounded-[16px]"
            />
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white active:scale-95"
            >
              <IconChevRight />
            </button>
          </div>
          <div className="flex gap-2 justify-center pb-5 px-6 overflow-x-auto flex-shrink-0">
            {property.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-14 h-14 rounded-[10px] overflow-hidden flex-shrink-0 transition-all ${idx === currentImageIndex ? 'ring-2 ring-[#4DF0C7] ring-offset-2 ring-offset-black' : 'opacity-40 hover:opacity-70'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Nav clearance ─── */}
      <div className="pt-24">

        {/* ── Photo grid ───────────────────────────────────── */}
        <div className="px-4 sm:px-6 md:px-10 pt-4 pb-0">
          <div className="max-w-[1400px] mx-auto">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 mb-4">
              <button
                onClick={() => navigate('/')}
                className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6d7179] hover:text-[#0a7b67] transition-colors tracking-[-0.2px]"
              >
                Home
              </button>
              <span className="text-[#c4c7cd] text-[11px]">/</span>
              <button
                onClick={() => navigate(-1)}
                className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6d7179] hover:text-[#0a7b67] transition-colors tracking-[-0.2px]"
              >
                {property.city}
              </button>
              <span className="text-[#c4c7cd] text-[11px]">/</span>
              <span className="font-['Geist:Regular',sans-serif] text-[12px] text-[#0D1117] tracking-[-0.2px] truncate max-w-[200px]">
                {property.title}
              </span>
            </nav>

            {/* Airbnb-style 1+4 photo grid */}
            <div className="grid grid-cols-[2fr_1fr_1fr] grid-rows-2 gap-2 rounded-[20px] overflow-hidden h-[260px] sm:h-[380px] md:h-[480px] md:h-[500px]">
              {/* Main large image */}
              <div
                className="row-span-2 relative group cursor-pointer overflow-hidden"
                onClick={() => { setCurrentImageIndex(0); setShowAllPhotos(true); }}
              >
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              {/* 4 smaller thumbnails */}
              {[1, 2, 3, 4].map(idx => (
                <div
                  key={idx}
                  className={`relative group cursor-pointer overflow-hidden ${idx > 2 ? 'hidden md:block' : ''}`}
                  onClick={() => { setCurrentImageIndex(idx); setShowAllPhotos(true); }}
                >
                  <img
                    src={property.images[idx] ?? property.images[0]}
                    alt={`View ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  {/* "Show all" overlay on last visible thumbnail */}
                  {idx === 4 && property.images.length > 5 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="font-['Geist:Medium',sans-serif] text-white text-[13px]">+{property.images.length - 5} more</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Show all photos row */}
            <div className="flex items-center justify-between mt-3 mb-0">
              <div className="flex items-center gap-2">
                {/* Status badge */}
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-['Geist:Medium',sans-serif] tracking-[-0.2px] ${
                  property.status === 'available'
                    ? 'bg-[#DCFCE7] text-[#15803D]'
                    : 'bg-[#FEF3C7] text-[#B45309]'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${property.status === 'available' ? 'bg-[#22C55E]' : 'bg-[#F59E0B]'}`} />
                  {property.status === 'available' ? 'Available now' : `From ${property.availableDate}`}
                </span>
                <span className="px-3 py-1.5 rounded-full bg-black/[0.05] text-[11px] font-['Geist:Medium',sans-serif] text-[#374151] tracking-[-0.2px]">
                  {property.type}
                </span>
              </div>
              <button
                onClick={() => { setCurrentImageIndex(0); setShowAllPhotos(true); }}
                className="group flex items-center gap-2 px-4 py-2 rounded-full ring-1 ring-black/[0.10] bg-white hover:ring-black/20 transition-all duration-200 active:scale-95"
              >
                <span className="text-[#374151] group-hover:text-[#0D1117] transition-colors"><IconGrid /></span>
                <span className="font-['Geist:Medium',sans-serif] text-[12px] text-[#374151] tracking-[-0.3px]">
                  All {property.images.length} photos
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* ── Main content ─────────────────────────────────── */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 py-8 md:py-10">
          <div className="flex flex-col lg:flex-row gap-10 xl:gap-14 items-start">

            {/* ── Left column ──────────────────────────────── */}
            <div className="flex-1 min-w-0">

              {/* Title row */}
              <div className="flex items-start justify-between gap-4 mb-1">
                <h1 className="font-['Geist:Bold',sans-serif] text-[26px] md:text-[34px] text-[#0D1117] tracking-[-1.5px] md:tracking-[-2px] leading-tight">
                  {property.title}
                </h1>
                {/* Action buttons */}
                <div className="flex items-center gap-2 flex-shrink-0 mt-1">
                  {/* Share */}
                  <div className="relative">
                    <button
                      onClick={() => setShowShareMenu(!showShareMenu)}
                      className="w-9 h-9 rounded-full ring-1 ring-black/[0.10] bg-white hover:ring-black/20 flex items-center justify-center transition-all duration-200 active:scale-95 text-[#374151]"
                    >
                      <IconShare />
                    </button>
                    {showShareMenu && (
                      <div className="absolute right-0 top-11 bg-white rounded-[16px] shadow-2xl ring-1 ring-black/[0.06] p-2 w-44 z-20">
                        {[
                          { label: linkCopied ? 'Link copied!' : 'Copy link', action: handleCopyLink },
                          { label: 'Share on WhatsApp', action: () => window.open(`https://wa.me/?text=${encodeURIComponent(property.title + ' ' + window.location.href)}`, '_blank') },
                          { label: 'Share on X', action: () => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`, '_blank') },
                        ].map(item => (
                          <button
                            key={item.label}
                            onClick={() => { item.action(); setShowShareMenu(false); }}
                            className="w-full text-left px-3 py-2.5 rounded-[10px] hover:bg-[#F7F6F3] font-['Geist:Medium',sans-serif] text-[13px] text-[#374151] tracking-[-0.3px] transition-colors"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* Save */}
                  <button
                    onClick={handleToggleFavorite}
                    className={`w-9 h-9 rounded-full ring-1 flex items-center justify-center transition-all duration-200 active:scale-95 ${isFavorite ? 'bg-[#0a7b67] ring-[#0a7b67] text-white' : 'ring-black/[0.10] bg-white hover:ring-black/20 text-[#374151]'}`}
                  >
                    <IconHeart filled={isFavorite} />
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1.5 text-[#6d7179] mb-5">
                <IconPin />
                <span className="font-['Geist:Regular',sans-serif] text-[14px] tracking-[-0.3px]">{property.location}</span>
              </div>

              {/* Key stats strip */}
              <div className="flex items-center gap-5 md:gap-7 pb-6 mb-6 border-b border-black/[0.06] flex-wrap">
                <div className="flex items-center gap-2 text-[#0a7b67]">
                  <IconBed />
                  <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">
                    {property.bedrooms} Bed{property.bedrooms > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#0a7b67]">
                  <IconBath />
                  <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">
                    {property.bathrooms} Bath{property.bathrooms > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#0a7b67]">
                  <IconSize />
                  <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">{property.size}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <IconStar />
                  <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px]">4.8</span>
                  <span className="font-['Geist:Regular',sans-serif] text-[13px] text-[#9ca3af] tracking-[-0.3px]">(12 reviews)</span>
                </div>
              </div>

              {/* Property manager strip */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-black/[0.06]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#0a7b67]/10 ring-1 ring-[#0a7b67]/20 flex items-center justify-center flex-shrink-0">
                    <span className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0a7b67]">
                      {property.propertyManager.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">
                      {property.propertyManager.name}
                    </p>
                    <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6d7179] tracking-[-0.3px]">
                      {property.propertyManager.properties} properties listed
                    </p>
                  </div>
                </div>
                {property.propertyManager.verified && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0a7b67]/10 ring-1 ring-[#0a7b67]/20">
                    <span className="text-[#0a7b67]"><IconShield /></span>
                    <span className="font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.05em] uppercase">Verified</span>
                  </span>
                )}
              </div>

              {/* Overview */}
              <div className="mb-8">
                <h2 className="font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] tracking-[-0.8px] mb-3">About this property</h2>
                <div className="font-['Geist:Regular',sans-serif] text-[14px] md:text-[15px] text-[#374151] tracking-[-0.3px] leading-[1.75] space-y-3">
                  {property.overview.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-8 pb-8 border-b border-black/[0.06]">
                <h2 className="font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] tracking-[-0.8px] mb-5">What this place offers</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map(amenity => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-[14px] bg-white ring-1 ring-black/[0.07]"
                    >
                      <span className="text-[#0a7b67] flex-shrink-0">
                        <AmenityIcon name={amenity} />
                      </span>
                      <span className="font-['Geist:Medium',sans-serif] text-[13px] text-[#374151] tracking-[-0.3px]">
                        {amenity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Escrow explainer — how payments work */}
              <div className="mb-8 pb-8 border-b border-black/[0.06]">
                <h2 className="font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] tracking-[-0.8px] mb-5">How your payment is protected</h2>
                <div className="p-1.5 rounded-[20px] ring-1 ring-[#0a7b67]/15" style={{ background: 'rgba(10,123,103,0.04)' }}>
                  <div className="bg-white rounded-[calc(20px-6px)] p-5 md:p-6 flex flex-col gap-4">
                    {[
                      { step: '01', title: 'You pay into escrow', desc: 'Your rent goes into a secured escrow account managed by Homebase — not directly to the landlord.' },
                      { step: '02', title: 'You move in & inspect', desc: 'On move-in day, you inspect the property. If everything matches the listing, you confirm.' },
                      { step: '03', title: 'Landlord gets paid', desc: 'Only after your confirmation does the landlord receive payment. You are always protected.' },
                    ].map((item, i) => (
                      <div key={item.step} className="flex items-start gap-4">
                        <span className="w-8 h-8 rounded-full bg-[#0a7b67]/10 ring-1 ring-[#0a7b67]/20 flex items-center justify-center font-['Geist:Bold',sans-serif] text-[11px] text-[#0a7b67] flex-shrink-0 mt-0.5">
                          {item.step}
                        </span>
                        <div>
                          <p className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px] mb-1">{item.title}</p>
                          <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6d7179] tracking-[-0.3px] leading-[1.6]">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Similar properties */}
              {similarProperties.length > 0 && (
                <div>
                  <h2 className="font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] tracking-[-0.8px] mb-5">Similar properties in {property.city}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {similarProperties.map(p => (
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
                </div>
              )}
            </div>

            {/* ── Right column — Booking card ───────────────── */}
            <div className="w-full lg:w-[380px] xl:w-[400px] flex-shrink-0 lg:sticky lg:top-28">
              {/* Outer bezel */}
              <div className="p-1.5 rounded-[26px] ring-1 ring-black/[0.07]" style={{ background: 'rgba(0,0,0,0.02)' }}>
                {/* Inner card */}
                <div className="bg-white rounded-[calc(26px-6px)] p-6 md:p-7 flex flex-col gap-5">

                  {/* Price */}
                  <div>
                    <p className="font-['Geist:Bold',sans-serif] text-[30px] text-[#0a7b67] tracking-[-1.5px] leading-tight">
                      {property.price.split('/')[0]}
                    </p>
                    <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#9ca3af] tracking-[-0.3px] mt-0.5">per year · paid via escrow</p>
                  </div>

                  {/* Status row */}
                  <div className="flex items-center gap-2 p-3 rounded-[14px] bg-[#F7F6F3]">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${property.status === 'available' ? 'bg-[#22C55E]' : 'bg-[#F59E0B]'}`} />
                    <span className="font-['Geist:Medium',sans-serif] text-[13px] text-[#374151] tracking-[-0.3px]">
                      {property.status === 'available' ? 'Available now — book today' : `Available from ${property.availableDate}`}
                    </span>
                  </div>

                  {/* Move-in date selector */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-['Geist:Medium',sans-serif] text-[11px] text-[#6d7179] tracking-[0.1em] uppercase">Move-in date</label>
                    <div className="flex items-center gap-2.5 px-4 py-3 rounded-[14px] bg-[#F7F6F3] ring-1 ring-black/[0.07] cursor-pointer hover:ring-[#0a7b67] transition-all">
                      <span className="text-[#0a7b67]"><IconCalendar /></span>
                      <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.3px] flex-1">Select date</span>
                    </div>
                  </div>

                  {/* Primary CTA */}
                  <button
                    onClick={handleBookNow}
                    className="group flex items-center justify-between pl-6 pr-2 py-2.5 rounded-full bg-[#0a7b67] hover:bg-[#025042] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
                  >
                    <span className="font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.3px]">
                      {property.status === 'available' ? 'Request to book' : 'Join waiting list'}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/25 group-hover:translate-x-0.5 transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] text-white">
                      <IconArrow />
                    </span>
                  </button>

                  {/* Secondary — message */}
                  <button
                    onClick={handleBookNow}
                    className="group flex items-center justify-center gap-2 py-3 rounded-full ring-1 ring-black/[0.10] bg-white hover:ring-black/20 transition-all duration-200 active:scale-[0.98]"
                  >
                    <span className="font-['Geist:Medium',sans-serif] text-[13px] text-[#374151] tracking-[-0.3px]">Message manager</span>
                  </button>

                  {/* Trust footer */}
                  <div className="flex flex-col gap-2 pt-1 border-t border-black/[0.06]">
                    {[
                      'Your payment is held in escrow until move-in',
                      'Full refund if listing doesn\'t match',
                      'No hidden agent fees — ever',
                    ].map(item => (
                      <div key={item} className="flex items-start gap-2">
                        <span className="flex-shrink-0 mt-0.5"><IconCheck /></span>
                        <span className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6d7179] tracking-[-0.3px] leading-[1.5]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Verified badge below card */}
              <div className="mt-3 flex items-center justify-center gap-2 text-[#6d7179]">
                <span className="text-[#0a7b67]"><IconShield /></span>
                <span className="font-['Geist:Regular',sans-serif] text-[12px] tracking-[-0.3px]">
                  Homebase-verified listing · ID confirmed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onSuccess={() => { setShowLoginModal(false); setShowProfileModal(true); }}
        />
      )}
      {showProfileModal && (
        <ProfileCompletionModal
          onClose={() => setShowProfileModal(false)}
          onComplete={(profile) => { completeProfile(profile); setShowProfileModal(false); navigate(`/booking/${id}`); }}
        />
      )}
    </div>
  );
}
