import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ExternalLink, Eye } from 'lucide-react';

const sarees = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    name: `Exquisite Saree ${String(i + 1).padStart(2, '0')}`,
    category: i % 2 === 0 ? "Silk Heritage" : "Artisan Cotton",
    price: `₹${(15000 + (i * 1250)).toLocaleString()}`,
    image: `https://images.unsplash.com/photo-${[
        '1610030469983-98e550d6193c',
        '1583391733975-6a2e4fe59367',
        '1610030469668-93510ec67d9e',
        '1590736952148-bf1ac3d027cc',
        '1610030469617-3f96d036136a',
        '1583391733956-6c78276477e2',
        '1595914149670-6bcba6947ed0'
    ][i % 7]}?q=80&w=800&auto=format&fit=crop`
}));

const SareeCollectionGrid = () => {
    return (
        <section id="full-collection" className="py-20 lg:py-32 bg-white relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-ivory to-transparent" />
            <div className="absolute -left-20 top-1/4 text-[10rem] lg:text-[20rem] font-serif text-primary/[0.02] -rotate-90 select-none pointer-events-none">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-8 gap-y-20">
                    {sarees.map((saree, index) => (
                        <motion.div
                            key={saree.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ 
                                delay: (index % 5) * 0.05, 
                                duration: 1.2, 
                                ease: [0.16, 1, 0.3, 1] 
                            }}
                            className="group"
                        >
                            <div className="relative aspect-[3/4] overflow-hidden bg-ivory/50 rounded-sm mb-8 shadow-[0_20px_50px_rgba(74,4,4,0.03)] group-hover:shadow-[0_40px_80px_rgba(74,4,4,0.1)] transition-all duration-1000">
                                <img
                                    src={saree.image}
                                    alt={saree.name}
                                    className="w-full h-full object-cover transition-transform duration-[3s] ease-out group-hover:scale-110"
                                />
                                
                                {/* Serial Number */}
                                <div className="absolute top-6 left-6 mix-blend-difference">
                                    <span className="text-white/40 text-[9px] font-bold tracking-tighter uppercase">
                                        Collection / {String(saree.id).padStart(2, '0')}
                                    </span>
                                </div>

                                {/* Hover Actions */}
                                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                
                                <div className="absolute inset-x-6 bottom-6 flex flex-col gap-2 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                                    <button className="w-full luxury-glass text-primary py-4 flex justify-center items-center gap-3 text-[9px] uppercase tracking-[0.3em] font-bold hover:bg-primary hover:text-white transition-all duration-500">
                                        <Eye size={14} strokeWidth={1.5} /> View Details
                                    </button>
                                </div>
                                
                                <button className="absolute top-6 right-6 w-10 h-10 rounded-full luxury-glass flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-700 hover:bg-white">
                                    <Heart size={16} strokeWidth={1.5} />
                                </button>
                            </div>

                            <div className="space-y-4 text-center px-2">
                                <span className="text-secondary text-[9px] uppercase tracking-[0.4em] font-bold block opacity-40 group-hover:opacity-100 transition-all duration-700">
                                    {saree.category}
                                </span>
                                <h3 className="text-2xl text-primary font-serif leading-tight">
                                    {saree.name}
                                </h3>
                                <div className="flex items-center justify-center gap-4 pt-2">
                                    <div className="w-4 h-[1px] bg-primary/10" />
                                    <span className="text-primary font-bold tracking-widest text-xs">{saree.price}</span>
                                    <div className="w-4 h-[1px] bg-primary/10" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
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
