import React from 'react';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary pt-32 pb-12 text-ivory overflow-hidden relative">
            {/* Decorative Element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="max-width px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-24">
                    {/* Brand Info */}
                    <div className="space-y-10">
                        <a href="#" className="group flex flex-col">
                            <span className="font-serif text-3xl md:text-4xl tracking-tighter text-white group-hover:text-secondary transition-colors duration-500">
                                SHARADA
                            </span>
                            <span className="font-light tracking-[0.5em] text-xs text-secondary mt-1 uppercase">
                                STUTI
                            </span>
                        </a>
                        <p className="text-ivory/50 font-light text-sm leading-relaxed max-w-xs">
                            Honoring the divine craftsmanship of Indian textiles. Sharada Stuti brings you the finest hand-woven sarees, blending spiritual heritage with contemporary grace.
                        </p>
                        <div className="flex gap-5">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-11 h-11 border border-ivory/10 flex items-center justify-center rounded-full hover:bg-secondary hover:border-secondary hover:text-primary transition-all duration-500 group">
                                    <Icon size={18} strokeWidth={1.2} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-xl mb-10 text-secondary italic">Collections</h4>
                        <ul className="space-y-5 text-sm font-light text-ivory/60">
                            <li><a href="#" className="hover:text-secondary transition-colors border-b border-transparent hover:border-secondary pb-1">The Bridal Edit</a></li>
                            <li><a href="#" className="hover:text-secondary transition-colors border-b border-transparent hover:border-secondary pb-1">Banarasi Heritage</a></li>
                            <li><a href="#" className="hover:text-secondary transition-colors border-b border-transparent hover:border-secondary pb-1">Handloom Silks</a></li>
                            <li><a href="#" className="hover:text-secondary transition-colors border-b border-transparent hover:border-secondary pb-1">Festive Curations</a></li>
                            <li><a href="#" className="hover:text-secondary transition-colors border-b border-transparent hover:border-secondary pb-1">Signature Chiffons</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-serif text-xl mb-10 text-secondary italic">Concierge</h4>
                        <ul className="space-y-6 text-sm font-light text-ivory/60">
                            <li className="flex items-start gap-4">
                                <MapPin size={18} strokeWidth={1.2} className="text-secondary shrink-0 mt-1" />
                                <span>The Heritage Atelier, 122 MG Road,<br />Bengaluru, KA 560001</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Phone size={18} strokeWidth={1.2} className="text-secondary shrink-0" />
                                <span>+91 96994 99995</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Mail size={18} strokeWidth={1.2} className="text-secondary shrink-0" />
                                <span>artisan@sharadastuti.com</span>
                            </li>
                            <li className="flex items-center gap-4 group cursor-pointer">
                                <MessageCircle size={18} strokeWidth={1.2} className="text-secondary shrink-0 group-hover:scale-110 transition-transform" />
                                <span className="text-secondary font-medium tracking-wide">WhatsApp Styling Desk</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-serif text-xl mb-10 text-secondary italic">Newsletter</h4>
                        <p className="text-ivory/50 font-light text-sm mb-8 leading-relaxed">
                            Join our inner circle for exclusive previews of new arrivals and artisan stories.
                        </p>
                        <form className="relative group">
                            <input 
                                type="email" 
                                placeholder="Your Email Address" 
                                className="w-full bg-transparent border-b border-ivory/20 py-4 px-0 text-sm focus:outline-none focus:border-secondary transition-colors font-light placeholder:text-ivory/30"
                            />
                            <button className="absolute right-0 bottom-4 text-secondary hover:text-white transition-colors uppercase text-[10px] tracking-widest font-medium">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-ivory/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-ivory/30 text-[10px] uppercase tracking-[0.3em]">
                        © 2026 SHARADA STUTI. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-10 text-[10px] uppercase tracking-[0.3em] text-ivory/30">
                        <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-secondary transition-colors">Shipping</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
