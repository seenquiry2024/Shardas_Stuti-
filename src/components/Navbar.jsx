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
            <div className="max-w-4xl mx-auto">
                <div className={`relative flex items-center justify-between px-8 py-2.5 transition-all duration-700 rounded-full backdrop-blur-lg ${scrolled ? 'bg-ivory/90 shadow-xl border border-primary/10' : 'bg-black/10 border border-white/20'}`}>
                    
                    {/* Left: Menu */}
                    <div className="flex items-center gap-6 flex-1">
                        <div className="hidden md:flex gap-8">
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
                    </div>

                    {/* Center: Brand Logo */}
                    <div className="flex-shrink-0">
                        <a href="/" className="flex flex-col items-center group relative">
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="overflow-hidden flex items-center justify-center"
                                style={{ height: '48px', width: '160px' }}
                            >
                                <img 
                                    src={BRAND_LOGO} 
                                    alt="Shardas Stuti" 
                                    className={`w-full h-auto transition-all duration-700 group-hover:scale-[1.8] ${!scrolled && overHero ? 'brightness-0 invert opacity-90' : 'opacity-100'}`}
                                    style={{ transform: 'scale(1.6)', marginTop: '0px' }}
                                />
                            </motion.div>
                        </a>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center justify-end gap-6 flex-1">
                        <div className="hidden md:flex gap-8">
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
                        <div className="flex items-center gap-4">

                            <button className={`md:hidden transition-colors ${!scrolled && overHero ? 'text-white' : 'text-primary'}`} onClick={() => setIsOpen(!isOpen)}>
                                {isOpen ? <X size={16} /> : <Menu size={16} />}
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
