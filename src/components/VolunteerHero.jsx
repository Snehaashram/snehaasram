import React, { useState, useEffect } from "react";

// ✅ Web3Forms Access Key — get yours free at https://web3forms.com
const WEB3FORMS_KEY = "026b37c3-9fdd-4efc-aefd-6b62ecdf2c19";

const VolunteerHero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [volForm, setVolForm] = useState({ name: "", email: "", phone: "", category: "Daily Compassion Care", note: "" });
  const [volStatus, setVolStatus] = useState("idle"); // idle | loading | success | error

  const handleVolChange = (e) => setVolForm({ ...volForm, [e.target.name]: e.target.value });

  const handleVolSubmit = async (e) => {
    e.preventDefault();
    setVolStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Sneh Aashram] New Volunteer: ${volForm.name}`,
          from_name: volForm.name,
          email: volForm.email,
          replyto: volForm.email,
          name: volForm.name,
          phone: volForm.phone,
          category: volForm.category,
          message: volForm.note || "No note provided",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setVolStatus("success");
        setVolForm({ name: "", email: "", phone: "", category: "Daily Compassion Care", note: "" });
      } else {
        setVolStatus("error");
      }
    } catch {
      setVolStatus("error");
    }
  };

  // Prevent background scroll
  useEffect(() => {
    if (isModalOpen || isRegisterModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isModalOpen, isRegisterModalOpen]);

  const storyChapters = [
    {
      title: "The Vision of Sneh",
      text: "Sneh Aashram was born from a simple yet profound realization: that our elders are the roots of our society, and they deserve a life of bloom, not just survival.",
      icon: "🌱"
    },
    {
      title: "A Family of 500+",
      text: "From medical professionals to artistic students, our community has grown into a vast network of hearts, all committed to one goal — spreading love.",
      icon: "❤️"
    },
    {
      title: "Sustainable Care",
      text: "We focus on holistic wellness, incorporating organic farming, spiritual growth, and world-class geriatric care into every single day.",
      icon: "✨"
    }
  ];

  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 bg-stone-900 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1559027615-cd99713b8ecb?auto=format&fit=crop&q=80&w=2000"
          alt="Volunteer Banner"
          className="w-full h-full object-cover scale-105 animate-subtle-zoom"
        />
        <div className="absolute inset-0 bg-stone-950/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-2/3 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full mb-6 md:mb-8 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-emerald-400 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                Direct Impact Service
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-6 md:mb-8 leading-tight tracking-tight">
              Where Your <span className="text-emerald-400 italic font-serif">Service</span> <br className="hidden md:block" />Touches a Soul.
            </h1>

            <p className="text-lg sm:text-xl text-stone-200 leading-relaxed mb-8 md:mb-10 max-w-2xl mx-auto md:mx-0">
              Volunteering at Sneh Aashram is about more than just tasks — it's about
              bonding, feeding, learning, and sharing joy with our elders who
              await your warmth.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <button
                onClick={() => setIsRegisterModalOpen(true)}
                className="px-10 py-5 bg-emerald-500 text-stone-900 rounded-2xl font-bold text-lg hover:bg-emerald-400 transition-all hover:scale-105 shadow-xl shadow-emerald-900/40"
              >
                Apply to Help
              </button>
            </div>
          </div>

          {/* RESPONSIBLE FIX: Impact Card visible on all devices */}
          <div className="w-full lg:w-1/3 mt-8 md:mt-12 lg:mt-0 max-w-md mx-auto">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl animate-in fade-in slide-in-from-right-10 duration-1000">
              <div className="flex -space-x-3 mb-6">
                {[
                  "/abtar1.png", 
                  "/abtar2.png",
                  "/abtar3.png",
                  "/abtar4.png"
                ].map((imgSrc, i) => (
                  <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-emerald-500 overflow-hidden bg-stone-100 shrink-0">
                    <img src={imgSrc} alt={`Volunteer ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center text-stone-900 font-bold text-xs">+500</div>
              </div>
              <h4 className="text-white font-bold text-lg md:text-xl mb-2">Joining the Helping Hands</h4>
              <p className="text-stone-300 text-sm leading-relaxed mb-6">
                Join our active community of 500+ volunteers making a difference every single day.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {["Meal Support", "Physical Therapy", "Emotional Comfort"].map(item => (
                  <div key={item} className="flex items-center gap-2 text-emerald-400 text-[10px] md:text-xs font-bold font-serif italic">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cinematic Modal (Stories) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-10">
          <div
            className="absolute inset-0 bg-stone-950/95 backdrop-blur-2xl"
            onClick={() => setIsModalOpen(false)}
          ></div>

          <div className="relative z-10 w-full max-w-6xl aspect-video md:aspect-[21/9] bg-stone-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 flex flex-col md:flex-row animate-in fade-in zoom-in duration-500">
            {/* Left - Visual Side */}
            <div className="w-full md:w-1/2 h-full relative">
              <img
                src="https://images.unsplash.com/photo-1516627145497-ae6b583f7831?auto=format&fit=crop&q=80&w=1200"
                alt="Aashram Life"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-10">
                  <div className="w-20 h-20 rounded-full border-2 border-emerald-500 flex items-center justify-center text-emerald-500 animate-pulse mb-6 mx-auto">
                    <svg className="w-10 h-10 fill-current" viewBox="0 0 24 24"><path d="M3 22v-20l18 10-18 10z" /></svg>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2 italic font-serif">Sneh Aashram</h4>
                  <p className="text-stone-400 text-sm tracking-widest uppercase">The Cinematic Journey</p>
                </div>
              </div>
            </div>

            {/* Right - Content Side */}
            <div className="w-full md:w-1/2 bg-stone-900/50 p-8 md:p-16 flex flex-col justify-center">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">Our <span className="text-emerald-400 italic font-serif">Legacy</span></h3>
                  <div className="h-1 w-20 bg-emerald-500 rounded-full"></div>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-stone-500 hover:text-white transition-colors"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              <div className="space-y-8">
                {storyChapters.map((chapter, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="text-3xl grayscale group-hover:grayscale-0 transition-all">{chapter.icon}</div>
                    <div>
                      <h5 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">{chapter.title}</h5>
                      <p className="text-stone-400 text-sm leading-relaxed">{chapter.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex gap-4">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-8 py-4 bg-emerald-500 text-stone-900 rounded-xl font-bold hover:bg-emerald-400 transition-all"
                >
                  Close Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-10">
          <div
            className="absolute inset-0 bg-stone-950/95 backdrop-blur-2xl"
            onClick={() => setIsRegisterModalOpen(false)}
          ></div>

          <div className="relative z-10 w-full max-w-5xl bg-white rounded-[3rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 flex flex-col md:flex-row">

            {/* Left Column - Inspirational Side */}
            <div className="hidden md:flex md:w-[35%] bg-stone-900 relative p-10 flex-col justify-between overflow-hidden">
              <img
                src="/Volunteer.jpeg"
                alt="Volunteering"
                className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-stone-900/40 to-transparent"></div>

              <div className="relative z-10">
                <div className="w-10 h-1 bg-emerald-400 mb-6"></div>
                <h3 className="text-3xl font-bold text-white mb-6 italic font-serif leading-tight">
                  Change a <span className="text-emerald-400">Life</span>,<br />Starting with Yours.
                </h3>
              </div>

              <div className="relative z-10 bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/10">
                <p className="text-stone-200 text-xs leading-relaxed font-light italic">
                  "The best way to find yourself is to lose yourself in the service of others."
                </p>
                <p className="text-emerald-400 text-[10px] font-bold mt-3 tracking-widest uppercase">— Mahatma Gandhi</p>
              </div>
            </div>

            {/* Right Column - Registration Form */}
            <div className="w-full md:w-[65%] flex flex-col bg-white p-8 md:p-12">
              {/* Modal Header */}
              <div className="pb-8 flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-bold text-stone-900 tracking-tight">Volunteer <span className="text-emerald-600 font-serif italic">Registration</span></h3>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <p className="text-stone-500 text-sm">Join our 500+ member family.</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center text-stone-400 hover:text-stone-900 hover:bg-stone-100 transition-all border border-stone-100"
                >
                  ✕
                </button>
              </div>

              {/* Form - Compact & All Visible */}
              {volStatus === "success" ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-3">Application Sent! 🎉</h3>
                  <p className="text-stone-500 mb-8">Thank you for your interest! We will contact you soon.</p>
                  <button
                    onClick={() => { setVolStatus("idle"); setIsRegisterModalOpen(false); }}
                    className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-500 transition-all"
                  >
                    Close
                  </button>
                </div>
              ) : (
              <form className="space-y-6" onSubmit={handleVolSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <div className="group space-y-1 text-left">
                    <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 group-focus-within:text-emerald-600 transition-colors">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={volForm.name}
                      onChange={handleVolChange}
                      required
                      placeholder="e.g. Rahul Sharma"
                      className="w-full py-2 bg-transparent border-b border-stone-100 focus:border-emerald-500 focus:outline-none transition-all placeholder:text-stone-300 font-medium text-base"
                    />
                  </div>
                  <div className="group space-y-1 text-left">
                    <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 group-focus-within:text-emerald-600 transition-colors">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={volForm.email}
                      onChange={handleVolChange}
                      required
                      placeholder="name@company.com"
                      className="w-full py-2 bg-transparent border-b border-stone-100 focus:border-emerald-500 focus:outline-none transition-all placeholder:text-stone-300 font-medium text-base"
                    />
                  </div>
                  <div className="group space-y-1 text-left">
                    <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 group-focus-within:text-emerald-600 transition-colors">Contact Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={volForm.phone}
                      onChange={handleVolChange}
                      required
                      placeholder="+91 XXXX XXX XXX"
                      className="w-full py-2 bg-transparent border-b border-stone-100 focus:border-emerald-500 focus:outline-none transition-all placeholder:text-stone-300 font-medium text-base"
                    />
                  </div>
                  <div className="group space-y-1 text-left">
                    <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 group-focus-within:text-emerald-600 transition-colors">Preferred Category</label>
                    <select
                      name="category"
                      value={volForm.category}
                      onChange={handleVolChange}
                      className="w-full py-2 bg-transparent border-b border-stone-100 focus:border-emerald-500 focus:outline-none transition-all cursor-pointer font-medium text-base appearance-none"
                    >
                      <option>Daily Compassion Care</option>
                      <option>Wellness Workshops</option>
                      <option>Spiritual Support</option>
                      <option>Events & Outreach</option>
                    </select>
                  </div>
                </div>

                <div className="group space-y-2 text-left">
                  <label className="text-[10px] font-black uppercase tracking-widest text-stone-400 group-focus-within:text-emerald-600 transition-colors">Interest Note</label>
                  <textarea
                    name="note"
                    value={volForm.note}
                    onChange={handleVolChange}
                    placeholder="Short note on why you'd like to join..."
                    rows="2"
                    className="w-full px-5 py-3 bg-stone-50 rounded-2xl border border-stone-100 focus:border-emerald-500 focus:bg-white focus:outline-none transition-all resize-none font-medium text-sm"
                  ></textarea>
                </div>

                <div className="pt-2">
                  {volStatus === "error" && (
                    <p className="text-red-500 text-sm font-medium mb-3">Something went wrong. Please try again.</p>
                  )}
                  <button
                    type="submit"
                    disabled={volStatus === "loading"}
                    className="w-full py-5 bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl font-bold text-lg hover:from-emerald-500 hover:to-teal-600 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-900/10 flex items-center justify-center gap-4 group disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {volStatus === "loading" ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <span>Confirm & Join Family</span>
                        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </>
                    )}
                  </button>
                  <p className="text-center text-stone-400 text-[10px] mt-4">
                    By submitting, you agree to our
                    <span className="text-emerald-600 font-bold ml-1 cursor-pointer hover:underline">Privacy Policy</span>.
                  </p>
                </div>
              </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default VolunteerHero;
