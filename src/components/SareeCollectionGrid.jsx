import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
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
                            className="text-5xl md:text-7xl text-primary font-serif leading-tight max-w-4xl"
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

                {/* Gallery Grid / Masonry */}
                <div className={`${isMainPage ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12' : 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8'} max-w-7xl mx-auto`}>
                    {displayedSarees.map((saree, index) => (
                        <motion.div
                            key={saree.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: (index % 4) * 0.1 }}
                            className={`${!isMainPage ? 'break-inside-avoid' : ''} group relative overflow-hidden rounded-sm cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700 w-full`}
                        >
                            {/* Gallery Image */}
                            <div className={`relative w-full overflow-hidden bg-white ${isMainPage ? 'aspect-[3/4]' : 'h-auto'}`}>
                                <img 
                                    src={saree.image} 
                                    alt={saree.name} 
                                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                                />
                                
                                {/* Overlay: Hidden by default, elegant reveal */}
                                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 backdrop-blur-[2px] flex flex-col justify-end p-8">
                                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="text-secondary text-[10px] uppercase tracking-[0.4em] font-bold mb-2 block">{saree.category}</span>
                                        <h3 className="text-white font-serif text-xl mb-4">{saree.name}</h3>
                                        <div className="flex items-center justify-between pt-4 border-t border-white/20">
                                            <span className="text-white/60 text-[9px] uppercase tracking-widest font-bold">Details</span>
                                            <span className="text-secondary font-serif italic">{saree.price}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Subtle Frame Shadow on Hover */}
                            <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-colors pointer-events-none" />
                        </motion.div>
                    ))}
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
