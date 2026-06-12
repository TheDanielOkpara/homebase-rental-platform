import { X } from 'lucide-react';
import svgPaths from "../../imports/svg-1mqi2tl484";
import { imgVector } from "../../imports/svg-9wpiw";
import { useState } from 'react';
import { OTPModal } from './OTPModal';
import { useUser } from '../context/UserContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: (email: string) => void;
}

function Group() {
  return (
    <div className="absolute inset-[28.4%_22.11%_27.92%_19.66%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9761 10.4847">
        <g id="Group 81">
          <path d={svgPaths.p2afd9e00} fill="#4285F4" />
          <path d={svgPaths.p3ac6f600} fill="#34A853" />
          <path d={svgPaths.p18464f00} fill="#FBBC04" />
          <path d={svgPaths.p33558800} fill="#EA4335" />
          <path d={svgPaths.p19f5b180} fill="#C5221F" />
        </g>
      </svg>
    </div>
  );
}

export function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const { login } = useUser();

  if (!isOpen) return null;

  const handleGoogleLogin = () => {
    // Google login logic would go here
    console.log('Google login clicked');
  };

  const handleEmailContinue = () => {
    if (email) {
      setShowOTP(true);
    }
  };

  const handleCloseOTP = () => {
    setShowOTP(false);
  };

  const handleClose = () => {
    setShowOTP(false);
    setEmail('');
    onClose();
  };

  const handleOTPSuccess = () => {
    login(email);
    if (onLoginSuccess) {
      onLoginSuccess(email);
    }
  };

  // If OTP modal is open, show that instead
  if (showOTP) {
    return <OTPModal isOpen={true} onClose={handleClose} email={email} onLoginSuccess={handleOTPSuccess} />;
  }

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={handleClose}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[rgba(26,26,26,0.2)]" />
      
      {/* Modal content */}
      <div 
        className="relative bg-white content-stretch flex flex-col gap-[24px] items-center justify-center p-[56px] rounded-[20px] w-[calc(100%-20px)] max-w-[500px] mx-[10px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Border and shadow */}
        <div aria-hidden="true" className="absolute border border-[#eaf4ff] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15),0px_1px_3px_0px_rgba(0,0,0,0.3)]" />
        
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-[20px] right-[20px] text-[#828282] hover:text-[#1b1e23] transition-colors"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <p className="font-['Geist:Bold',sans-serif] font-bold leading-[28.8px] relative shrink-0 text-[#0a7b67] text-[24px] text-center tracking-[-1px] w-full">
            Welcome to Homebase
          </p>
        </div>

        {/* Buttons section */}
        <div className="content-stretch flex flex-col gap-[20px] items-center justify-center relative shrink-0 w-full">
          {/* Google Sign In Button */}
          <button
            onClick={handleGoogleLogin}
            className="bg-white max-h-[48px] min-h-[48px] relative rounded-[100000000px] shrink-0 w-full hover:bg-gray-50 transition-colors"
          >
            <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex gap-[8px] items-center justify-center max-h-[inherit] min-h-[inherit] pl-[16px] pr-[24px] py-[12px] relative w-full">
                <div className="relative shrink-0 size-[24px]">
                  <Group />
                </div>
                <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px relative text-[#16181d] text-[13px] text-center tracking-[-0.6px]">
                  <p className="leading-[20px]">Continue with Google</p>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[100000000px]" />
          </button>

          {/* Divider */}
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
            <div className="flex-[1_0_0] h-[1px] bg-[#F4F4F6]" />
            <p className="font-['Geist:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#828282] text-[14px] text-center tracking-[-0.6px] whitespace-nowrap">
              or
            </p>
            <div className="flex-[1_0_0] h-[1px] bg-[#F4F4F6]" />
          </div>

          {/* Email Input */}
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full">
              <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full">
                <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1b1e23] text-[14px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
                  <p className="leading-[24px] overflow-hidden text-ellipsis">Email address</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative rounded-[14px] shrink-0 w-full">
                <div className="bg-white h-[48px] max-h-[48px] min-h-[48px] relative rounded-[14px] shrink-0 w-full">
                  <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[14px]" />
                  <div className="flex flex-row items-center max-h-[inherit] min-h-[inherit] size-full">
                    <div className="content-stretch flex items-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative size-full">
                      <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px relative">
                        <div className="relative shrink-0 size-[20px]">
                          <div className="absolute inset-0">
                            <div className="absolute inset-[18.75%_10.42%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.5px_-4.5px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgVector}')` }}>
                              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.8333 12.5">
                                <path d={svgPaths.p317ae600} fill="#16181D" />
                              </svg>
                            </div>
                          </div>
                        </div>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="janedone@gmail.com"
                          className="flex flex-[1_0_0] font-['Geist:Regular',sans-serif] font-normal min-h-px min-w-px bg-transparent border-none outline-none text-[#1b1e23] text-[13px] tracking-[-0.6px] placeholder:text-[#828282]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={handleEmailContinue}
          className="bg-[#0a7b67] max-h-[48px] min-h-[48px] relative rounded-[100000000px] shrink-0 w-full hover:bg-[#085f4f] transition-colors"
        >
          <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative w-full">
              <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[13px] text-center text-white tracking-[-0.6px] whitespace-nowrap">
                <p className="leading-[20px]">Continue</p>
              </div>
            </div>
          </div>
        </button>

        {/* Terms and Privacy */}
        <div className="flex flex-col font-['Geist:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6c7689] text-[0px] text-center tracking-[-0.6px] w-full max-w-[338px]">
          <p className="text-[13px] leading-[20px]">
            <span className="text-[#828282]">By continuing, you agree to </span>
            <a 
              className="cursor-pointer font-['Geist:Medium',sans-serif] text-[#2dcea0] hover:underline" 
              href="#" 
              onClick={(e) => e.preventDefault()}
            >
              Homebase's Terms of Service & Privacy Policy
            </a>
            <span className="font-['Geist:Medium',sans-serif] text-[#2dcea0]">.</span>
          </p>
        </div>
      </div>
    </div>
  );
}