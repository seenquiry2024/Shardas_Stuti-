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
        <section id="curated-masterpieces" className="py-16 lg:py-24 bg-ivory/20 relative overflow-hidden">
            {/* Artistic Watermark */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[15vw] font-serif text-primary/[0.03] select-none pointer-events-none z-0 whitespace-nowrap">
                MASTERPIECE
            </div>

            <div className="max-width px-6 md:px-12 relative z-10">
                {isMainPage && (
                    <div className="mb-16 flex flex-col items-center text-center gap-6">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-4"
                        >
                            <div className="w-12 h-[1px] bg-secondary/30" />
                            <span className="text-secondary uppercase tracking-[0.5em] text-[15px] font-bold">
                                The Signature Archive
                            </span>
                            <div className="w-12 h-[1px] bg-secondary/30" />
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl text-primary font-serif leading-tight max-w-4xl"
                        >
                            Curated <span className="font-display italic text-secondary border-b-2 border-secondary/20">Masterpieces</span>
                        </motion.h2>
                        
                        <div className="flex flex-wrap justify-center gap-4 md:gap-10 border-b border-primary/5 pb-6 mt-4">
                            {categories.map((f) => (
                                <button 
                                    key={f} 
                                    onClick={() => setActiveFilter(f)}
                                    className={`text-[11px] md:text-[13px] uppercase tracking-[0.3em] font-bold py-2 transition-all duration-500 relative ${activeFilter === f ? 'text-primary' : 'text-primary/30 hover:text-primary'}`}
                                >
                                    {f}
                                    {activeFilter === f && (
                                        <motion.div 
                                            layoutId="activeFilter"
                                            className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-secondary"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Centered 3-Column Masterpiece Grid */}
                <div className="flex justify-center min-h-[600px]">
                    <motion.div 
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20 max-w-[1200px] w-full justify-items-center"
                    >
                        <AnimatePresence mode='popLayout'>
                            {displayedSarees.map((saree, index) => (
                                <motion.div
                                    layout
                                    key={saree.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.5 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    className="group relative cursor-pointer w-full max-w-[350px]"
                                >
                                    <div className="relative overflow-hidden rounded-sm shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-2">
                                        {/* Main Image with Scale Effect */}
                                        <div className="relative aspect-[3/4] overflow-hidden bg-white">
                                            <img 
                                                src={saree.image} 
                                                alt={saree.name} 
                                                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110" 
                                            />
                                            
                                            {/* Cinematic Overlay: Reveal from Bottom */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10">
                                                <div className="translate-y-10 group-hover:translate-y-0 transition-all duration-700 delay-100">
                                                    <span className="text-secondary text-[14px] uppercase tracking-[0.5em] font-bold mb-4 block">
                                                        {saree.category}
                                                    </span>
                                                    <h3 className="text-white font-serif text-2xl mb-6 leading-tight">
                                                        {saree.name}
                                                    </h3>
                                                    <div className="flex items-center justify-between pt-6 border-t border-white/10">
                                                        <div className="flex flex-col">
                                                            <span className="text-white/40 text-[12px] uppercase tracking-widest mb-1">Handcrafted with Love</span>
                                                        </div>
                                                        <div className="w-12 h-12 rounded-full border border-secondary/30 flex items-center justify-center group-hover:bg-secondary transition-all duration-500">
                                                            <ArrowRight size={18} className="text-secondary group-hover:text-primary transition-colors" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        {/* Floating Frame Detail */}
                                        <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-colors pointer-events-none" />
                                    </div>
                                    
                                    {/* Sub-label for non-hover state (Minimalist) */}
                                    <div className="mt-6 flex justify-between items-start opacity-100 group-hover:opacity-0 transition-opacity duration-500 px-2">
                                        <div>
                                            <h4 className="text-primary font-serif text-lg">{saree.name}</h4>
                                            <p className="text-primary/30 text-[14px] uppercase tracking-[0.3em] mt-1">{saree.category}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>

                {isMainPage && filteredSarees.length > limit && (
                    <div className="mt-16 text-center">
                        <Link 
                            to="/archive"
                            className="group relative inline-block px-20 py-6 border border-primary/10 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
                            <span className="relative text-primary group-hover:text-white uppercase tracking-[0.6em] text-[15px] font-bold transition-colors">
                                View All
                            </span>
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default SareeCollectionGrid;

