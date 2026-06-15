import React, { useState } from 'react';
import { MapPin, Mail, Phone, Heart, CheckCircle } from 'lucide-react';
import logo from '../assets/logo.avif';

const Footer = () => {
    const [subscribeStatus, setSubscribeStatus] = useState('idle');

    const handleSubscribe = (e) => {
        e.preventDefault();
        setSubscribeStatus('submitting');
        setTimeout(() => {
            setSubscribeStatus('success');
            e.target.reset();
            setTimeout(() => setSubscribeStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <footer className="bg-[var(--wp--preset--color--black)] text-white pt-16 pb-8 border-t-4 border-[var(--wp--preset--color--cyan-bluish-gray)] relative overflow-hidden">
            {/* Decorative Background Blur */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--wp--preset--color--cyan-bluish-gray)] rounded-full blur-[100px] opacity-10 -translate-y-1/2 translate-x-1/3"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Info */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <img 
                                src={logo} 
                                alt="NayePankh Logo" 
                                className="h-12 w-auto object-contain bg-white rounded-lg p-1 shadow-sm"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/150x50/0A1172/FFFFFF?text=NayePankh+Logo";
                                }}
                            />
                            <span className="text-2xl font-bold tracking-wider leading-tight flex flex-col">
                                NayePankh
                                <span className="text-blue-400 text-lg">Foundation</span>
                            </span>
                        </div>
                        <p className="text-blue-100 text-sm leading-relaxed">
                            An NGO with a strong desire to help the society and make it a better place for all. We provide access to quality education, healthcare, and basic life necessities.
                        </p>
                        <div className="flex space-x-4">
                            <a href="http://www.facebook.com/nayepankhfoundation" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-400 hover:text-brand-primary transition-all duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                            </a>
                            <a href="http://www.twitter.com/nayepankh" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-400 hover:text-brand-primary transition-all duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
                            </a>
                            <a href="http://www.instagram.com/nayepankhfoundation" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-400 hover:text-brand-primary transition-all duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                            </a>
                            <a href="https://www.linkedin.com/company/nayepankh" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-400 hover:text-brand-primary transition-all duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                            </a>
                            <a href="https://www.youtube.com/@nayepankhfoundation" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-400 hover:text-brand-primary transition-all duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#home" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block">Home</a>
                            </li>
                            <li>
                                <a href="#about" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block">About Us</a>
                            </li>
                            <li>
                                <a href="#campaigns" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block">Campaigns</a>
                            </li>
                            <li>
                                <a href="#gallery" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block">Gallery</a>
                            </li>
                            <li>
                                <a href="#volunteer" className="text-blue-100 hover:text-white hover:translate-x-1 transition-all inline-block">Volunteer</a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-blue-400 shrink-0" />
                                <span className="text-blue-100 text-sm">
                                    +91- 8318500748
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-blue-400 shrink-0" />
                                <span className="text-blue-100 text-sm">
                                    contact@nayepankh.com
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Stay Updated</h4>
                        <p className="text-blue-100 text-sm mb-4">
                            Subscribe to our newsletter to receive the latest updates on our campaigns.
                        </p>
                        <form className="flex flex-col space-y-3" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-white/10 border border-white/20 text-white placeholder-blue-200 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                                required
                            />
                            <button
                                type="submit"
                                disabled={subscribeStatus !== 'idle'}
                                className={`font-bold px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:cursor-not-allowed ${
                                    subscribeStatus === 'success' 
                                        ? 'bg-green-500 text-white' 
                                        : 'bg-blue-400 text-brand-primary hover:bg-white disabled:opacity-80'
                                }`}
                            >
                                {subscribeStatus === 'idle' && 'Subscribe'}
                                {subscribeStatus === 'submitting' && (
                                    <>
                                        <div className="w-5 h-5 border-2 border-brand-primary/30 border-t-brand-primary rounded-full animate-spin"></div>
                                        Subscribing...
                                    </>
                                )}
                                {subscribeStatus === 'success' && (
                                    <div className="flex items-center gap-2 animate-[bounce_0.5s_ease-out]">
                                        <CheckCircle size={20} />
                                        Subscribed Successfully!
                                    </div>
                                )}
                            </button>
                        </form>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-200">
                    <p>&copy; {new Date().getFullYear()} NayePankh Foundation. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Made with <Heart size={14} className="text-red-500 fill-red-500" /> for the society
                    </p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
