import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Heritage', href: '#story' },
        { name: 'Offerings', href: '#collections' },
        { name: 'Artisans', href: '#artisans' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-1000 ${scrolled ? 'py-4' : 'py-10'}`}>
            <div className="max-width">
                <div className={`relative flex items-center justify-between px-10 py-5 transition-all duration-1000 ${scrolled ? 'luxury-glass rounded-full' : 'bg-transparent'}`}>
                    
                    {/* Left: Search & Menu */}
                    <div className="flex items-center gap-8 flex-1">
                        <button className="text-primary hover:text-orange-accent transition-colors">
                            <Search size={18} strokeWidth={1.2} />
                        </button>
                        <div className="hidden md:flex gap-10">
                            {navLinks.slice(0, 2).map((link) => (
                                <a 
                                    key={link.name} 
                                    href={link.href} 
                                    className="text-[9px] uppercase tracking-[0.4em] font-bold text-primary/60 hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Center: Brand Signature */}
                    <div className="flex-shrink-0">
                        <a href="/" className="flex flex-col items-center group relative">
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-orange-accent opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3.09 6.26L22 7.27l-5 4.87 1.18 6.88L12 15.77l-6.18 3.25L7 12.14 2 7.27l6.91-1.01L12 0z"/></svg>
                            </div>
                            <span className="text-2xl md:text-3xl font-serif tracking-[0.3em] gold-gradient group-hover:tracking-[0.4em] transition-all duration-700">SHARDAS’ STUTI</span>
                            <span className="text-[7px] uppercase tracking-[0.6em] text-orange-accent font-bold mt-1 opacity-80">Heritage Atelier</span>
                        </a>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center justify-end gap-8 flex-1">
                        <div className="hidden md:flex gap-10">
                            {navLinks.slice(2).map((link) => (
                                <a 
                                    key={link.name} 
                                    href={link.href} 
                                    className="text-[9px] uppercase tracking-[0.4em] font-bold text-primary/60 hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                        <div className="flex items-center gap-6">
                            <button className="text-primary hover:text-orange-accent transition-colors hidden sm:block">
                                <User size={18} strokeWidth={1.2} />
                            </button>
                            <button className="relative text-primary hover:text-orange-accent transition-colors">
                                <ShoppingBag size={18} strokeWidth={1.2} />
                                <span className="absolute -top-1 -right-2 w-3 h-3 bg-orange-accent rounded-full text-[6px] text-white flex items-center justify-center font-bold">0</span>
                            </button>
                            <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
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
