import React from 'react';
import { motion } from 'framer-motion';

const PromoBanner = () => {
    return (
        <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1595914149661-897db9e1596e?q=80&w=2000&auto=format&fit=crop" 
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
                
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl text-white font-serif mb-12 tracking-tight"
                >
                    Wedding Collection <br />
                    <span className="text-secondary italic">2026 Now Live</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                >
                    <button className="bg-secondary text-primary px-12 py-4 font-semibold uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-xl">
                        Explore Bridal Collection
                    </button>
                </motion.div>
            </div>
            
            {/* Decorative Border */}
            <div className="absolute inset-10 border border-secondary/30 pointer-events-none -z-0"></div>
        </section>
    );
};

export default PromoBanner;
