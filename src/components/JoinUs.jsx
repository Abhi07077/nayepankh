import React, { useState } from 'react';
import { Send, CheckCircle, X } from 'lucide-react';
import teamBanner from '../assets/banner-bg-2.avif';

const JoinUs = () => {
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();

      // Auto revert to idle after 3 seconds
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="volunteer" className="py-16 md:py-24 bg-brand-sand relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">

          {/* Left Side: Banner & Info */}
          <div className="lg:w-5/12 relative min-h-[400px] lg:min-h-auto">
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            <img
              src={teamBanner}
              alt="NayePankh Volunteer Team"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1593113580540-8488e04b0870?q=80&w=2070&auto=format&fit=crop";
              }}
            />

            <div className="relative z-20 p-8 md:p-12 h-full flex flex-col justify-center text-white">
              <h2 className="text-sm font-bold tracking-widest uppercase mb-2 text-blue-200">Get Involved</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                Become a Volunteer
              </h3>
              <p className="text-blue-50 text-lg leading-relaxed mb-10">
                Join our team and make a difference in the lives of those in need. At NayePankh Foundation, we are committed to creating positive change and empowering communities. By joining our team, you will have the opportunity to contribute your time, skills, and ideas to help make a real impact. Whether you are passionate about education, health, or providing support during times of crisis, there is a place for you on our team. Join us today and be a part of an organization that is making a difference, one person at a time."
              </p>

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm shrink-0">
                    <CheckCircle size={20} className="text-white" />
                  </div>
                  <p className="font-medium text-blue-50">Make a direct, measurable impact</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm shrink-0">
                    <CheckCircle size={20} className="text-white" />
                  </div>
                  <p className="font-medium text-blue-50">Gain valuable on-ground experience</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm shrink-0">
                    <CheckCircle size={20} className="text-white" />
                  </div>
                  <p className="font-medium text-blue-50">Join a global community of leaders</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-7/12 p-8 md:p-12">
            <h3 className="text-2xl font-bold text-brand-secondary mb-2">Join Our Mission</h3>
            <p className="text-gray-500 mb-8">Fill out the form below and we'll get back to you shortly.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-semibold text-gray-700">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary outline-none transition-all bg-brand-sand focus:bg-white"
                    placeholder="Abhishek"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-semibold text-gray-700">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary outline-none transition-all bg-brand-sand focus:bg-white"
                    placeholder="Pujari"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary outline-none transition-all bg-brand-sand focus:bg-white"
                    placeholder="abhishek@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary outline-none transition-all bg-brand-sand focus:bg-white"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-gray-700">Why do you want to join us?</label>
                <textarea
                  id="message"
                  rows="4"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary outline-none transition-all bg-brand-sand focus:bg-white resize-none"
                  placeholder="Tell us about your motivation, skills, and how you'd like to contribute..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={formStatus !== 'idle'}
                className={`w-full text-white font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md disabled:cursor-not-allowed group ${formStatus === 'success'
                  ? 'bg-green-500'
                  : 'bg-brand-primary hover:bg-brand-primary/90 hover:shadow-lg disabled:opacity-80'
                  }`}
              >
                {formStatus === 'idle' && (
                  <>
                    Submit Application
                    <Send size={18} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
                {formStatus === 'submitting' && (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending...
                  </div>
                )}
                {formStatus === 'success' && (
                  <div className="flex items-center gap-2 animate-[bounce_0.5s_ease-out]">
                    <CheckCircle size={20} />
                    Submitted Successfully!
                  </div>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default JoinUs;
