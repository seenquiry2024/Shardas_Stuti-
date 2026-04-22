import React from 'react';
import { motion } from 'framer-motion';

const collections = [
    { 
        name: 'The Banarasi Edit', 
        tagline: 'Hand-loomed Gold & Silk',
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop', 
        span: 'col-span-1 md:col-span-2 row-span-1' 
    },
    { 
        name: 'Sacred Bridal', 
        tagline: 'Timeless Wedding Silks',
        image: 'https://images.unsplash.com/photo-1595914149670-6bcba6947ed0?q=80&w=1200&auto=format&fit=crop', 
        span: 'col-span-1 row-span-1 md:row-span-2' 
    },
    { 
        name: 'Kanchipuram', 
        tagline: 'Temple Craft Heritage',
        image: 'https://images.unsplash.com/photo-1610030469617-3f96d036136a?q=80&w=1200&auto=format&fit=crop', 
        span: 'col-span-1 row-span-1' 
    },
    { 
        name: 'Daily Grace', 
        tagline: 'Soft Cottons & Linens',
        image: 'https://images.unsplash.com/photo-1590736952148-bf1ac3d027cc?q=80&w=1200&auto=format&fit=crop', 
        span: 'col-span-1 md:col-span-2 row-span-1' 
    },
];

const Collections = () => {
    return (
        <section id="collections" className="py-40 bg-white relative overflow-hidden">
            <div className="max-width px-6 md:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
                    <div className="max-w-2xl">
                        <motion.span 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-secondary uppercase tracking-[0.6em] text-[10px] font-bold mb-6 block"
                        >
                            Atelier Curations
                        </motion.span>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-7xl text-primary font-serif leading-[1.1]"
                        >
                            The Heritage <br />
                            <span className="font-display italic text-orange-accent">Archives</span>
                        </motion.h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:grid-rows-2 h-auto md:h-[1000px]">
                    {collections.map((item, index) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                            className={`relative overflow-hidden group cursor-pointer ${item.span} rounded-sm`}
                        >
                            {/* Mask Reveal Overlay */}
                            <motion.div 
                                initial={{ width: "100%" }}
                                whileInView={{ width: "0%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.2 }}
                                className="absolute inset-0 bg-ivory z-20 pointer-events-none"
                            />
                            
                            <img 
                                src={item.image} 
                                alt={item.name} 
                                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                            />
                            
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-700"></div>
                            
                            {/* Content */}
                            <div className="absolute inset-0 p-12 flex flex-col justify-end z-10">
                                <motion.div 
                                    className="translate-y-8 group-hover:translate-y-0 transition-transform duration-700"
                                >
                                    <span className="text-secondary text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        {item.tagline}
                                    </span>
                                    <h3 className="text-white font-serif text-3xl md:text-5xl mb-6 leading-tight">
                                        {item.name}
                                    </h3>
                                    <div className="w-12 h-[1px] bg-white group-hover:w-full transition-all duration-1000"></div>
                                </motion.div>
                                
                                <div className="mt-8 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
                                    <span className="text-white uppercase tracking-[0.3em] text-[10px] font-bold">Discover Edition</span>
                                    <div className="w-2 h-2 rounded-full bg-orange-accent animate-pulse"></div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collections;
