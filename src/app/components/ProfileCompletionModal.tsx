import { X, User, Phone, DollarSign, MapPin, Home } from 'lucide-react';
import { useState } from 'react';

interface ProfileCompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  onComplete: (profile: {
    fullName: string;
    phone: string;
    budget?: string;
    preferredLocations?: string[];
    propertyTypes?: string[];
  }) => void;
}

export function ProfileCompletionModal({ isOpen, onClose, email, onComplete }: ProfileCompletionModalProps) {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [budget, setBudget] = useState('');
  const [preferredLocations, setPreferredLocations] = useState<string[]>([]);
  const [propertyTypes, setPropertyTypes] = useState<string[]>([]);

  if (!isOpen) return null;

  const locations = ['Bodija', 'Dugbe', 'Challenge', 'Onireke', 'Sango', 'Iwo Road', 'Mokola', 'Ring Road'];
  const types = ['Apartment', 'Duplex', 'Bungalow', 'Mansion', 'Studio', 'Townhouse'];
  const budgetRanges = [
    'Under NGN 500,000',
    'NGN 500,000 - NGN 1,000,000',
    'NGN 1,000,000 - NGN 2,000,000',
    'NGN 2,000,000 - NGN 3,000,000',
    'Above NGN 3,000,000'
  ];

  const toggleLocation = (location: string) => {
    setPreferredLocations(prev =>
      prev.includes(location)
        ? prev.filter(l => l !== location)
        : [...prev, location]
    );
  };

  const togglePropertyType = (type: string) => {
    setPropertyTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleNext = () => {
    if (step === 1 && fullName && phone) {
      setStep(2);
    }
  };

  const handleComplete = () => {
    onComplete({
      fullName,
      phone,
      budget: budget || undefined,
      preferredLocations: preferredLocations.length > 0 ? preferredLocations : undefined,
      propertyTypes: propertyTypes.length > 0 ? propertyTypes : undefined,
    });
  };

  const handleSkipPreferences = () => {
    onComplete({
      fullName,
      phone,
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto">
      <div className="absolute inset-0 bg-[rgba(26,26,26,0.4)]" />

      <div
        className="relative bg-white content-stretch flex flex-col gap-[24px] items-start p-[48px] rounded-[20px] w-[calc(100%-20px)] max-w-[580px] mx-[10px] my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div aria-hidden="true" className="absolute border border-[#eaf4ff] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.15)]" />

        {/* Progress indicator */}
        <div className="w-full flex gap-2 mb-2">
          <div className={`flex-1 h-1 rounded-full transition-colors ${step >= 1 ? 'bg-[#0a7b67]' : 'bg-[#e8eaec]'}`} />
          <div className={`flex-1 h-1 rounded-full transition-colors ${step >= 2 ? 'bg-[#0a7b67]' : 'bg-[#e8eaec]'}`} />
        </div>

        {/* Step 1: Basic Info */}
        {step === 1 && (
          <>
            <div className="w-full">
              <h2 className="font-['Geist:Bold',sans-serif] text-[24px] text-[#1b1e23] tracking-[-1px] mb-2">
                Complete Your Profile
              </h2>
              <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px] leading-[22px]">
                Let's get to know you better. This helps property managers respond to your inquiries.
              </p>
            </div>

            <div className="w-full space-y-5">
              {/* Email (read-only) */}
              <div className="w-full">
                <label className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-2 block">
                  Email Address
                </label>
                <div className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#e8eaec] rounded-[14px] font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px]">
                  {email}
                </div>
              </div>

              {/* Full Name */}
              <div className="w-full">
                <label className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-2">
                  <User size={15} className="text-[#0a7b67]" />
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-white border border-[#eeeff1] rounded-[14px] font-['Geist:Regular',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.4px] outline-none focus:border-[#0a7b67] focus:ring-1 focus:ring-[#0a7b67] transition-all placeholder:text-[#9ca3af]"
                />
              </div>

              {/* Phone */}
              <div className="w-full">
                <label className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-2">
                  <Phone size={15} className="text-[#0a7b67]" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  placeholder="+234 801 234 5678"
                  className="w-full px-4 py-3 bg-white border border-[#eeeff1] rounded-[14px] font-['Geist:Regular',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.4px] outline-none focus:border-[#0a7b67] focus:ring-1 focus:ring-[#0a7b67] transition-all placeholder:text-[#9ca3af]"
                />
              </div>
            </div>

            <button
              onClick={handleNext}
              disabled={!fullName || !phone}
              className="bg-[#0a7b67] hover:bg-[#025042] disabled:bg-[#e8eaec] disabled:text-[#9ca3af] w-full py-3.5 rounded-full font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.4px] transition-colors"
            >
              Continue
            </button>
          </>
        )}

        {/* Step 2: Preferences (Optional) */}
        {step === 2 && (
          <>
            <div className="w-full">
              <h2 className="font-['Geist:Bold',sans-serif] text-[24px] text-[#1b1e23] tracking-[-1px] mb-2">
                Your Preferences
              </h2>
              <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px] leading-[22px]">
                Help us show you the most relevant properties. You can skip this and update it later.
              </p>
            </div>

            <div className="w-full space-y-5 max-h-[400px] overflow-y-auto pr-2">
              {/* Budget */}
              <div className="w-full">
                <label className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-2">
                  <DollarSign size={15} className="text-[#0a7b67]" />
                  Annual Budget Range
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#eeeff1] rounded-[14px] font-['Geist:Regular',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.4px] outline-none focus:border-[#0a7b67] focus:ring-1 focus:ring-[#0a7b67] transition-all"
                >
                  <option value="">Select budget range</option>
                  {budgetRanges.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>

              {/* Preferred Locations */}
              <div className="w-full">
                <label className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-3">
                  <MapPin size={15} className="text-[#0a7b67]" />
                  Preferred Locations
                </label>
                <div className="flex flex-wrap gap-2">
                  {locations.map(location => (
                    <button
                      key={location}
                      type="button"
                      onClick={() => toggleLocation(location)}
                      className={`px-3 py-2 rounded-full font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.4px] transition-all border ${
                        preferredLocations.includes(location)
                          ? 'bg-[#0a7b67] text-white border-[#0a7b67]'
                          : 'bg-white text-[#1b1e23] border-[#eeeff1] hover:border-[#0a7b67]'
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Types */}
              <div className="w-full">
                <label className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-3">
                  <Home size={15} className="text-[#0a7b67]" />
                  Property Types
                </label>
                <div className="flex flex-wrap gap-2">
                  {types.map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => togglePropertyType(type)}
                      className={`px-3 py-2 rounded-full font-['Geist:Medium',sans-serif] text-[13px] tracking-[-0.4px] transition-all border ${
                        propertyTypes.includes(type)
                          ? 'bg-[#0a7b67] text-white border-[#0a7b67]'
                          : 'bg-white text-[#1b1e23] border-[#eeeff1] hover:border-[#0a7b67]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full flex gap-3">
              <button
                onClick={handleSkipPreferences}
                className="flex-1 border border-[#eeeff1] hover:bg-[#f8f9fa] py-3.5 rounded-full font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.4px] transition-colors"
              >
                Skip for now
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 bg-[#0a7b67] hover:bg-[#025042] py-3.5 rounded-full font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.4px] transition-colors"
              >
                Complete Profile
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
