import React from 'react';
import { motion } from 'framer-motion';
import { PLACEHOLDER_IMAGE } from '../constants/images';

const PromoBanner = () => {
    return (
        <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img 
                    src={PLACEHOLDER_IMAGE} 
                    alt="Wedding Collection" 
                    className="w-full h-full object-cover scale-110"
                />
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
            </div>

            <div className="relative z-10 text-center px-6 max-w-4xl">
                <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-secondary uppercase tracking-[0.5em] text-sm md:text-base font-medium mb-8 block"
                >
                    Exclusively for the Bride
                </motion.span>
                
                <h2 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif mb-12 tracking-tight">
                    <span className="block overflow-hidden pb-2">
                        <motion.span 
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                            className="block"
                        >
                            Wedding Collection
                        </motion.span>
                    </span>
                    <span className="block overflow-hidden">
                        <motion.span 
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                            className="text-secondary italic block"
                        >
                            2026 Now Live
                        </motion.span>
                    </span>
                </h2>


            </div>
            
            {/* Decorative Border */}
            <div className="absolute inset-10 border border-secondary/30 pointer-events-none -z-0"></div>
        </section>
    );
};

export default PromoBanner;
