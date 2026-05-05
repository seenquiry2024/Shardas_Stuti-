import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, User } from 'lucide-react';
import Magnetic from './Magnetic';
import { BRAND_LOGO } from '../constants/images';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [overHero, setOverHero] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            const isPastHero = window.scrollY >= window.innerHeight - 100;
            
            setScrolled(isScrolled);
            setOverHero(!isPastHero);
        };
        
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Our Story', href: '#story' },
        { name: 'Offerings', href: '#collections' },
        { name: 'Gallery', href: '#curated-masterpieces' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-1000 ${scrolled ? 'py-2' : 'py-5'}`}>
            <div className="max-width">
                <div className={`relative flex items-center justify-between px-10 py-3 transition-all duration-1000 ${scrolled ? 'luxury-glass rounded-full shadow-lg' : 'bg-transparent'}`}>
                    
                    {/* Left: Search & Menu */}
                    <div className="flex items-center gap-8 flex-1">
                        <Magnetic>
                            <button className={`transition-colors p-2 ${overHero ? 'text-white/70 hover:text-white' : 'text-primary/70 hover:text-primary'}`}>
                                <Search size={16} strokeWidth={1} />
                            </button>
                        </Magnetic>
                        <div className="hidden md:flex gap-10">
                            {navLinks.slice(0, 2).map((link) => (
                                <a 
                                    key={link.name} 
                                    href={link.href} 
                                    className={`text-[15px] uppercase tracking-[0.4em] font-bold transition-colors ${overHero ? 'text-white/40 hover:text-white' : 'text-primary/60 hover:text-primary'}`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Center: Brand Logo */}
                    <div className="flex-shrink-0">
                        <a href="/" className="flex flex-col items-center group relative">
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="overflow-hidden flex items-center justify-center"
                                style={{ height: '50px', width: '150px' }}
                            >
                                <img 
                                    src={BRAND_LOGO} 
                                    alt="Shardas Stuti" 
                                    className="w-full h-auto transition-all duration-700 group-hover:scale-[1.8]"
                                    style={{ transform: 'scale(1.5)', marginTop: '0px' }}
                                />
                            </motion.div>
                        </a>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center justify-end gap-8 flex-1">
                        <div className="hidden md:flex gap-10">
                            {navLinks.slice(2).map((link) => (
                                <a 
                                    key={link.name} 
                                    href={link.href} 
                                    className={`text-[15px] uppercase tracking-[0.4em] font-bold transition-colors ${overHero ? 'text-white/40 hover:text-white' : 'text-primary/60 hover:text-primary'}`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                        <div className="flex items-center gap-6">
                            <Magnetic>
                                <button className={`transition-colors hidden sm:block p-2 ${overHero ? 'text-white/90 hover:text-secondary' : 'text-primary hover:text-orange-accent'}`}>
                                    <User size={18} strokeWidth={1.2} />
                                </button>
                            </Magnetic>
                            <button className={`md:hidden transition-colors ${overHero ? 'text-white' : 'text-primary'}`} onClick={() => setIsOpen(!isOpen)}>
                                {isOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu - Luxury Reveal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-[90] bg-ivory/95 backdrop-blur-xl flex flex-col items-center justify-center gap-12"
                    >
                        {navLinks.map((link, i) => (
                            <motion.a
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-4xl font-serif text-primary hover:text-orange-accent transition-colors italic"
                            >
                                {link.name}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
