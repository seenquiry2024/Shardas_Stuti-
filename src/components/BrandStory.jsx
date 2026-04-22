import React from 'react';
import { motion } from 'framer-motion';

const BrandStory = () => {
    return (
        <section id="heritage" className="py-40 bg-white overflow-hidden relative">
            {/* Background Accent */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-secondary/5 rounded-full blur-[120px]"></div>

            <div className="max-width px-6 md:px-12">
                <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
                    {/* Image Composition */}
                    <div className="flex-1 relative order-2 lg:order-1">
                        <div className="relative z-10 grid grid-cols-2 gap-4">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2 }}
                                className="pt-20"
                            >
                                <img 
                                    src="https://images.unsplash.com/photo-1595914149670-6bcba6947ed0?q=80&w=1000&auto=format&fit=crop" 
                                    alt="Artisan Weaving" 
                                    className="w-full aspect-[3/4] object-cover rounded-sm shadow-2xl"
                                />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: -40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, delay: 0.2 }}
                            >
                                <img 
                                    src="https://images.unsplash.com/photo-1610030469617-3f96d036136a?q=80&w=1000&auto=format&fit=crop" 
                                    alt="Silk Detail" 
                                    className="w-full aspect-[3/4] object-cover rounded-sm shadow-2xl"
                                />
                            </motion.div>
                        </div>
                        
                        {/* Floating Caption */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                            className="absolute -bottom-10 left-10 bg-primary p-8 text-white z-20 max-w-[200px] shadow-2xl hidden md:block"
                        >
                            <p className="font-serif italic text-sm leading-relaxed">
                                "Every thread carries a prayer, every weave a legacy."
                            </p>
                        </motion.div>
                    </div>

                    {/* Text Side */}
                    <div className="flex-1 order-1 lg:order-2">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                        >
                            <span className="text-secondary uppercase tracking-[0.5em] text-[10px] font-bold mb-8 block">
                                The Divine Thread
                            </span>
                            <h2 className="text-5xl md:text-7xl text-primary font-serif mb-10 leading-[1.1]">
                                Our Sacred <br />
                                <span className="font-display italic text-secondary">Heritage</span>
                            </h2>
                            
                            <div className="space-y-8 text-primary/60 font-light leading-[1.8] text-lg font-sans">
                                <p>
                                    Sharada Stuti was envisioned as a sanctuary for India's most profound textile traditions. Named after the goddess of wisdom and arts, our atelier is a tribute to the silent poetry of the handloom.
                                </p>
                                <p>
                                    We believe a saree is more than just six yards of fabric; it is a sacred scroll of history, a vessel of ancestral knowledge, and a celebration of the feminine spirit. By partnering directly with master weavers, we ensure that every masterpiece remains untarnished by the haste of the modern world.
                                </p>
                                
                                <div className="pt-10 flex flex-col gap-8">
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-[1px] bg-secondary"></div>
                                        <p className="text-primary font-serif italic text-2xl">Traditional Hand-weaving</p>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-[1px] bg-secondary"></div>
                                        <p className="text-primary font-serif italic text-2xl">Ethical Artisan Sourcing</p>
                                    </div>
                                </div>
                            </div>

                            <motion.button 
                                whileHover={{ x: 10 }}
                                className="group flex items-center gap-6 text-primary uppercase tracking-[0.4em] text-[11px] font-bold mt-16"
                            >
                                Discover Our Journey <div className="w-10 h-[1px] bg-primary group-hover:w-16 group-hover:bg-secondary transition-all"></div>
                            </motion.button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandStory;
