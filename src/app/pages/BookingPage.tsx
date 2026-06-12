import { useParams, useNavigate } from 'react-router';
import { useState, useEffect, useRef } from 'react';
import { Header } from '../components/Header';
import { useUser } from '../context/UserContext';
import { propertiesData } from '../data/properties';

// ── Inline SVG atoms ──────────────────────────────────────────────────────────
const IconBack = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M9.5 12L4.5 7.5L9.5 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconBed = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M1.5 8V5C1.5 4.17 2.17 3.5 3 3.5h7c.83 0 1.5.67 1.5 1.5v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M1 8h11v2.5a.5.5 0 01-.5.5h-10a.5.5 0 01-.5-.5V8z" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M5.5 6H3.5V5h2v1zM9.5 6H7.5V5h2v1z" stroke="currentColor" strokeWidth="1.1"/>
  </svg>
);
const IconBath = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M2.5 6.5h8v3a2 2 0 01-2 2h-4a2 2 0 01-2-2v-3z" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M2.5 6.5V3a1 1 0 011-1h1a1 1 0 011 1v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);
const IconPin = () => (
  <svg width="12" height="13" viewBox="0 0 12 13" fill="none">
    <path d="M6 1C3.79 1 2 2.79 2 5c0 3 4 7.5 4 7.5S10 8 10 5c0-2.21-1.79-4-4-4z" stroke="currentColor" strokeWidth="1.2"/>
    <circle cx="6" cy="5" r="1.25" stroke="currentColor" strokeWidth="1.1"/>
  </svg>
);
const IconCalendar = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1.5" y="2.5" width="11" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M1.5 5.5h11M4.5 1.5v2M9.5 1.5v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);
const IconClock = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M7 4.5V7L9 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconShield = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M7 1.5L2 3.5v4c0 3 2.5 4.5 5 5 2.5-.5 5-2 5-5v-4L7 1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="M5 7l1.5 1.5L9 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconCard = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <rect x="1.5" y="3.5" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M1.5 6.5h12" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M4 9.5h2M8 9.5h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);
const IconSend = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
    <path d="M1.5 7.5L13.5 1.5L7.5 13.5L6.5 8.5L1.5 7.5z" stroke="white" strokeWidth="1.3" strokeLinejoin="round"/>
  </svg>
);
const IconCheck = () => (
  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
    <path d="M1 4L3.5 6.5L9 1" stroke="#4DF0C7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconEdit = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M9.5 2L11 3.5L4.5 10H3V8.5L9.5 2z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/>
  </svg>
);
const IconX = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

// ── Types ─────────────────────────────────────────────────────────────────────
type Message = {
  id: number;
  type: 'system' | 'user' | 'manager' | 'booking-details' | 'payment-summary' | 'success';
  text?: string;
  time: string;
  data?: Record<string, unknown>;
};

// ── Main component ────────────────────────────────────────────────────────────
export function BookingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { userProfile, isLoggedIn } = useUser();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState('');
  const [moveInDate, setMoveInDate] = useState('');
  const [leaseDuration, setLeaseDuration] = useState('12');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const property = propertiesData.find((p) => p.id === id);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  useEffect(() => {
    if (!property) return;
    const t1 = setTimeout(() => {
      setMessages([{
        id: 1,
        type: 'system',
        text: `Booking started for ${property.title}`,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      }]);
    }, 300);
    const t2 = setTimeout(() => {
      setMessages((prev) => [...prev, {
        id: 2,
        type: 'manager',
        text: `Hi ${userProfile?.fullName || 'there'}! I'm ${property.propertyManager.name}. I'd be happy to help you secure this property. When would you like to move in?`,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      }]);
    }, 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [property, userProfile]);

  if (!isLoggedIn || !property) {
    navigate('/');
    return null;
  }

  const priceNumber = parseInt(property.price.replace(/[^0-9]/g, ''));
  const cautionDeposit = priceNumber * 0.1;
  const serviceFee = 50000;
  const totalAmount = priceNumber + cautionDeposit + serviceFee;

  const fmtNum = (n: number) => `₦${n.toLocaleString()}`;

  const handleSendMessage = () => {
    if (!message.trim()) return;
    setMessages((prev) => [...prev, {
      id: prev.length + 1,
      type: 'user',
      text: message,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    }]);
    setMessage('');
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        id: prev.length + 1,
        type: 'manager',
        text: `Thanks for your message! I'll get back to you shortly.`,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      }]);
    }, 1000);
  };

  const handleSetDates = () => {
    if (!moveInDate) { setShowDatePicker(true); return; }
    setMessages((prev) => [...prev,
      { id: prev.length + 1, type: 'system', text: 'Booking details confirmed', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) },
      { id: prev.length + 2, type: 'booking-details', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }), data: { moveInDate, leaseDuration } },
      { id: prev.length + 3, type: 'payment-summary', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }), data: { priceNumber, cautionDeposit, serviceFee, totalAmount } },
    ]);
    setBookingConfirmed(true);
    setShowDatePicker(false);
  };

  const handlePayment = () => {
    setMessages((prev) => [...prev, { id: prev.length + 1, type: 'system', text: 'Processing payment…', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }]);
    setTimeout(() => {
      setMessages((prev) => [...prev,
        { id: prev.length + 1, type: 'success', text: 'Payment received and secured in escrow', time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) },
        { id: prev.length + 2, type: 'manager', text: `Excellent! Your payment is secured in escrow. I'll prepare the lease agreement and contact you within 24 hours to schedule a property viewing.`, time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) },
      ]);
      setPaymentComplete(true);
    }, 2000);
  };

  const handleCancel = () => {
    if (window.confirm('Cancel this booking?')) navigate(`/property/${id}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] flex flex-col">
      <Header />

      {/* ── Sticky property sub-header ─────────────────────────────────── */}
      <div
        className="fixed top-[68px] left-0 right-0 z-40"
        style={{ background: 'rgba(247,246,243,0.92)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(10,123,103,0.08)' }}
      >
        <div className="max-w-[760px] mx-auto px-5 py-3">
          <button
            onClick={() => navigate(`/property/${id}`)}
            className="flex items-center gap-1.5 font-['Geist:Regular',sans-serif] text-[12px] text-[#6b7f78] hover:text-[#0a7b67] tracking-[-0.3px] transition-colors mb-3 group"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform duration-200">
              <IconBack />
            </span>
            Back to property
          </button>

          <div className="flex gap-4 items-center">
            {/* Bezel image */}
            <div className="p-[1.5px] rounded-[14px] flex-shrink-0" style={{ background: 'rgba(10,123,103,0.06)', boxShadow: '0 0 0 1px rgba(10,123,103,0.1)' }}>
              <div className="rounded-[12.5px] overflow-hidden w-[60px] h-[60px]">
                <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="font-['Geist:Bold',sans-serif] text-[16px] text-[#0D1117] tracking-[-0.6px] truncate">
                {property.title}
              </h1>
              <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                <span className="flex items-center gap-1 text-[#6b7f78]">
                  <IconPin />
                  <span className="font-['Geist:Regular',sans-serif] text-[12px] tracking-[-0.2px]">{property.location}</span>
                </span>
                <span className="flex items-center gap-1 text-[#0a7b67]">
                  <IconBed />
                  <span className="font-['Geist:Medium',sans-serif] text-[12px]">{property.bedrooms}</span>
                </span>
                <span className="flex items-center gap-1 text-[#0a7b67]">
                  <IconBath />
                  <span className="font-['Geist:Medium',sans-serif] text-[12px]">{property.bathrooms}</span>
                </span>
                <span className="font-['Geist:Bold',sans-serif] text-[13px] text-[#0a7b67] tracking-[-0.5px]">
                  {property.price.split('/')[0]}/yr
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Chat messages ─────────────────────────────────────────────── */}
      <div className="flex-1 pt-[168px] pb-[90px] overflow-y-auto">
        <div className="max-w-[760px] mx-auto px-5 py-6 flex flex-col gap-4">
          {messages.map((msg) => {

            // System pill
            if (msg.type === 'system') return (
              <div key={msg.id} className="flex justify-center">
                <span
                  className="font-['Geist:Medium',sans-serif] text-[11px] text-[#6b7f78] tracking-[-0.2px] px-4 py-1.5 rounded-full"
                  style={{ background: 'rgba(10,123,103,0.06)', border: '1px solid rgba(10,123,103,0.1)' }}
                >
                  {msg.text}
                </span>
              </div>
            );

            // Success banner
            if (msg.type === 'success') return (
              <div key={msg.id} className="flex justify-center">
                <div
                  className="flex items-center gap-2.5 px-5 py-3 rounded-[14px]"
                  style={{ background: 'rgba(77,240,199,0.1)', border: '1px solid rgba(77,240,199,0.25)' }}
                >
                  <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(77,240,199,0.2)' }}>
                    <IconCheck />
                  </span>
                  <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#025042] tracking-[-0.3px]">{msg.text}</p>
                </div>
              </div>
            );

            // Booking details card
            if (msg.type === 'booking-details') return (
              <div key={msg.id} className="flex justify-center">
                <div className="w-full max-w-[480px] p-[1.5px] rounded-[20px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
                  <div className="rounded-[18.5px] overflow-hidden bg-white p-5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">Booking Details</span>
                      <button onClick={() => setShowDatePicker(true)} className="text-[#0a7b67] hover:text-[#025042] transition-colors p-1">
                        <IconEdit />
                      </button>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-start gap-3 p-3 rounded-[12px]" style={{ background: '#F7F6F3' }}>
                        <span className="text-[#0a7b67] mt-0.5"><IconCalendar /></span>
                        <div>
                          <p className="font-['Geist:Regular',sans-serif] text-[10px] text-[#9aab9f] tracking-[0.1em] uppercase mb-0.5">Move-in date</p>
                          <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px]">
                            {new Date(msg.data!.moveInDate as string).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-[12px]" style={{ background: '#F7F6F3' }}>
                        <span className="text-[#0a7b67] mt-0.5"><IconClock /></span>
                        <div>
                          <p className="font-['Geist:Regular',sans-serif] text-[10px] text-[#9aab9f] tracking-[0.1em] uppercase mb-0.5">Lease duration</p>
                          <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px]">{msg.data!.leaseDuration as string} months</p>
                        </div>
                      </div>
                      {userProfile && (
                        <div className="pt-3 border-t" style={{ borderColor: 'rgba(10,123,103,0.08)' }}>
                          <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#9aab9f] tracking-[-0.2px] mb-1">Tenant</p>
                          <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px]">
                            {userProfile.fullName} · {userProfile.phone}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );

            // Payment summary card
            if (msg.type === 'payment-summary') return (
              <div key={msg.id} className="flex justify-center">
                <div className="w-full max-w-[480px] p-[1.5px] rounded-[20px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
                  <div className="rounded-[18.5px] overflow-hidden bg-white p-5">
                    <span className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px] block mb-4">Payment Summary</span>
                    <div className="flex flex-col gap-2 mb-4">
                      {[
                        { label: 'Annual rent', value: fmtNum(msg.data!.priceNumber as number) },
                        { label: 'Caution deposit (10%)', value: fmtNum(msg.data!.cautionDeposit as number) },
                        { label: 'Service fee', value: fmtNum(msg.data!.serviceFee as number) },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between">
                          <span className="font-['Geist:Regular',sans-serif] text-[13px] text-[#6b7f78] tracking-[-0.3px]">{label}</span>
                          <span className="font-['Geist:Medium',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.4px]">{value}</span>
                        </div>
                      ))}
                      <div className="flex justify-between pt-3 border-t" style={{ borderColor: 'rgba(10,123,103,0.1)' }}>
                        <span className="font-['Geist:Bold',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.5px]">Total</span>
                        <span className="font-['Geist:Bold',sans-serif] text-[15px] text-[#0a7b67] tracking-[-0.6px]">{fmtNum(msg.data!.totalAmount as number)}</span>
                      </div>
                    </div>

                    {/* Escrow note */}
                    <div
                      className="flex items-start gap-2.5 p-3 rounded-[12px] mb-4"
                      style={{ background: 'rgba(77,240,199,0.07)', border: '1px solid rgba(77,240,199,0.18)' }}
                    >
                      <span className="text-[#0a7b67] mt-0.5 flex-shrink-0"><IconShield /></span>
                      <p className="font-['Geist:Regular',sans-serif] text-[11px] text-[#025042] leading-[1.5] tracking-[-0.2px]">
                        Payment held in escrow. Full refund guaranteed if the property doesn't meet requirements.
                      </p>
                    </div>

                    {!paymentComplete && (
                      <button
                        onClick={handlePayment}
                        className="group w-full flex items-center justify-between pl-5 pr-2 py-2 rounded-full font-['Geist:Medium',sans-serif] text-[13px] text-white tracking-[-0.3px] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
                        style={{ background: '#0a7b67' }}
                      >
                        <span className="flex items-center gap-2">
                          <IconCard />
                          Confirm & Pay {fmtNum(msg.data!.totalAmount as number)}
                        </span>
                        <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(255,255,255,0.18)' }}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M2 8L8 2M8 2H3M8 2V7" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );

            // Manager bubble
            if (msg.type === 'manager') return (
              <div key={msg.id} className="flex items-end gap-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white font-['Geist:Bold',sans-serif] text-[12px]"
                  style={{ background: 'linear-gradient(135deg, #0a7b67 0%, #025042 100%)' }}
                >
                  {property.propertyManager.name.charAt(0)}
                </div>
                <div className="max-w-[72%]">
                  <p className="font-['Geist:Medium',sans-serif] text-[11px] text-[#9aab9f] tracking-[-0.2px] mb-1.5 ml-1">
                    {property.propertyManager.name}
                  </p>
                  <div
                    className="px-4 py-3 rounded-[16px] rounded-tl-[4px]"
                    style={{ background: 'white', boxShadow: '0 1px 4px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.04)' }}
                  >
                    <p className="font-['Geist:Regular',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.3px] leading-[1.6]">{msg.text}</p>
                    <p className="font-['Geist:Regular',sans-serif] text-[10px] text-[#9aab9f] tracking-[-0.2px] mt-1.5">{msg.time}</p>
                  </div>
                </div>
              </div>
            );

            // User bubble
            if (msg.type === 'user') return (
              <div key={msg.id} className="flex justify-end">
                <div
                  className="max-w-[72%] px-4 py-3 rounded-[16px] rounded-tr-[4px]"
                  style={{ background: '#0a7b67' }}
                >
                  <p className="font-['Geist:Regular',sans-serif] text-[13px] text-white tracking-[-0.3px] leading-[1.6]">{msg.text}</p>
                  <p className="font-['Geist:Regular',sans-serif] text-[10px] text-white/60 tracking-[-0.2px] mt-1.5 text-right">{msg.time}</p>
                </div>
              </div>
            );

            return null;
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ── Date picker modal ──────────────────────────────────────────── */}
      {showDatePicker && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
          onClick={() => setShowDatePicker(false)}
        >
          <div
            className="bg-white rounded-t-[28px] md:rounded-[24px] p-7 w-full md:max-w-[400px] md:mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-['Geist:Bold',sans-serif] text-[18px] text-[#0D1117] tracking-[-0.7px]">
                Move-in details
              </h3>
              <button
                onClick={() => setShowDatePicker(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#6b7f78] hover:text-[#0D1117] transition-colors"
                style={{ background: 'rgba(10,123,103,0.06)' }}
              >
                <IconX />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">Move-in Date</label>
                <div className="p-[1.5px] rounded-[14px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
                  <input
                    type="date"
                    value={moveInDate}
                    onChange={(e) => setMoveInDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3.5 bg-white rounded-[12.5px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-['Geist:Medium',sans-serif] text-[13px] text-[#1a2520] tracking-[-0.3px]">Lease Duration</label>
                <div className="p-[1.5px] rounded-[14px]" style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}>
                  <select
                    value={leaseDuration}
                    onChange={(e) => setLeaseDuration(e.target.value)}
                    className="w-full px-4 py-3.5 bg-white rounded-[12.5px] font-['Geist:Regular',sans-serif] text-[14px] text-[#0D1117] tracking-[-0.3px] outline-none"
                  >
                    <option value="6">6 months</option>
                    <option value="12">12 months</option>
                    <option value="24">24 months</option>
                    <option value="36">36 months</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleSetDates}
                disabled={!moveInDate}
                className="group mt-1 flex items-center justify-between pl-5 pr-2 py-2 rounded-full font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.3px] disabled:opacity-40 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
                style={{ background: '#0a7b67' }}
              >
                <span>Confirm details</span>
                <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.18)' }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 8L8 2M8 2H3M8 2V7" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Fixed bottom bar ───────────────────────────────────────────── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40"
        style={{ background: 'rgba(247,246,243,0.95)', backdropFilter: 'blur(16px)', borderTop: '1px solid rgba(10,123,103,0.08)' }}
      >
        <div className="max-w-[760px] mx-auto px-5 py-4">
          {!bookingConfirmed ? (
            <button
              onClick={handleSetDates}
              className="group w-full flex items-center justify-between pl-5 pr-2 py-2 rounded-full font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.3px] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
              style={{ background: '#0a7b67' }}
            >
              <span className="flex items-center gap-2">
                <IconCalendar />
                Set move-in date
              </span>
              <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.18)' }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 8L8 2M8 2H3M8 2V7" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button>
          ) : paymentComplete ? (
            <div className="flex gap-2">
              <div
                className="flex-1 p-[1.5px] rounded-full"
                style={{ background: 'rgba(10,123,103,0.08)', boxShadow: '0 0 0 1px rgba(10,123,103,0.12)' }}
              >
                <div className="flex items-center bg-white rounded-full overflow-hidden pl-4 pr-2 py-1.5">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Message property manager…"
                    className="flex-1 bg-transparent font-['Geist:Regular',sans-serif] text-[13px] text-[#0D1117] tracking-[-0.3px] outline-none placeholder:text-[#9aab9f]"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                    className="w-8 h-8 rounded-full flex items-center justify-center disabled:opacity-40 transition-all active:scale-95"
                    style={{ background: '#0a7b67' }}
                  >
                    <IconSend />
                  </button>
                </div>
              </div>
              <button
                onClick={handleCancel}
                className="px-4 py-2.5 rounded-full font-['Geist:Medium',sans-serif] text-[12px] text-[#6b7f78] hover:text-red-600 tracking-[-0.3px] transition-colors ring-1 ring-black/[0.06] hover:ring-red-200 bg-white"
              >
                Cancel
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
