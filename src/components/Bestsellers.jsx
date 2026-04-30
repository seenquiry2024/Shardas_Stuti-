import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ArrowRight } from 'lucide-react';
import { PLACEHOLDER_IMAGE } from '../constants/images';

const products = [
    {
        id: 1,
        name: "Silk Masterpiece",
        subtitle: "Luxury in Every Thread • Pure Silk",
        price: "₹45,999",
        image: PLACEHOLDER_IMAGE,
    },
    {
        id: 2,
        name: "Heritage Kanchipuram",
        subtitle: "Woven for Queens • Regal Silk",
        price: "₹38,500",
        image: PLACEHOLDER_IMAGE,
    },
    {
        id: 3,
        name: "Maheshwari Grace",
        subtitle: "Light as Air • Heritage Weave",
        price: "₹12,400",
        image: PLACEHOLDER_IMAGE,
    },
    {
        id: 4,
        name: "Kalamkari Story",
        subtitle: "Painted with Myth • Artisan Crafted",
        price: "₹18,900",
        image: PLACEHOLDER_IMAGE,
    }
];

const Bestsellers = () => {
    return (
        <section id="products" className="py-48 bg-ivory/30 relative overflow-hidden">
            <div className="max-width px-6 md:px-12">
                <div className="flex flex-col lg:flex-row justify-between items-start mb-32 gap-16">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-4 mb-8"
                        >
                            <span className="text-secondary uppercase tracking-[0.5em] text-[10px] font-bold">The Masterpieces</span>
                            <div className="w-12 h-[1px] bg-secondary/20" />
                        </motion.div>
                        <h2 className="text-6xl md:text-8xl text-primary font-serif leading-[1.1]">
                            <span className="block overflow-hidden pb-2 lg:pb-4">
                                <motion.span 
                                    initial={{ y: "100%" }}
                                    whileInView={{ y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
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
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                                    className="font-display italic text-orange-accent block"
                                >
                                    Catalogue
                                </motion.span>
                            </span>
                        </h2>
                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className="group"
                        >
                            {/* Product Image Wrapper */}
                            <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-white mb-10 shadow-[0_30px_60px_-15px_rgba(74,4,4,0.1)]">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover transition-transform duration-[2.5s] ease-out group-hover:scale-110"
                                />
                                
                                {/* Catalog Serial */}
                                <div className="absolute top-8 left-8 mix-blend-difference">
                                    <span className="text-white/40 text-[9px] font-bold tracking-tighter uppercase">0{index + 1} / 04</span>
                                </div>


                            </div>

                            {/* Product Info */}
                            <div className="space-y-4 text-center">
                                <span className="text-secondary text-[9px] uppercase tracking-[0.4em] font-bold block opacity-40 group-hover:opacity-100 transition-opacity">
                                    {product.subtitle}
                                </span>
                                <h3 className="text-2xl md:text-3xl text-primary font-serif leading-snug">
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
