import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ExternalLink, Eye } from 'lucide-react';
import { PLACEHOLDER_IMAGE, PLACEHOLDER_TEXTURE } from '../constants/images';

const sarees = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    name: `Exquisite Saree ${String(i + 1).padStart(2, '0')}`,
    category: i % 2 === 0 ? "Silk Heritage" : "Artisan Cotton",
    price: `₹${(15000 + (i * 1250)).toLocaleString()}`,
    image: PLACEHOLDER_IMAGE
}));

const SareeCollectionGrid = () => {
    return (
        <section id="full-collection" className="py-20 lg:py-32 bg-white relative overflow-hidden">
            {/* Background Saree Texture - Subtle */}
            <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none grayscale contrast-125">
                <img 
                    src={PLACEHOLDER_TEXTURE} 
                    className="w-full h-full object-cover"
                    alt="Saree Texture Background"
                />
            </div>

            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-ivory to-transparent z-1" />
            <div className="absolute -left-20 top-1/4 text-[10rem] lg:text-[20rem] font-serif text-primary/[0.02] -rotate-90 select-none pointer-events-none z-1">
                ATELIER
            </div>

            <div className="max-width px-6 md:px-12">
                <div className="mb-16 lg:mb-24 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-10 lg:gap-12 text-center lg:text-left">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center justify-center lg:justify-start gap-4 mb-6"
                        >
                            <span className="text-secondary uppercase tracking-[0.5em] text-[8px] lg:text-[10px] font-bold">
                                The Signature Catalog
                            </span>
                            <div className="w-8 lg:w-12 h-[1px] bg-secondary/30" />
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl lg:text-8xl text-primary font-serif leading-[1.1] lg:leading-[0.9]"
                        >
                            Curated <span className="font-display italic text-secondary">Masterpieces</span>
                        </motion.h2>
                    </div>

                    {/* Placeholder Filter Bar */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="flex flex-wrap justify-center lg:justify-start gap-6 lg:gap-8 border-b border-primary/5 pb-4 w-full md:w-auto"
                    >
                        {["All Weaves", "Pure Silk", "Heritage Cotton", "Artisan Blends"].map((filter, i) => (
                            <button key={filter} className={`text-[9px] uppercase tracking-[0.3em] font-bold ${i === 0 ? 'text-primary' : 'text-primary/30 hover:text-primary transition-colors'}`}>
                                {filter}
                            </button>
                        ))}
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">
                    {sarees.map((saree, index) => {
                        // Create a more balanced editorial pattern
                        const isLarge = index % 7 === 0;
                        const isVertical = index % 4 === 0 && !isLarge;
                        
                        return (
                            <motion.div
                                key={saree.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ 
                                    duration: 1.2, 
                                    ease: [0.16, 1, 0.3, 1] 
                                }}
                                className={`relative group overflow-hidden rounded-sm cursor-pointer shadow-[0_30px_60px_-15px_rgba(74,4,4,0.1)] hover:shadow-[0_50px_100px_-20px_rgba(74,4,4,0.2)] transition-all duration-1000 ${isLarge ? 'md:col-span-2 aspect-[16/10]' : isVertical ? 'aspect-[3/5]' : 'aspect-[3/4]'}`}
                            >
                                {/* High-End Image Reveal */}
                                <div className="absolute inset-0 scale-105 group-hover:scale-100 transition-transform duration-[2.5s] ease-out">
                                    <img 
                                        src={saree.image} 
                                        alt={saree.name} 
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 brightness-[0.85] group-hover:brightness-100 transition-all duration-1000" 
                                    />
                                </div>
                                
                                {/* Refined Overlays */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-1000" />
                                
                                {/* Serial Tag */}
                                <div className="absolute top-8 left-8 z-20">
                                    <div className="luxury-glass px-4 py-2 rounded-full border border-white/10">
                                        <span className="text-white text-[9px] font-bold tracking-widest">
                                            {String(saree.id).padStart(2, '0')}
                                        </span>
                                    </div>
                                </div>

                                {/* Content Layer - Editorial Style */}
                                <div className="absolute inset-0 p-10 lg:p-12 flex flex-col justify-end z-20">
                                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                        <span className="text-secondary text-[10px] lg:text-[12px] uppercase tracking-[0.5em] font-bold mb-4 block">
                                            {saree.category}
                                        </span>
                                        
                                        <h3 className={`text-white font-serif leading-tight mb-8 ${isLarge ? 'text-5xl lg:text-7xl' : 'text-3xl lg:text-4xl'}`}>
                                            {saree.name}
                                        </h3>
                                    </div>
                                    
                                    <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0 pt-8 border-t border-white/10">
                                        <div className="flex items-center gap-4">
                                            <span className="text-white uppercase tracking-[0.4em] text-[9px] font-bold">Curate Piece</span>
                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(184,134,11,0.5)]" />
                                        </div>
                                        <span className="text-white/60 font-serif italic text-2xl">{saree.price}</span>
                                    </div>
                                </div>

                                {/* Subtle Shine Reveal */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-secondary/0 via-secondary/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
                            </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-40 text-center"
                >
                    <div className="inline-flex flex-col items-center gap-6">
                        <p className="text-primary/40 text-[10px] uppercase tracking-[0.4em] font-bold">Discover More of Our Heritage</p>
                        <button className="group relative px-16 py-6 overflow-hidden">
                            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out" />
                            <span className="relative text-primary group-hover:text-white uppercase tracking-[0.5em] text-[10px] font-bold transition-colors duration-500">
                                View Entire Archive
                            </span>
                            <div className="absolute inset-0 border border-primary/20" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default SareeCollectionGrid;
