import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Heritage', href: '#heritage' },
        { name: 'Collections', href: '#collections' },
        { name: 'Bestsellers', href: '#products' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'py-4' : 'py-8'}`}>
            <div className="max-width px-6 md:px-12">
                <div className={`relative flex items-center justify-between px-8 py-4 transition-all duration-700 ${scrolled ? 'bg-white/70 backdrop-blur-2xl shadow-2xl rounded-full border border-white/20' : 'bg-transparent'}`}>
                    
                    {/* Left: Search */}
                    <div className="hidden md:flex items-center gap-6 flex-1">
                        <button className="text-primary hover:text-secondary transition-colors">
                            <Search size={18} strokeWidth={1.5} />
                        </button>
                    </div>

                    {/* Center: Brand */}
                    <div className="flex-shrink-0">
                        <a href="/" className="flex flex-col items-center">
                            <span className="text-2xl md:text-3xl font-serif tracking-[0.2em] text-primary">SHARADA STUTI</span>
                            <span className="text-[7px] uppercase tracking-[0.4em] text-orange-accent font-bold mt-1">Heritage Atelier</span>
                        </a>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center justify-end gap-8 flex-1">
                        <div className="hidden lg:flex items-center gap-10">
                            {navLinks.map((link) => (
                                <a 
                                    key={link.name} 
                                    href={link.href} 
                                    className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary hover:text-secondary transition-all relative group overflow-hidden"
                                >
                                    <span className="relative z-10">{link.name}</span>
                                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:animate-shimmer" />
                                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-secondary transition-all duration-500 group-hover:w-full" />
                                </a>
                            ))}
                        </div>
                        <div className="flex items-center gap-6">
                            <button className="text-primary hover:text-secondary transition-colors relative">
                                <ShoppingBag size={18} strokeWidth={1.5} />
                                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-secondary text-white text-[7px] flex items-center justify-center rounded-full font-bold">0</span>
                            </button>
                            <button 
                                className="lg:hidden text-primary"
                                onClick={() => setIsOpen(!isOpen)}
                            >
                                {isOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 bg-ivory/98 backdrop-blur-2xl z-[60] lg:hidden flex flex-col items-center justify-center gap-12"
                    >
                        <button 
                            className="absolute top-10 right-10 text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            <X size={32} />
                        </button>
                        {navLinks.map((link, i) => (
                            <motion.a 
                                key={link.name} 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                href={link.href} 
                                className="text-4xl font-serif text-primary hover:text-secondary transition-colors"
                                onClick={() => setIsOpen(false)}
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
