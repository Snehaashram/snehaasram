import React, { useState } from "react";
import CTA from "../components/CTA";

// ✅ Web3Forms Access Key — get yours free at https://web3forms.com (use chinmyaswain207@gmail.com)
const WEB3FORMS_KEY = "026b37c3-9fdd-4efc-aefd-6b62ecdf2c19";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Sneh Aashram] Contact: ${formData.subject}`,
          from_name: formData.name,
          email: formData.email,
          replyto: formData.email,
          name: formData.name,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative py-12 md:py-24 bg-stone-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/contact.jpeg"
            alt="Contact Us"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center mt-4 md:mt-6">
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Contact <span className="text-amber-400 font-serif italic">Us</span>
          </h1>
          <p className="text-lg sm:text-xl text-stone-300 max-w-2xl mx-auto">
            Have questions or want to visit? We're here to help and welcome you to our family.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section id="contact-form" className="py-12 md:py-24 scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
            {/* Contact Details */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-6 md:mb-8 italic font-serif">Contact Information</h2>
              <p className="text-stone-600 text-lg mb-8 md:mb-12">
                Whether you're interested in our services, want to volunteer, or just want to say hello, feel free to reach out.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xl font-bold text-stone-900 mb-1">Our Location</h4>
                    <p className="text-stone-600 truncate whitespace-normal">Sneh Aashram, Keonjhar, Odisha, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 w-full">
                  <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0 w-full overflow-hidden">
                    <h4 className="text-xl font-bold text-stone-900 mb-1">Email Us</h4>
                    <p className="text-stone-600 break-words w-full overflow-hidden block text-sm sm:text-base">chinmyaswain207@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 w-full">
                  <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xl font-bold text-stone-900 mb-1">Call Us</h4>
                    <p className="text-stone-600 text-sm sm:text-base">
                      +91 93493&nbsp;13159 <br />
                      +91 93381&nbsp;11234 <br />
                      +91 63705&nbsp;99634
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-[2rem] overflow-hidden shadow-xl w-full">
              {/* Coloured Header Bar */}
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-7">
                <h3 className="text-2xl font-bold text-white">Send a Message</h3>
                <p className="text-amber-100 text-sm mt-1">We reply within 24 hours ✦</p>
              </div>

              {/* Form Body */}
              <div className="bg-white px-8 py-8">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-3">Message Sent! 🎉</h3>
                  <p className="text-stone-500 mb-8">Thank you for reaching out. We'll get back to you soon.</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="px-8 py-3 bg-amber-500 text-white rounded-xl font-bold hover:bg-amber-600 transition-all"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-stone-600 font-semibold mb-1.5 text-sm">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-amber-50 border border-amber-100 rounded-xl focus:outline-none focus:border-amber-400 focus:bg-white transition-all text-stone-800 placeholder:text-stone-300"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 font-semibold mb-1.5 text-sm">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-amber-50 border border-amber-100 rounded-xl focus:outline-none focus:border-amber-400 focus:bg-white transition-all text-stone-800 placeholder:text-stone-300"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1.5 text-sm">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="How can we help?"
                      className="w-full px-4 py-3 bg-amber-50 border border-amber-100 rounded-xl focus:outline-none focus:border-amber-400 focus:bg-white transition-all text-stone-800 placeholder:text-stone-300"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1.5 text-sm">Message</label>
                    <textarea
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Your message here..."
                      className="w-full px-6 py-4 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all resize-none box-border"
                    ></textarea>
                  </div>
                  {status === "error" && (
                    <p className="text-red-500 text-sm font-medium">Something went wrong. Please try again.</p>
                  )}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-5 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-stone-900/10 box-border disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {status === "loading" ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Sending...
                      </>
                    ) : "Send Message"}
                  </button>
                </form>
              )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Framed Map Section with Blinking Pin */}
      <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="relative group rounded-[2rem] md:rounded-[3.5rem] p-3 md:p-4 bg-stone-100 border-4 border-stone-200 shadow-inner w-full overflow-hidden">
            <div className="relative h-[400px] md:h-[600px] w-full rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden bg-stone-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3708.650946736548!2d85.60362627527356!3d21.63852118016779!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjHCsDM4JzE4LjciTiA4NcKwMzYnMjIuMyJF!5e0!3m2!1sen!2sin!4v1776151660828!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="transition-all duration-1000"
              ></iframe>

              {/* Central Blinking Pin Indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[120%] z-30 pointer-events-none">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-12 h-12 bg-amber-500/40 rounded-full animate-ping"></div>
                  <div className="absolute w-6 h-6 bg-amber-500 rounded-full animate-pulse border-4 border-white"></div>
                  <div className="relative z-10 text-stone-900 transform scale-150 drop-shadow-2xl">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Floating Direction Card — Desktop */}
              <div className="absolute top-10 left-10 z-40 hidden lg:block w-72">
                <div className="bg-white/90 backdrop-blur-xl p-6 rounded-[2rem] shadow-2xl border border-white/50">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                    <span className="text-[9px] font-black uppercase tracking-widest text-amber-600">Sneh Aashram Hub</span>
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-6 font-serif italic">Find Our Home</h3>
                  <a
                    href="https://maps.google.com/maps?q=21.6385212,85.6036263&ll=21.6385212,85.6036263&z=17"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-stone-900 text-white rounded-xl font-bold hover:bg-amber-600 transition-all group/btn shadow-xl shadow-stone-900/10 box-border"
                  >
                    📍 Open in Maps
                    <svg className="w-5 h-5 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Mobile View - Floating Button */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 lg:hidden w-[90%] max-w-xs">
                <a
                  href="https://maps.google.com/maps?q=21.6385212,85.6036263&ll=21.6385212,85.6036263&z=17"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 bg-stone-900 text-white rounded-[1.25rem] font-bold shadow-2xl box-border"
                >
                  📍 View Exact Location
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
};

export default Contact;
