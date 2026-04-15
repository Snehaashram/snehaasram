import React, { useState } from "react";

const DonationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [amount, setAmount] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);

  const donationPlans = [
    { id: 1, title: "Day of Nutrition", amount: "500", desc: "Provide high-quality organic meals for one resident for a full day.", icon: "🍱" },
    { id: 2, title: "Medical Care Kit", amount: "1500", desc: "Essential medicines and weekly checkup for an elderly person.", icon: "🏥" },
    { id: 3, title: "Warmth & Comfort", amount: "2500", desc: "New bedding, clothes, and personal care items for a resident.", icon: "🛏️" },
    { id: 4, title: "Sponsor a Smile", amount: "5000", desc: "Full care and specialized activities for a resident for one month.", icon: "❤️" },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      <div 
        className="absolute inset-0 bg-stone-950/90 backdrop-blur-2xl"
        onClick={onClose}
      ></div>
      
      <div className="relative z-10 w-full max-w-5xl bg-white rounded-[3rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-500 flex flex-col md:flex-row max-h-[90vh]">
         {/* Left Column - Impact Story */}
         <div className="w-full md:w-[35%] bg-stone-900 relative p-12 flex flex-col justify-end min-h-[300px]">
            <img 
              src="/Contribution.jpeg" 
              alt="Elderly Smile"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/40 to-transparent"></div>
            <div className="relative z-10">
               <div className="w-12 h-1 bg-amber-500 mb-6 font-black tracking-widest uppercase">Spirit of Giving</div>
               <h3 className="text-3xl font-bold text-white mb-4 italic font-serif leading-tight">Your Kindness <br/><span className="text-amber-400">Creates Home.</span></h3>
               <p className="text-stone-300 leading-relaxed text-sm">
                 Every contribution directly supports our mission to provide 
                 dignity, peace, and family to those who have given so much to society.
               </p>
            </div>
         </div>

         {/* Right Column - Donation Form */}
         <div className="w-full md:w-[65%] p-8 md:p-16 overflow-y-auto">
            <div className="flex justify-between items-center mb-10">
               <div>
                  <h4 className="text-2xl font-bold text-stone-900">Make a Contribution</h4>
                  <p className="text-stone-500 text-sm">Choose how you would like to help today.</p>
               </div>
               <button 
                 onClick={onClose}
                 className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 hover:text-stone-900 transition-all font-bold"
               >
                 ✕
               </button>
            </div>

            {/* Donation Plans Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
               {donationPlans.map((plan) => (
                 <button
                   key={plan.id}
                   onClick={() => {
                     setAmount(plan.amount);
                     setSelectedPlan(plan.id);
                   }}
                   className={`p-6 text-left rounded-2xl border-2 transition-all group ${
                     selectedPlan === plan.id 
                     ? "border-amber-500 bg-amber-50 shadow-lg" 
                     : "border-stone-100 bg-stone-50 hover:border-amber-200"
                   }`}
                 >
                    <div className="flex justify-between items-start mb-3">
                       <span className="text-2xl">{plan.icon}</span>
                       <span className={`text-lg font-black ${selectedPlan === plan.id ? "text-amber-600" : "text-stone-400"}`}>₹{plan.amount}</span>
                    </div>
                    <h5 className="font-bold text-stone-900 mb-1">{plan.title}</h5>
                    <p className="text-xs text-stone-500 leading-relaxed">{plan.desc}</p>
                 </button>
               ))}
            </div>

            {/* Custom Amount */}
            <div className="mb-10">
               <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-4">Or Enter Custom Amount (₹)</label>
               <div className="relative group">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-stone-300 group-focus-within:text-amber-500 transition-colors">₹</span>
                  <input 
                    type="number"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      setSelectedPlan(null);
                    }}
                    placeholder="Enter amount..."
                    className="w-full pl-12 pr-6 py-5 bg-stone-50 border-2 border-stone-100 rounded-2xl focus:border-amber-500 focus:bg-white focus:outline-none transition-all text-xl font-bold text-stone-900"
                  />
               </div>
            </div>

            {/* Payment & Submit */}
            <div className="flex flex-col sm:flex-row items-center gap-6">
               <button className="w-full py-5 bg-stone-900 text-white rounded-2xl font-bold text-xl hover:bg-stone-800 transition-all hover:scale-[1.02] shadow-xl active:scale-95">
                 Complete Donation
               </button>
               <div className="flex items-center gap-4 text-stone-400 text-xs text-center sm:text-left">
                  <svg className="w-8 h-8 opacity-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1-11v6h2v-6h-2zm0-4v2h2V7h-2z"/></svg>
                  <p>All donations are 100% tax exempt. Secure payment encrypted.</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default DonationModal;
