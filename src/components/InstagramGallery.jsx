import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { PLACEHOLDER_IMAGE, BRAND_LOGO } from '../constants/images';

const images = [
    PLACEHOLDER_IMAGE,
    PLACEHOLDER_IMAGE,
    PLACEHOLDER_IMAGE,
    PLACEHOLDER_IMAGE,
    PLACEHOLDER_IMAGE,
    PLACEHOLDER_IMAGE,
];

const InstagramGallery = () => {
    return (
        <section id="gallery" className="py-16 bg-white overflow-hidden relative">
            {/* Background Logo Watermark */}
            <div className="absolute top-0 right-0 w-[40vw] opacity-[0.015] pointer-events-none select-none">
                <img src={BRAND_LOGO} alt="" className="w-full h-auto" />
            </div>
            
            <div className="max-width px-6 md:px-12 mb-12 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                    <motion.span 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-secondary uppercase tracking-[0.4em] text-[15px] font-bold mb-4 block"
                    >
                        Social Presence
                    </motion.span>
                    <h2 className="text-2xl md:text-4xl text-primary font-serif mb-4">
                        #ShardasStuti<span className="text-secondary italic">Moments</span>
                    </h2>
                    <p className="text-primary/80 font-light text-sm">Join our journey of weaving tradition into the modern world.</p>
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
