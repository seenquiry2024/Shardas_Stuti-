import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, ArrowUpRight } from 'lucide-react';

const images = [
    "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1595914149670-6bcba6947ed0?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1610030469617-3f96d036136a?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1590736952148-bf1ac3d027cc?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1583391733975-6a2e4fe59367?q=80&w=600&auto=format&fit=crop",
];

const InstagramGallery = () => {
    return (
        <section className="py-32 bg-white overflow-hidden">
            <div className="max-width px-6 md:px-12 mb-20 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                    <motion.span 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-secondary uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block"
                    >
                        Social Presence
                    </motion.span>
                    <h2 className="text-4xl md:text-5xl text-primary font-serif mb-4">
                        #SharadaStuti<span className="text-secondary italic">Moments</span>
                    </h2>
                    <p className="text-primary/40 font-light text-sm">Join our journey of weaving heritage into the modern world.</p>
                </div>
                
                <motion.a 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="#" 
                    className="flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest font-semibold shadow-lg hover:bg-secondary transition-colors"
                >
                    <Instagram size={16} /> Follow on Instagram <ArrowUpRight size={14} />
                </motion.a>
            </div>

            <div className="flex overflow-hidden">
                <div className="flex gap-4 animate-scroll whitespace-nowrap">
                    {[...images, ...images].map((img, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: (i % 6) * 0.1 }}
                            className="relative w-72 h-72 flex-shrink-0 group overflow-hidden rounded-sm"
                        >
                            <img src={img} alt="Instagram post" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
                            <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary scale-0 group-hover:scale-100 transition-transform duration-500">
                                    <Instagram size={20} strokeWidth={1.5} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InstagramGallery;
