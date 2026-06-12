import { X } from 'lucide-react';
import svgPaths from "../../imports/svg-ozanl89iyq";
import { useState, useRef, KeyboardEvent } from 'react';

interface OTPModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  onLoginSuccess?: () => void;
}

function EnvelopeIcon() {
  return (
    <div className="relative shrink-0 size-[48px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector" />
      </svg>
      <div className="absolute inset-[21.88%_12.5%_43.75%_12.5%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 16.5">
          <path d="M36 0L18 16.5L0 0H36Z" fill="#0A7B67" opacity="0.2" />
        </svg>
      </div>
      <div className="absolute inset-[21.88%_12.5%]">
        <div className="absolute inset-[-2.96%_-2.22%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.6 28.6">
            <path d={svgPaths.p7936d80} stroke="#0A7B67" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[21.88%_12.5%_43.75%_12.5%]">
        <div className="absolute inset-[-4.85%_-2.22%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.6 18.1">
            <path d={svgPaths.p9a51d80} stroke="#0A7B67" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function OTPModal({ isOpen, onClose, email, onLoginSuccess }: OTPModalProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  if (!isOpen) return null;

  const handleChange = (index: number, value: string) => {
    // Only accept numbers
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    // Move to previous input on backspace if current input is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    const newOtp = [...otp];
    
    for (let i = 0; i < pastedData.length; i++) {
      if (/^\d$/.test(pastedData[i])) {
        newOtp[i] = pastedData[i];
      }
    }
    
    setOtp(newOtp);
    
    // Focus on the next empty input or the last one
    const nextEmptyIndex = newOtp.findIndex(val => !val);
    if (nextEmptyIndex !== -1) {
      inputRefs.current[nextEmptyIndex]?.focus();
    } else {
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = () => {
    const otpCode = otp.join('');
    console.log('Verifying OTP:', otpCode);
    // Add verification logic here
    if (onLoginSuccess) {
      onLoginSuccess();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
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
          onClick={onClose}
          className="absolute top-[20px] right-[20px] text-[#828282] hover:text-[#1b1e23] transition-colors"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {/* Content */}
        <div className="content-stretch flex flex-col gap-[20px] items-center justify-center relative shrink-0 w-full">
          <EnvelopeIcon />
          
          {/* Header */}
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 text-center w-full">
            <p className="font-['Geist:Bold',sans-serif] font-bold leading-[28.8px] min-w-full relative shrink-0 text-[#16181d] text-[24px] tracking-[-1px] w-[min-content]">
              Check your inbox
            </p>
            <p className="font-['Geist:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#6c7689] text-[14px] tracking-[-0.6px]">
              We sent a code to{' '}
              <span className="font-['Geist:Bold',sans-serif] font-bold">{email}</span>
            </p>
          </div>
        </div>

        {/* OTP Input Fields */}
        <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full">
          {otp.map((digit, index) => (
            <div key={index} className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[51px]">
              <div className="bg-white h-[48px] max-h-[48px] min-h-[48px] relative rounded-[14px] shrink-0 w-full">
                <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[14px]" />
                <div className="flex flex-row items-center max-h-[inherit] min-h-[inherit] size-full">
                  <div className="content-stretch flex items-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative size-full">
                    <input
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      className="w-full font-['Geist:Regular',sans-serif] font-normal text-center text-[#16181d] text-[13px] tracking-[-0.6px] bg-transparent border-none outline-none placeholder:text-[#a4aab7]"
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verify Button */}
        <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-full">
          <button
            onClick={handleVerify}
            className="bg-[#0a7b67] max-h-[48px] min-h-[48px] relative rounded-[100000000px] shrink-0 w-full hover:bg-[#085f4f] transition-colors"
          >
            <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative w-full">
                <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[13px] text-center text-white tracking-[-0.6px]">
                  <p className="leading-[20px]">Verify</p>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}