import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ArrowRight } from 'lucide-react';
import { PLACEHOLDER_IMAGE } from '../constants/images';

const products = [
    {
        id: 1,
        name: "Silk Masterpiece",
        subtitle: "Luxury in Every Thread • Pure Silk",
        image: PLACEHOLDER_IMAGE,
    },
    {
        id: 2,
        name: "Legacy Kanchipuram",
        subtitle: "Woven for Queens • Regal Silk",
        image: PLACEHOLDER_IMAGE,
    },
    {
        id: 3,
        name: "Maheshwari Grace",
        subtitle: "Light as Air • Traditional Weave",
        image: PLACEHOLDER_IMAGE,
    },
    {
        id: 4,
        name: "Kalamkari Story",
        subtitle: "Painted with Myth • Artisan Crafted",
        image: PLACEHOLDER_IMAGE,
    }
];

const Bestsellers = () => {
    return (
        <section className="py-12 bg-ivory/30 relative overflow-hidden">
            <div className="max-width px-4 md:px-8">
                <div className="flex flex-col lg:flex-row justify-between items-start mb-10 gap-10">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-4"
                        >
                            <span className="text-secondary uppercase tracking-[0.4em] text-[11px] font-bold">The Masterpieces</span>
                            <div className="w-8 h-[1px] bg-secondary/20" />
                        </motion.div>
                        <h2 className="text-2xl md:text-4xl text-primary font-serif leading-[1.1]">
                            <span className="block overflow-hidden pb-1">
                                <motion.span 
                                    initial={{ y: "100%" }}
                                    whileInView={{ y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                    className="block"
                                >
                                    Artisan
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden">
                                <motion.span 
                                    initial={{ y: "100%" }}
                                    whileInView={{ y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                                    className="font-display italic text-orange-accent block"
                                >
                                    Catalogue
                                </motion.span>
                            </span>
                        </h2>
                    </div>

                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="group"
                        >
                            {/* Product Image Wrapper */}
                            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-white mb-4 shadow-sm">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
                                />
                                
                                {/* Catalog Serial */}
                                <div className="absolute top-4 left-4 mix-blend-difference">
                                    <span className="text-white/40 text-[10px] font-bold tracking-tighter uppercase">0{index + 1} / 04</span>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="space-y-1 text-center">
                                <span className="text-secondary text-[10px] uppercase tracking-[0.3em] font-bold block opacity-40 group-hover:opacity-100 transition-opacity">
                                    {product.subtitle}
                                </span>
                                <h3 className="text-lg md:text-xl text-primary font-serif leading-snug">
                                    {product.name}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Bestsellers;
