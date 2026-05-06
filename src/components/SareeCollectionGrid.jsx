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

    const categories = ["All", "The Bridal Edit", "Banarasi Legacy", "Handloom Silks", "Festive Curations", "Signature Chiffons"];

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
                                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4">
                                                <div className="flex justify-end pt-2">
                                                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 backdrop-blur-sm transition-all duration-500">
                                                        <ArrowRight size={14} className="text-white transition-colors" />
                                                    </div>
                                                </div>
                                            </div>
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
                            className="group relative inline-flex items-center justify-center px-14 py-4 border border-primary/20 rounded-full transition-all duration-700 hover:border-primary"
                        >
                            <div className="absolute inset-0 bg-primary opacity-0 scale-[0.98] group-hover:opacity-100 group-hover:scale-100 transition-all duration-700 rounded-full" />
                            <span className="relative z-10 text-primary group-hover:text-white uppercase tracking-[0.4em] text-[10px] font-bold transition-all duration-700">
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

