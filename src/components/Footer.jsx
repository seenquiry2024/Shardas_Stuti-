import React from 'react';
import { Instagram, Facebook, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import Magnetic from './Magnetic';
import { BRAND_LOGO } from '../constants/images';

const Footer = () => {
    return (
        <footer className="bg-[#1a0101] pt-32 pb-16 text-ivory overflow-hidden relative border-t border-secondary/10">
            {/* Artistic Watermark Background */}
            <div className="absolute -bottom-10 -right-20 text-[25vw] font-serif text-white/[0.02] select-none pointer-events-none whitespace-nowrap leading-none italic">
                Sharada
            </div>

            {/* Subtle Gradient & Texture */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-black/40 pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />
            
            <div className="max-width px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 lg:gap-12 mb-32">
                    {/* Brand Identity */}
                    <div className="space-y-12">
                        <div className="relative group inline-block">
                            <a href="/" className="flex flex-col group">
                                <div className="overflow-hidden flex items-center justify-center" style={{ height: '80px', width: '180px' }}>
                                    <img 
                                        src={BRAND_LOGO} 
                                        alt="Shardas Stuti" 
                                        className="w-full h-auto transition-all duration-700 group-hover:scale-[1.8] brightness-110"
                                        style={{ transform: 'scale(1.5)', marginTop: '0px' }}
                                    />
                                </div>
                                <span className="text-[8px] uppercase tracking-[0.6em] text-orange-accent/60 font-bold mt-4 block">Heritage Atelier</span>
                            </a>
                        </div>
                        
                        <p className="text-ivory/40 font-light text-base leading-relaxed italic max-w-xs font-serif">
                            “Trusted by Generations. Woven with Integrity. At Shardas Stuti, we curate masterpieces that celebrate the soul of Indian artistry.”
                        </p>
                        
                        <div className="flex gap-4">
                            {[Instagram, Facebook].map((Icon, i) => (
                                <Magnetic key={i}>
                                    <a href="#" className="w-12 h-12 border border-white/5 flex items-center justify-center rounded-sm hover:border-secondary/50 hover:bg-secondary/5 transition-all duration-700 group relative overflow-hidden">
                                        <div className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-10" />
                                        <Icon size={18} strokeWidth={1} className="group-hover:text-secondary transition-colors" />
                                    </a>
                                </Magnetic>
                            ))}
                        </div>
                    </div>

                    {/* Curated Collections */}
                    <div>
                        <h4 className="text-secondary text-[15px] uppercase tracking-[0.5em] font-bold mb-12 flex items-center gap-4">
                            <div className="w-6 h-[1px] bg-secondary/30" />
                            Collections
                        </h4>
                        <ul className="space-y-6 text-sm font-light text-ivory/50">
                            {['The Swarnam Collection', 'The Lalitha Collection', 'The Gift of Grace', 'Work Wear Elegance', 'The Event Wear Sarees', 'Heritage Weaves'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="group flex items-center gap-0 hover:gap-3 transition-all duration-500 hover:text-white">
                                        <div className="w-0 h-[1px] bg-secondary group-hover:w-4 transition-all duration-500" />
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* The Concierge */}
                    <div>
                        <h4 className="text-secondary text-[15px] uppercase tracking-[0.5em] font-bold mb-12 flex items-center gap-4">
                            <div className="w-6 h-[1px] bg-secondary/30" />
                            Concierge
                        </h4>
                        <ul className="space-y-8 text-sm font-light text-ivory/50">
                            <li className="flex items-start gap-5 group">
                                <div className="p-3 border border-white/5 group-hover:border-secondary/30 transition-colors">
                                    <MapPin size={16} strokeWidth={1} className="text-secondary" />
                                </div>
                                <span className="leading-relaxed">Esteem Plaza, 13th Cross Rd, Sadashiva Nagar,<br />Armane Nagar, Bengaluru, KA 560080</span>
                            </li>
                            <li className="flex items-center gap-5 group">
                                <div className="p-3 border border-white/5 group-hover:border-secondary/30 transition-colors">
                                    <Phone size={16} strokeWidth={1} className="text-secondary" />
                                </div>
                                <span className="text-lg font-serif italic">+91 91084 42728</span>
                            </li>
                            <li className="flex items-center gap-5 group cursor-pointer">
                                <div className="p-3 border border-white/5 group-hover:bg-secondary/10 transition-all">
                                    <MessageCircle size={16} strokeWidth={1} className="text-secondary" />
                                </div>
                                <span className="text-secondary uppercase tracking-widest text-[14px] font-bold group-hover:tracking-[0.2em] transition-all">WhatsApp Styling Desk</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter - The Inner Circle */}
                    <div>
                        <h4 className="text-secondary text-[15px] uppercase tracking-[0.5em] font-bold mb-12 flex items-center gap-4">
                            <div className="w-6 h-[1px] bg-secondary/30" />
                            Newsletter
                        </h4>
                        <p className="text-ivory/40 font-light text-sm mb-10 leading-relaxed">
                            Join our inner circle for exclusive previews of new arrivals and artisan stories from the atelier.
                        </p>
                        <form className="relative">
                            <input 
                                type="email" 
                                placeholder="Email Address" 
                                className="w-full bg-white/[0.03] border border-white/5 py-5 px-6 text-sm focus:outline-none focus:border-secondary/30 transition-all font-light placeholder:text-ivory/20 rounded-sm"
                            />
                            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-white transition-colors uppercase text-[14px] tracking-widest font-bold">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <p className="text-ivory/20 text-[14px] uppercase tracking-[0.4em] font-bold">
                            © 2026 SHARDAS’ STUTI HERITAGE. ALL RIGHTS RESERVED.
                        </p>
                        <span className="text-[8px] uppercase tracking-[0.5em] text-secondary/30">Crafted with Tradition, Weaved with Love</span>
                    </div>
                    
                    <div className="flex gap-12 text-[14px] uppercase tracking-[0.4em] text-ivory/20 font-bold">
                        {['Privacy', 'Terms', 'Bespoke Orders'].map((link) => (
                            <a key={link} href="#" className="hover:text-secondary transition-colors relative group">
                                {link}
                                <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-secondary group-hover:w-full transition-all duration-500" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
