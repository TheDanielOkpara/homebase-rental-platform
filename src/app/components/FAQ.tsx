import { useState } from 'react';

interface FAQItem {
  question: string;
  answer?: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What is escrow and why does my rent go there instead of the landlord?',
    answer: "Escrow is a secure holding account managed by Homebase, not the landlord. When you pay your rent, the money sits there, fully protected, until you physically move into the property and confirm it on the platform.\n\nOnly after your confirmation does the landlord receive the funds. This means you can never be in a situation where you've paid and the landlord disappears or refuses to give you access.",
  },
  {
    question: 'What happens if I pay but the landlord refuses to give me the keys?',
    answer: "Your money stays in escrow. We immediately investigate the situation, contact the landlord on your behalf, and if access is not granted within the agreed timeframe, we refund you in full. No questions asked. We also blacklist the landlord from the platform.",
  },
  {
    question: 'Is my BVN or NIN safe? What do you do with my documents?',
    answer: "Your documents are encrypted at rest using bank-grade AES-256 encryption and are only accessed by our KYC verification team. We never sell your data to third parties. Your BVN is used solely to verify your identity — we do not use it to initiate any transactions.",
  },
  {
    question: 'Does Homebase charge tenants any fees?',
    answer: "No. Homebase is completely free for tenants. You pay only your rent — nothing more. Property managers pay a small service fee when a lease is completed successfully.",
  },
  {
    question: 'How long does verification take?',
    answer: "Identity verification typically takes 2–4 hours during business hours. Once verified, your profile is permanently approved and you can apply to any listing instantly.",
  },
  {
    question: 'What happens if I pay and then change my mind?',
    answer: "If you change your mind before moving in, you can cancel your booking. Refund terms depend on how close to the move-in date you cancel — full details are outlined in your lease agreement before you sign.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="w-full py-20 md:py-28 px-5 md:px-10 bg-[#F7F6F3]">
      <div className="max-w-[1280px] mx-auto">

        {/* Header */}
        <div className="flex flex-col gap-3 mb-10 md:mb-12 max-w-[540px]">
          <span className="inline-flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[11px] text-[#0a7b67] tracking-[0.15em] uppercase">
            <span className="w-4 h-px bg-[#0a7b67]" />
            Frequently asked questions
          </span>
          <h2 className="font-['Geist:Bold',sans-serif] text-[28px] md:text-[40px] text-[#0D1117] tracking-[-1.5px] md:tracking-[-2px] leading-[1.1]">
            Questions we{' '}
            <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', color: '#0a7b67' }}>
              know
            </em>{' '}
            you're already asking
          </h2>
        </div>

        {/* Accordion list */}
        <div className="flex flex-col divide-y divide-black/[0.06]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index}>
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 py-6 md:py-7 text-left group"
                >
                  <span
                    className={`font-['Geist:Semibold',sans-serif] text-[16px] md:text-[18px] tracking-[-0.5px] leading-snug transition-colors duration-200 ${
                      isOpen ? 'text-[#0a7b67]' : 'text-[#0D1117] group-hover:text-[#0a7b67]'
                    }`}
                  >
                    {faq.question}
                  </span>

                  {/* +/− toggle */}
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      isOpen
                        ? 'bg-[#0a7b67] text-white'
                        : 'bg-[#F0F0EE] text-[#6B7280] group-hover:bg-[#E8FAF7] group-hover:text-[#0a7b67]'
                    }`}
                  >
                    <svg
                      width="12" height="12" viewBox="0 0 12 12" fill="none"
                      className={`transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${isOpen ? 'rotate-45' : 'rotate-0'}`}
                    >
                      <path d="M6 1V11M1 6H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </span>
                </button>

                {/* Answer */}
                <div
                  className="overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  style={{ maxHeight: isOpen ? 600 : 0 }}
                >
                  {faq.answer ? (
                    <div className="pb-7 pr-12">
                      {faq.answer.split('\n\n').map((para, i) => (
                        <p
                          key={i}
                          className={`font-['Geist:Regular',sans-serif] text-[15px] md:text-[16px] text-[#5A6270] tracking-[-0.3px] leading-[1.7] ${
                            i > 0 ? 'mt-4' : ''
                          }`}
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div className="pb-7 pr-12">
                      <p className="font-['Geist:Regular',sans-serif] text-[15px] md:text-[16px] text-[#9CA3AF] tracking-[-0.3px] leading-[1.7] italic">
                        Answer coming soon.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
