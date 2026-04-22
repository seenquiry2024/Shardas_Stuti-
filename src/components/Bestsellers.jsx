import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ShoppingCart, ArrowRight } from 'lucide-react';

const products = [
    {
        id: 1,
        name: "Artisan Crimson Banarasi",
        subtitle: "Pure Mulberry Silk • Real Zari",
        price: "₹45,999",
        image: "https://images.unsplash.com/photo-1583391733975-6a2e4fe59367?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 2,
        name: "Antique Gold Kanchipuram",
        subtitle: "Heritage Temple Border",
        price: "₹38,500",
        image: "https://images.unsplash.com/photo-1610030469668-93510ec67d9e?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 3,
        name: "Ethereal Pearl Organza",
        subtitle: "Hand-painted Floral Motifs",
        price: "₹24,999",
        image: "https://images.unsplash.com/photo-1590736952148-bf1ac3d027cc?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: 4,
        name: "Celestial Indigo Zari",
        subtitle: "Deep Indigo • Silver Weave",
        price: "₹32,000",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
    }
];

const Bestsellers = () => {
    return (
        <section id="products" className="py-32 bg-ivory/50">
            <div className="max-width px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div className="text-left max-w-xl">
                        <motion.span 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-secondary uppercase tracking-[0.4em] text-xs font-semibold mb-6 block"
                        >
                            The Masterpieces
                        </motion.span>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-6xl text-primary font-serif leading-tight"
                        >
                            Current <span className="font-display italic text-orange-accent">Bestsellers</span>
                        </motion.h2>
                    </div>
                    <motion.button 
                        whileHover={{ gap: "20px" }}
                        className="flex items-center gap-4 text-primary uppercase tracking-widest text-[11px] font-bold border-b border-primary/10 pb-4 mt-8 md:mt-0 transition-all"
                    >
                        Explore All Artisan Works <ArrowRight size={16} strokeWidth={1} />
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            {/* Product Image Wrapper */}
                            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-white mb-8 shadow-sm">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                                />
                                
                                {/* Absolute Badges */}
                                <div className="absolute top-6 left-6 mix-blend-difference">
                                    <span className="text-white text-[10px] uppercase tracking-widest font-light">
                                        <span className="text-orange-accent mr-2">✦</span> Limited Edition
                                    </span>
                                </div>

                                {/* Floating Quick Add */}
                                <div className="absolute inset-x-6 bottom-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <button className="w-full bg-primary/95 text-white py-4 flex justify-center items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-medium backdrop-blur-sm hover:bg-secondary transition-colors">
                                        <ShoppingCart size={14} strokeWidth={1.5} /> Quick Addition
                                    </button>
                                </div>
                                
                                {/* Overlay Detail View */}
                                <button className="absolute top-6 right-6 p-3 bg-white/10 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100 border border-white/20">
                                    <Eye size={16} strokeWidth={1.2} />
                                </button>
                            </div>

                            {/* Product Info */}
                            <div className="space-y-3 px-1">
                                <span className="text-secondary/60 text-[10px] uppercase tracking-[0.2em] font-medium">
                                    {product.subtitle}
                                </span>
                                <h3 className="text-xl text-primary font-serif leading-snug group-hover:text-secondary transition-colors duration-500">
                                    {product.name}
                                </h3>
                                <div className="flex items-center gap-4 pt-2">
                                    <span className="text-primary font-semibold tracking-wide">{product.price}</span>
                                    <div className="h-[1px] flex-1 bg-primary/5"></div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Bestsellers;
