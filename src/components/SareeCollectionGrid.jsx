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

                <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-14 auto-rows-[300px] lg:auto-rows-[400px] grid-flow-dense">
                    {sarees.map((saree, index) => {
                        const layoutClasses = [
                            "md:col-span-2 md:row-span-2", 
                            "md:col-span-2 md:row-span-1", 
                            "md:col-span-1 md:row-span-1",
                            "md:col-span-1 md:row-span-2", 
                            "md:col-span-2 md:row-span-1", 
                            "md:col-span-1 md:row-span-1",
                            "md:col-span-2 md:row-span-2", 
                            "md:col-span-1 md:row-span-1", 
                            "md:col-span-1 md:row-span-2",
                            "md:col-span-2 md:row-span-1", 
                            "md:col-span-1 md:row-span-1",
                            "md:col-span-2 md:row-span-1",
                        ];
                        const spanClass = layoutClasses[index % layoutClasses.length];

                        return (
                            <motion.div
                                key={saree.id}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ 
                                    delay: (index % 4) * 0.05, 
                                    duration: 1.5, 
                                    ease: [0.16, 1, 0.3, 1] 
                                }}
                                whileHover={{ y: -15 }}
                                className={`${spanClass} group relative overflow-hidden rounded-sm cursor-pointer shadow-2xl bg-ivory-dark w-full h-full`}
                            >
                                {/* Parallax Image Container */}
                                <div className="absolute inset-0 w-full h-[120%] -top-[10%] transition-transform duration-[4s] ease-out group-hover:scale-110">
                                    <img 
                                        src={saree.image} 
                                        alt={saree.name} 
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-50 transition-all duration-1000" 
                                    />
                                </div>
                                
                                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
                                
                                {/* Luxury Corner Accents */}
                                <div className="absolute top-10 left-10 z-20 flex flex-col gap-3">
                                    <div className="flex items-center gap-4">
                                        <span className="text-secondary text-[10px] font-bold tracking-widest uppercase opacity-40 group-hover:opacity-100 transition-opacity">
                                            {String(saree.id).padStart(2, '0')}
                                        </span>
                                        <div className="w-4 h-[1px] bg-secondary/30 group-hover:w-12 group-hover:bg-secondary transition-all duration-700" />
                                    </div>
                                </div>

                                {/* Floating Detail Icon */}
                                <div className="absolute top-10 right-10 z-20 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-4 group-hover:translate-x-0">
                                    <div className="w-12 h-12 rounded-full luxury-glass border border-white/20 flex items-center justify-center text-white">
                                        <Eye size={20} strokeWidth={1.5} />
                                    </div>
                                </div>

                                {/* Content Layer */}
                                <div className="absolute inset-0 p-10 lg:p-14 flex flex-col justify-end z-20">
                                    <div className="overflow-hidden mb-4">
                                        <motion.span 
                                            initial={{ y: "100%" }}
                                            whileInView={{ y: 0 }}
                                            className="text-secondary text-[11px] uppercase tracking-[0.6em] font-bold block"
                                        >
                                            {saree.category}
                                        </motion.span>
                                    </div>
                                    
                                    <h3 className="text-3xl lg:text-5xl text-white font-serif leading-tight mb-8 group-hover:translate-x-2 transition-transform duration-1000">
                                        {saree.name}
                                    </h3>
                                    
                                    <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-6 group-hover:translate-y-0">
                                        <button className="px-10 py-4 luxury-glass rounded-full border border-white/20 hover:bg-white hover:text-primary transition-all duration-500">
                                            <span className="text-white group-hover:text-primary uppercase tracking-[0.4em] text-[9px] font-bold">Curate Masterpiece</span>
                                        </button>
                                        <div className="flex flex-col items-end">
                                            <span className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Archive</span>
                                            <span className="text-white font-serif italic text-2xl">{saree.price}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Interactive Shine Effect */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1.5s] ease-in-out pointer-events-none" />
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
