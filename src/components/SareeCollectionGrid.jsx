import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PLACEHOLDER_IMAGE } from '../constants/images';

const sarees = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    name: `Exquisite Saree ${String(i + 1).padStart(2, '0')}`,
    category: i % 2 === 0 ? "Silk Heritage" : "Artisan Cotton",
    price: `₹${(15000 + (i * 1250)).toLocaleString()}`,
    image: PLACEHOLDER_IMAGE
}));

const SareeCollectionGrid = ({ limit = 25 }) => {
    const displayedSarees = sarees.slice(0, limit);
    const isMainPage = limit < 25;

    return (
        <section id="full-collection" className="py-20 lg:py-32 bg-ivory/20 relative overflow-hidden">
            {/* Artistic Watermark */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[15vw] font-serif text-primary/[0.03] select-none pointer-events-none z-0 whitespace-nowrap">
                MASTERPIECE
            </div>

            <div className="max-width px-6 md:px-12 relative z-10">
                {isMainPage && (
                    <div className="mb-24 flex flex-col items-center text-center gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-4"
                        >
                            <div className="w-12 h-[1px] bg-secondary/30" />
                            <span className="text-secondary uppercase tracking-[0.5em] text-[10px] font-bold">
                                The Signature Archive
                            </span>
                            <div className="w-12 h-[1px] bg-secondary/30" />
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl text-primary font-serif leading-tight max-w-4xl"
                        >
                            Curated <span className="font-display italic text-secondary border-b-2 border-secondary/20">Masterpieces</span>
                        </motion.h2>
                        
                        <div className="flex gap-10 border-b border-primary/5 pb-4 mt-4">
                            {["All", "Silks", "Cottons", "Heritage"].map((f, i) => (
                                <button key={f} className={`text-[9px] uppercase tracking-[0.3em] font-bold ${i === 0 ? 'text-primary' : 'text-primary/30'}`}>{f}</button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Centered 3-Column Masterpiece Grid */}
                <div className="flex justify-center">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20 max-w-[1200px] w-full justify-items-center">
                        {displayedSarees.map((saree, index) => (
                            <motion.div
                                key={saree.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 1, delay: (index % 4) * 0.1 }}
                                className="group relative cursor-pointer"
                            >
                            <div className="relative overflow-hidden rounded-sm shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-2">
                                {/* Main Image with Scale Effect */}
                                <div className="relative aspect-[3/4] overflow-hidden bg-white">
                                    <img 
                                        src={saree.image} 
                                        alt={saree.name} 
                                        className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                                    />
                                    
                                    {/* Cinematic Overlay: Reveal from Bottom */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10">
                                        <div className="translate-y-10 group-hover:translate-y-0 transition-all duration-700 delay-100">
                                            <span className="text-secondary text-[9px] uppercase tracking-[0.5em] font-bold mb-4 block">
                                                {saree.category}
                                            </span>
                                            <h3 className="text-white font-serif text-2xl mb-6 leading-tight">
                                                {saree.name}
                                            </h3>
                                            <div className="flex items-center justify-between pt-6 border-t border-white/10">
                                                <div className="flex flex-col">
                                                    <span className="text-white/40 text-[8px] uppercase tracking-widest mb-1">Investment</span>
                                                    <span className="text-secondary font-serif text-xl">{saree.price}</span>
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
                                    <p className="text-primary/30 text-[9px] uppercase tracking-[0.3em] mt-1">{saree.category}</p>
                                </div>
                                <span className="text-secondary font-serif italic text-base">{saree.price}</span>
                            </div>
                        </motion.div>
                    ))}
                    </div>
                </div>

                {isMainPage && (
                    <div className="mt-32 text-center">
                        <Link 
                            to="/archive"
                            className="group relative inline-block px-20 py-6 border border-primary/10 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
                            <span className="relative text-primary group-hover:text-white uppercase tracking-[0.6em] text-[10px] font-bold transition-colors">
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
