import React from 'react';
import { Instagram, Facebook, Mail, MapPin, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import Magnetic from './Magnetic';
import { BRAND_LOGO } from '../constants/images';

const Footer = () => {
    return (
        <footer className="bg-[#1a0101] pt-16 lg:pt-20 pb-8 lg:pb-10 text-ivory overflow-hidden relative border-t border-secondary/10">
            {/* Artistic Watermark Background */}
            <div className="absolute -bottom-10 -right-20 text-[20vw] font-serif text-white/[0.02] select-none pointer-events-none whitespace-nowrap leading-none italic origin-bottom-right rotate-[-5deg]">
                Shardas Stuti
            </div>

            {/* Subtle Gradient & Texture */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-black/60 pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
            
            <div className="max-width px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-12 lg:mb-16">
                    {/* Brand Identity */}
                    <div className="lg:col-span-4 space-y-10 lg:pr-12">
                        <div className="relative group inline-block">
                            <a href="/" className="flex flex-col items-center group">
                                <div className="overflow-hidden flex items-center justify-center" style={{ height: '80px', width: '240px' }}>
                                    <img 
                                        src={BRAND_LOGO} 
                                        alt="Shardas Stuti" 
                                        className="w-full h-auto transition-all duration-700 group-hover:scale-[1.4] brightness-110"
                                        style={{ transform: 'scale(1.2)', transformOrigin: 'center center' }}
                                    />
                                </div>
                                <span className="text-[10px] uppercase tracking-[0.6em] text-secondary font-bold mt-6 block text-center">Legacy Studio</span>
                            </a>
                        </div>
                        
                        <p className="text-ivory/40 font-light text-[15px] leading-relaxed italic font-serif max-w-sm">
                            “Trusted by Generations. Woven with Integrity. At Shardas Stuti, we curate masterpieces that celebrate the soul of Indian artistry.”
                        </p>
                        
                        <div className="flex gap-4">
                            {[Instagram, Facebook].map((Icon, i) => (
                                <Magnetic key={i}>
                                    <a href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center rounded-full hover:border-secondary transition-all duration-500 group relative overflow-hidden">
                                        <div className="absolute inset-0 bg-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                        <Icon size={18} strokeWidth={1} className="group-hover:text-primary transition-colors relative z-10" />
                                    </a>
                                </Magnetic>
                            ))}
                        </div>
                    </div>

                    {/* Curated Collections */}
                    <div className="lg:col-span-2">
                        <h4 className="text-secondary text-[12px] uppercase tracking-[0.5em] font-bold mb-10 flex items-center gap-3">
                            <div className="w-4 h-[1px] bg-secondary/30" />
                            Collections
                        </h4>
                        <ul className="space-y-5 text-[14px] font-light text-ivory/50 font-serif">
                            {[
                                { name: 'Swarnam Collection', link: '#' },
                                { name: 'Lalitha Collection', link: '#' },
                                { name: 'Work Wear Elegance', link: '#' },
                                { name: 'Event Wear Sarees', link: '#' },
                                { name: 'Gifting Grace', link: '#' },
                                { name: 'Signature Archive', link: '#' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <a href={item.link} className="group flex items-center gap-0 hover:gap-3 transition-all duration-500 hover:text-white italic">
                                        <div className="w-0 h-[1px] bg-secondary group-hover:w-4 transition-all duration-500" />
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* The Concierge */}
                    <div className="lg:col-span-3">
                        <h4 className="text-secondary text-[12px] tracking-[0.2em] font-bold mb-10 flex items-center gap-3">
                            <div className="w-4 h-[1px] bg-secondary/30" />
                            The Sharadas Stuti appointment Desk
                        </h4>
                        <ul className="space-y-8 text-[14px] font-light text-ivory/50">
                            <li className="flex items-start gap-5 group">
                                <div className="flex-shrink-0 mt-1">
                                    <MapPin size={16} strokeWidth={1} className="text-secondary/60 group-hover:text-secondary transition-colors" />
                                </div>
                                <span className="leading-relaxed font-serif">
                                    Esteem Plaza, 13th Cross Rd, <br />
                                    Sadashiva Nagar, Bengaluru,<br />
                                    Karnataka 560080
                                </span>
                            </li>
                            <li className="flex items-center gap-5 group">
                                <div className="flex-shrink-0">
                                    <Phone size={16} strokeWidth={1} className="text-secondary/60 group-hover:text-secondary transition-colors" />
                                </div>
                                <span className="text-lg font-serif italic text-white/80">+91 91084 42728</span>
                            </li>
                            <li className="flex items-center gap-5 group cursor-pointer pt-2">
                                <Magnetic>
                                    <a 
                                        href="https://wa.me/919108442728" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 bg-secondary/5 border border-secondary/20 px-6 py-3 rounded-full hover:bg-secondary/10 transition-all group"
                                    >
                                        <MessageCircle size={16} strokeWidth={1} className="text-secondary" />
                                        <span className="text-secondary uppercase tracking-[0.2em] text-[11px] font-bold">Styling Desk</span>
                                    </a>
                                </Magnetic>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter - The Inner Circle */}
                    <div className="lg:col-span-3">
                        <h4 className="text-secondary text-[12px] uppercase tracking-[0.5em] font-bold mb-10 flex items-center gap-3">
                            <div className="w-4 h-[1px] bg-secondary/30" />
                            Newsletter
                        </h4>
                        <p className="text-ivory/40 font-light text-sm mb-8 leading-relaxed font-serif italic">
                            Join our inner circle for exclusive previews of new arrivals and artisan stories from the studio.
                        </p>
                        <form className="relative group">
                            <input 
                                type="email" 
                                placeholder="Email Address" 
                                className="w-full bg-white/[0.03] border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-secondary/40 transition-all font-light placeholder:text-ivory/20 rounded-sm font-serif"
                            />
                            <button className="mt-4 w-full py-4 bg-secondary/10 border border-secondary/20 text-secondary hover:bg-secondary hover:text-primary transition-all duration-500 uppercase text-[11px] tracking-[0.3em] font-bold rounded-sm flex items-center justify-center gap-2">
                                Subscribe <ArrowRight size={14} />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <p className="text-ivory/20 text-[11px] uppercase tracking-[0.4em] font-bold">
                            © 2026 SHARDAS’ STUTI. ALL RIGHTS RESERVED.
                        </p>
                        <span className="text-[9px] uppercase tracking-[0.5em] text-secondary/20 italic font-serif">Crafted with Tradition, Weaved with Love</span>
                    </div>
                    
                    <div className="flex gap-10 text-[11px] uppercase tracking-[0.3em] text-ivory/20 font-bold">
                        {['Privacy', 'Terms', 'Bespoke'].map((link) => (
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
