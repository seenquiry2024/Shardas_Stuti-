import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SAREE_DATA } from '../constants/sareeData';

const SareeCollectionGrid = ({ limit = 25 }) => {
    const [activeFilter, setActiveFilter] = useState("All");
    
    const filteredSarees = activeFilter === "All" 
        ? SAREE_DATA 
        : SAREE_DATA.filter(saree => saree.category === activeFilter);

    const displayedSarees = filteredSarees.slice(0, limit);
    const isMainPage = limit < 25;

    const categories = ["All", "The Bridal Edit", "Banarasi Heritage", "Handloom Silks", "Festive Curations", "Signature Chiffons"];

    return (
        <section id="curated-masterpieces" className="py-10 lg:py-12 bg-ivory/20 relative overflow-hidden">
            {/* Artistic Watermark */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[15vw] font-serif text-primary/[0.03] select-none pointer-events-none z-0 whitespace-nowrap">
                MASTERPIECE
            </div>

            <div className="max-width px-4 md:px-8 relative z-10">
                {isMainPage && (
                    <div className="mb-8 flex flex-col items-center text-center gap-3">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3"
                        >
                            <div className="w-6 h-[1px] bg-secondary/30" />
                            <span className="text-secondary uppercase tracking-[0.4em] text-[10px] font-bold">
                                The Signature Archive
                            </span>
                            <div className="w-6 h-[1px] bg-secondary/30" />
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl md:text-3xl text-primary font-serif leading-tight max-w-4xl"
                        >
                            Curated <span className="font-display italic text-secondary border-b border-secondary/20">Masterpieces</span>
                        </motion.h2>
                        
                        <div className="flex flex-wrap justify-center gap-2 md:gap-4 border-b border-primary/5 pb-2 mt-1">
                            {categories.map((f) => (
                                <button 
                                    key={f} 
                                    onClick={() => setActiveFilter(f)}
                                    className={`text-[8px] md:text-[9px] uppercase tracking-[0.2em] font-bold py-1.5 transition-all duration-500 relative ${activeFilter === f ? 'text-primary' : 'text-primary/30 hover:text-primary'}`}
                                >
                                    {f}
                                    {activeFilter === f && (
                                        <motion.div 
                                            layoutId="activeFilter"
                                            className="absolute bottom-[-1px] left-0 w-full h-[1px] bg-secondary"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* High Density 5-Column Grid */}
                <div className="flex justify-center min-h-[350px]">
                    <motion.div 
                        layout
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 lg:gap-6 max-w-[1600px] w-full justify-items-center"
                    >
                        <AnimatePresence mode='popLayout'>
                            {displayedSarees.map((saree, index) => (
                                <motion.div
                                    layout
                                    key={saree.id}
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                    transition={{ duration: 0.3 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    className="group relative cursor-pointer w-full max-w-[180px] md:max-w-[200px]"
                                >
                                    <div className="relative overflow-hidden rounded-sm shadow-sm transition-all duration-700 group-hover:shadow-lg group-hover:-translate-y-1">
                                        {/* Main Image with Scale Effect */}
                                        <div className="relative aspect-[4/5] overflow-hidden bg-white">
                                            <img 
                                                src={saree.image} 
                                                alt={saree.name} 
                                                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
                                            />
                                            
                                            {/* Cinematic Overlay: Revealed on Hover */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4">
                                                <div className="translate-y-3 group-hover:translate-y-0 transition-all duration-500 delay-75">
                                                    <span className="text-secondary text-[9px] uppercase tracking-[0.4em] font-bold mb-1 block">
                                                        {saree.category}
                                                    </span>
                                                    <h3 className="text-white font-serif text-base mb-2 leading-tight">
                                                        {saree.name}
                                                    </h3>
                                                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                                                        <span className="text-white/40 text-[8px] uppercase tracking-widest">Heritage</span>
                                                        <div className="w-6 h-6 rounded-full border border-secondary/30 flex items-center justify-center group-hover:bg-secondary transition-all duration-500">
                                                            <ArrowRight size={10} className="text-secondary group-hover:text-primary transition-colors" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Sub-label for non-hover state */}
                                    <div className="mt-2.5 flex justify-between items-start opacity-100 group-hover:opacity-0 transition-opacity duration-500 px-1">
                                        <div>
                                            <h4 className="text-primary font-serif text-[12px] leading-tight">{saree.name}</h4>
                                            <p className="text-primary/30 text-[8px] uppercase tracking-[0.2em] mt-1">{saree.category}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>

                {isMainPage && filteredSarees.length > limit && (
                    <div className="mt-20 text-center">
                        <Link 
                            to="/archive"
                            className="group relative inline-flex items-center justify-center px-16 py-6 border-y border-primary/5 hover:border-primary/20 transition-all duration-1000"
                        >
                            {/* Decorative Side Accents */}
                            <div className="absolute top-0 left-0 h-full w-[1px] bg-primary/0 group-hover:bg-primary/20 transition-all duration-700 -translate-x-4 group-hover:translate-x-0" />
                            <div className="absolute top-0 right-0 h-full w-[1px] bg-primary/0 group-hover:bg-primary/20 transition-all duration-700 translate-x-4 group-hover:translate-x-0" />
                            
                            <span className="text-primary uppercase tracking-[0.6em] text-[9px] font-bold transition-all duration-1000 group-hover:tracking-[0.8em]">
                                Full Archive
                            </span>
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default SareeCollectionGrid;

