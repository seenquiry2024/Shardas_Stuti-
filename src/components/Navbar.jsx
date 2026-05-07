import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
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
        <nav className={`fixed left-0 w-full z-[100] transition-all duration-700 px-4 ${scrolled ? 'top-4' : 'top-6'}`}>
            <div className="max-w-3xl mx-auto">
                <div className={`relative flex items-center justify-center gap-4 md:gap-10 px-6 md:px-10 py-3 transition-all duration-700 rounded-full backdrop-blur-lg ${scrolled ? 'bg-ivory/90 shadow-xl border border-primary/10' : 'bg-black/10 border border-white/20'}`}>
                    
                    {/* Left: Menu */}
                    <div className="hidden md:flex items-center gap-8 lg:gap-10">
                        {navLinks.slice(0, 2).map((link) => (
                            <a 
                                key={link.name} 
                                href={link.href} 
                                className={`relative text-[9px] uppercase tracking-[0.2em] font-semibold transition-all duration-500 hover:tracking-[0.3em] ${!scrolled && overHero ? 'text-white/80 hover:text-white' : 'text-primary/70 hover:text-primary'}`}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Center: Brand Logo */}
                    <div className="flex-shrink-0">
                        <a href="/" className="flex flex-col items-center group relative">
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="overflow-hidden flex items-center justify-center"
                                style={{ height: '64px', width: '240px' }}
                            >
                                <motion.img 
                                    src={BRAND_LOGO} 
                                    alt="Shardas Stuti" 
                                    className={`w-full h-auto transition-all duration-700 ${!scrolled && overHero ? 'brightness-0 invert opacity-90' : 'opacity-100'}`}
                                    initial={{ scale: 1.3 }}
                                    whileHover={{ scale: 1.4 }}
                                    transition={{ duration: 0.7 }}
                                />
                            </motion.div>
                        </a>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-4 md:gap-10">
                        <div className="hidden md:flex items-center gap-8 lg:gap-10">
                            {navLinks.slice(2).map((link) => (
                                <a 
                                    key={link.name} 
                                    href={link.href} 
                                    className={`relative text-[9px] uppercase tracking-[0.2em] font-semibold transition-all duration-500 hover:tracking-[0.3em] ${!scrolled && overHero ? 'text-white/80 hover:text-white' : 'text-primary/70 hover:text-primary'}`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                        <button className={`md:hidden transition-colors ${!scrolled && overHero ? 'text-white' : 'text-primary'}`} onClick={() => setIsOpen(!isOpen)}>
                            {isOpen ? <X size={16} /> : <Menu size={16} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu - Luxury Reveal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[110] bg-ivory/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-10"
                    >
                        {/* Close Button */}
                        <motion.button 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute top-10 right-10 w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center text-primary hover:bg-primary/5 transition-all"
                            onClick={() => setIsOpen(false)}
                        >
                            <X size={24} strokeWidth={1} />
                        </motion.button>

                        <div className="flex flex-col items-center gap-10">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-4xl font-serif text-primary hover:text-secondary transition-colors italic"
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                            
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="mt-8 pt-8 border-t border-primary/5 w-48 flex justify-center"
                            >
                                <a 
                                    href="/" 
                                    onClick={() => setIsOpen(false)}
                                    className="text-[11px] uppercase tracking-[0.4em] font-bold text-secondary hover:text-primary transition-colors"
                                >
                                    Back to Home
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
