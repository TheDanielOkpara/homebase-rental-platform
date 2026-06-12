import { X, Calendar, User, Mail, Phone, CheckCircle2, MessageCircle, CreditCard, Send, Paperclip, Shield } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyTitle: string;
  propertyPrice: string;
  propertyLocation: string;
  propertyManager: string;
  initialTab?: 'details' | 'chat' | 'payment';
}

export function BookingModal({ isOpen, onClose, propertyTitle, propertyPrice, propertyLocation, propertyManager, initialTab = 'details' }: BookingModalProps) {
  const { userProfile } = useUser();
  const [activeTab, setActiveTab] = useState<'details' | 'chat' | 'payment'>(initialTab);
  const [moveInDate, setMoveInDate] = useState('');
  const [leaseDuration, setLeaseDuration] = useState('12');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'manager',
      text: `Hello! Thank you for your interest in ${propertyTitle}. How can I help you?`,
      time: '10:30 AM'
    }
  ]);

  // Reset to initialTab when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'user',
        text: message,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }]);
      setMessage('');
    }
  };

  const handleCloseModal = () => {
    setActiveTab('details');
    setMoveInDate('');
    setLeaseDuration('12');
    setAdditionalNotes('');
    setMessage('');
    onClose();
  };

  // Main Booking Interface
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto"
      onClick={handleCloseModal}
    >
      <div className="absolute inset-0 bg-[rgba(26,26,26,0.3)]" />

      <div
        className="relative bg-white content-stretch flex flex-col items-start rounded-[20px] w-[calc(100%-20px)] max-w-[900px] mx-[10px] my-8 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div aria-hidden="true" className="absolute border border-[#eaf4ff] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.15)]" />

        <button
          onClick={handleCloseModal}
          className="absolute top-[20px] right-[20px] text-[#828282] hover:text-[#1b1e23] transition-colors z-10"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="w-full p-6 pb-4 border-b border-[#e8eaec]">
          <h2 className="font-['Geist:Bold',sans-serif] text-[24px] text-[#1b1e23] tracking-[-1px] mb-1">
            Book {propertyTitle}
          </h2>
          <p className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px] leading-[22px]">
            {propertyLocation} • {propertyPrice.split('/')[0]}/year
          </p>
        </div>

        {/* Tabs */}
        <div className="w-full px-6 border-b border-[#e8eaec]">
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('details')}
              className={`px-4 py-3 font-['Geist:Medium',sans-serif] text-[14px] tracking-[-0.5px] transition-colors border-b-2 ${
                activeTab === 'details'
                  ? 'border-[#0a7b67] text-[#0a7b67]'
                  : 'border-transparent text-[#6d7179] hover:text-[#1b1e23]'
              }`}
            >
              Booking Details
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`px-4 py-3 font-['Geist:Medium',sans-serif] text-[14px] tracking-[-0.5px] transition-colors border-b-2 flex items-center gap-2 ${
                activeTab === 'chat'
                  ? 'border-[#0a7b67] text-[#0a7b67]'
                  : 'border-transparent text-[#6d7179] hover:text-[#1b1e23]'
              }`}
            >
              <MessageCircle size={16} />
              Chat with Owner
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('payment')}
              className={`px-4 py-3 font-['Geist:Medium',sans-serif] text-[14px] tracking-[-0.5px] transition-colors border-b-2 flex items-center gap-2 ${
                activeTab === 'payment'
                  ? 'border-[#0a7b67] text-[#0a7b67]'
                  : 'border-transparent text-[#6d7179] hover:text-[#1b1e23]'
              }`}
            >
              <CreditCard size={16} />
              Payment
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="w-full flex-1 overflow-y-auto px-6 py-5">
          {/* Details Tab */}
          {activeTab === 'details' && (
            <div className="space-y-5">
              {/* User Info Summary */}
              <div className="bg-[#f8f9fa] rounded-[12px] p-4 border border-[#e8eaec]">
                <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#6d7179] tracking-[-0.4px] mb-3 uppercase">
                  Your Information
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px]">Name</span>
                    <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px]">{userProfile?.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px]">Email</span>
                    <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px]">{userProfile?.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px]">Phone</span>
                    <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px]">{userProfile?.phone}</span>
                  </div>
                </div>
              </div>

              {/* Move-in Date */}
              <div className="w-full">
                <label className="flex items-center gap-1.5 font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-2">
                  <Calendar size={15} className="text-[#0a7b67]" />
                  Preferred Move-in Date
                </label>
                <input
                  type="date"
                  value={moveInDate}
                  onChange={(e) => setMoveInDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 bg-white border border-[#eeeff1] rounded-[14px] font-['Geist:Regular',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.4px] outline-none focus:border-[#0a7b67] focus:ring-1 focus:ring-[#0a7b67] transition-all"
                />
              </div>

              {/* Lease Duration */}
              <div className="w-full">
                <label className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-2 block">
                  Lease Duration
                </label>
                <select
                  value={leaseDuration}
                  onChange={(e) => setLeaseDuration(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#eeeff1] rounded-[14px] font-['Geist:Regular',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.4px] outline-none focus:border-[#0a7b67] focus:ring-1 focus:ring-[#0a7b67] transition-all"
                >
                  <option value="6">6 months</option>
                  <option value="12">12 months (1 year)</option>
                  <option value="24">24 months (2 years)</option>
                  <option value="36">36 months (3 years)</option>
                </select>
              </div>

              {/* Price Summary */}
              <div className="bg-[#f4f8f7] rounded-[12px] p-4">
                <div className="flex justify-between items-center mb-3 pb-3 border-b border-[#e8eaec]">
                  <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px]">Annual Rent</span>
                  <span className="font-['Geist:Semibold',sans-serif] text-[16px] text-[#1b1e23] tracking-[-0.6px]">{propertyPrice.split('/')[0]}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Shield size={14} className="text-[#0a7b67] mt-0.5 flex-shrink-0" />
                  <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#374151] leading-[18px] tracking-[-0.3px]">
                    Payment is processed securely through our platform with full escrow protection.
                  </p>
                </div>
              </div>

              {/* Additional Notes */}
              <div className="w-full">
                <label className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-2 block">
                  Message to Property Manager (Optional)
                </label>
                <textarea
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="Any questions or special requests..."
                  rows={3}
                  className="w-full px-4 py-3 bg-white border border-[#eeeff1] rounded-[14px] font-['Geist:Regular',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.4px] outline-none focus:border-[#0a7b67] focus:ring-1 focus:ring-[#0a7b67] transition-all placeholder:text-[#9ca3af] resize-none"
                />
              </div>
            </div>
          )}

          {/* Chat Tab */}
          {activeTab === 'chat' && (
            <div className="flex flex-col h-[500px]">
              {/* Chat Header */}
              <div className="bg-[#f8f9fa] rounded-[12px] p-4 mb-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0a7b67] to-[#025042] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="font-['Geist:Semibold',sans-serif] text-white text-[16px]">
                    {propertyManager.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-['Geist:Semibold',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px]">
                    {propertyManager}
                  </p>
                  <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#6d7179] tracking-[-0.4px]">
                    Property Manager • Usually replies within an hour
                  </p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[75%] rounded-[12px] px-4 py-2.5 ${
                        msg.sender === 'user'
                          ? 'bg-[#0a7b67] text-white'
                          : 'bg-[#f8f9fa] text-[#1b1e23]'
                      }`}
                    >
                      <p className="font-['Geist:Regular',sans-serif] text-[14px] tracking-[-0.4px] leading-[20px]">
                        {msg.text}
                      </p>
                      <p
                        className={`font-['Geist:Regular',sans-serif] text-[11px] tracking-[-0.3px] mt-1 ${
                          msg.sender === 'user' ? 'text-white/70' : 'text-[#9ca3af]'
                        }`}
                      >
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex gap-2">
                <button className="p-3 hover:bg-[#f8f9fa] rounded-full transition-colors" aria-label="Attach file">
                  <Paperclip size={18} className="text-[#6d7179]" />
                </button>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 bg-[#f8f9fa] border border-[#eeeff1] rounded-full font-['Geist:Regular',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.4px] outline-none focus:border-[#0a7b67] focus:ring-1 focus:ring-[#0a7b67] transition-all placeholder:text-[#9ca3af]"
                />
                <button
                  onClick={handleSendMessage}
                  className="p-3 bg-[#0a7b67] hover:bg-[#025042] rounded-full transition-colors"
                  aria-label="Send message"
                >
                  <Send size={18} className="text-white" />
                </button>
              </div>
            </div>
          )}

          {/* Payment Tab */}
          {activeTab === 'payment' && (
            <div className="space-y-5">
              {/* Payment Summary */}
              <div className="bg-[#f8f9fa] rounded-[12px] p-5 border border-[#e8eaec]">
                <p className="font-['Geist:Semibold',sans-serif] text-[16px] text-[#1b1e23] tracking-[-0.6px] mb-4">
                  Payment Summary
                </p>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px]">Annual Rent</span>
                    <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px]">{propertyPrice.split('/')[0]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px]">Service Fee</span>
                    <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px]">NGN 50,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-['Geist:Regular',sans-serif] text-[14px] text-[#6d7179] tracking-[-0.4px]">Caution Deposit</span>
                    <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px]">
                      {(() => {
                        const price = parseInt(propertyPrice.replace(/[^0-9]/g, ''));
                        return `NGN ${(price * 0.1).toLocaleString()}`;
                      })()}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#e8eaec] flex justify-between">
                    <span className="font-['Geist:Semibold',sans-serif] text-[16px] text-[#1b1e23] tracking-[-0.6px]">Total Amount</span>
                    <span className="font-['Geist:Bold',sans-serif] text-[18px] text-[#0a7b67] tracking-[-0.8px]">
                      {(() => {
                        const price = parseInt(propertyPrice.replace(/[^0-9]/g, ''));
                        const total = price + 50000 + (price * 0.1);
                        return `NGN ${total.toLocaleString()}`;
                      })()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <p className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px] mb-3">
                  Select Payment Method
                </p>
                <div className="space-y-2">
                  <button className="w-full border border-[#0a7b67] bg-[#f4f8f7] rounded-[14px] p-4 flex items-center justify-between transition-all">
                    <div className="flex items-center gap-3">
                      <CreditCard size={20} className="text-[#0a7b67]" />
                      <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px]">Card Payment</span>
                    </div>
                    <div className="w-4 h-4 rounded-full border-2 border-[#0a7b67] bg-[#0a7b67] flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                  </button>
                  <button className="w-full border border-[#eeeff1] rounded-[14px] p-4 flex items-center justify-between hover:border-[#0a7b67] transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded bg-[#f8f9fa] flex items-center justify-center">
                        <span className="font-['Geist:Bold',sans-serif] text-[10px] text-[#0a7b67]">₦</span>
                      </div>
                      <span className="font-['Geist:Medium',sans-serif] text-[14px] text-[#1b1e23] tracking-[-0.5px]">Bank Transfer</span>
                    </div>
                    <div className="w-4 h-4 rounded-full border-2 border-[#d1d5db]" />
                  </button>
                </div>
              </div>

              {/* Security Note */}
              <div className="bg-[#f4f8f7] rounded-[12px] p-4 flex items-start gap-3">
                <Shield size={16} className="text-[#0a7b67] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-['Geist:Medium',sans-serif] text-[13px] text-[#025042] tracking-[-0.4px] mb-1">
                    100% Secure Payment
                  </p>
                  <p className="font-['Geist:Regular',sans-serif] text-[12px] text-[#374151] leading-[18px] tracking-[-0.3px]">
                    Your payment is held securely in escrow until you confirm the property meets all agreed requirements. Full refund if criteria isn't met.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="w-full px-6 py-5 border-t border-[#e8eaec]">
          {activeTab === 'details' && (
            <button
              onClick={() => setActiveTab('chat')}
              disabled={!moveInDate}
              className="bg-[#0a7b67] hover:bg-[#025042] disabled:bg-[#e8eaec] disabled:text-[#9ca3af] w-full py-3.5 rounded-full font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.4px] transition-colors"
            >
              Continue to Chat
            </button>
          )}
          {activeTab === 'chat' && (
            <button
              onClick={() => setActiveTab('payment')}
              className="bg-[#0a7b67] hover:bg-[#025042] w-full py-3.5 rounded-full font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.4px] transition-colors"
            >
              Proceed to Payment
            </button>
          )}
          {activeTab === 'payment' && (
            <button
              className="bg-[#0a7b67] hover:bg-[#025042] w-full py-3.5 rounded-full font-['Geist:Medium',sans-serif] text-[14px] text-white tracking-[-0.4px] transition-colors"
            >
              Pay Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
