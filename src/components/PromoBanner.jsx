import React from 'react';
import { motion } from 'framer-motion';

const PromoBanner = () => {
    return (
        <section className="relative py-24 md:py-32 bg-primary overflow-hidden flex items-center justify-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] ethnic-pattern pointer-events-none" />
            
            {/* Dynamic Light Beam */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)] pointer-events-none" />

            <div className="max-width relative z-10 px-6">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center text-center"
                >
                    <div className="w-20 h-[1px] bg-secondary/30 mb-10" />
                    
                    <h2 className="text-3xl md:text-5xl lg:text-6xl text-white font-serif italic leading-tight tracking-wide drop-shadow-2xl">
                        “Every Woman’s Dream <span className="gold-gradient font-display not-italic">Woven to Perfection</span>”
                    </h2>
                    
                    <div className="w-20 h-[1px] bg-secondary/30 mt-10" />
                </motion.div>
            </div>
        </section>
    );
};

export default PromoBanner;
