import { useNavigate } from 'react-router';
import { Heart } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useState } from 'react';
import { LoginModal } from './LoginModal';
import { ProfileCompletionModal } from './ProfileCompletionModal';

interface PropertyCardProps {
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

export function PropertyCard({
  id, image, title, location, bedrooms, bathrooms, price, status, availableDate
}: PropertyCardProps) {
  const navigate = useNavigate();
  const { isLoggedIn, isPropertySaved, toggleSaveProperty, userProfile, completeProfile } = useUser();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const isSaved = isPropertySaved(id);

  const handleToggleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLoggedIn) toggleSaveProperty(id);
    else setShowLoginModal(true);
  };

  const handleLoginSuccess = () => {
    setShowLoginModal(false);
    setShowProfileModal(true);
  };

  return (
    <>
      {/* Double-bezel card architecture */}
      <div
        onClick={() => navigate(`/property/${id}`)}
        className="group cursor-pointer flex flex-col gap-3 w-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1"
      >
        {/* Outer image bezel */}
        <div
          className="p-1.5 rounded-[1.5rem] ring-1 ring-black/[0.06] shrink-0"
          style={{ background: 'rgba(0,0,0,0.03)' }}
        >
          {/* Inner image core */}
          <div className="relative rounded-[calc(1.5rem-6px)] overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <div className="absolute inset-0 bg-[#E5E7EB]" />
            <img
              alt={title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
              src={image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

            {/* Save button */}
            <button
              onClick={handleToggleSave}
              className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md ring-1 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-90 z-10 ${
                isSaved
                  ? 'bg-white ring-white/50 shadow-[0_2px_8px_rgba(0,0,0,0.15)]'
                  : 'bg-white/80 ring-white/30 hover:bg-white shadow-[0_1px_4px_rgba(0,0,0,0.12)]'
              }`}
              aria-label={isSaved ? 'Remove from saved' : 'Save property'}
            >
              <Heart
                size={14}
                strokeWidth={1.75}
                className={`transition-all duration-300 ${isSaved ? 'text-[#0a7b67] fill-[#0a7b67]' : 'text-[#374151]'}`}
              />
            </button>

            {/* Status chip */}
            <div className="absolute bottom-3 left-3">
              {status === 'available' ? (
                <span className="inline-flex items-center gap-1.5 bg-white/92 backdrop-blur-md font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[-0.2px] px-2.5 py-1 rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.1)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0a7b67] shrink-0" />
                  Available now
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 bg-white/85 backdrop-blur-md font-['Geist:Medium',sans-serif] text-[11px] text-[#5A6270] tracking-[-0.2px] px-2.5 py-1 rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.1)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B0B7C3] shrink-0" />
                  {availableDate ? `From ${availableDate}` : 'Coming soon'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Text details */}
        <div className="flex flex-col gap-1.5 px-1">
          <p className="font-['Geist:Semibold',sans-serif] text-[15px] text-[#0D1117] tracking-[-0.5px] leading-tight truncate">
            {title}
          </p>
          <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#9CA3AF] tracking-[-0.3px]">
            {location}
          </p>
          <div className="flex items-center gap-1.5 text-[12px] font-['Geist:Regular',sans-serif] text-[#B0B7C3] tracking-[-0.2px]">
            <span>{bedrooms} bed{bedrooms !== 1 ? 's' : ''}</span>
            <span className="w-1 h-1 rounded-full bg-[#D1D5DB] shrink-0" />
            <span>{bathrooms} bath{bathrooms !== 1 ? 's' : ''}</span>
          </div>
          <p className="font-['Geist:Semibold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.4px] mt-0.5">
            {price}
          </p>
        </div>
      </div>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      <ProfileCompletionModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        email={userProfile?.email || ''}
        onComplete={(profile) => {
          completeProfile(profile);
          setShowProfileModal(false);
          toggleSaveProperty(id);
        }}
      />
    </>
  );
}
