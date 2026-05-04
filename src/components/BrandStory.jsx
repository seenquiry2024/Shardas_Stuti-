import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';
import { PLACEHOLDER_IMAGE } from '../constants/images';

const BrandStory = () => {
    return (
        <section id="story" className="py-56 bg-ivory overflow-hidden relative ethnic-pattern">
            {/* Background Decorative Mandala */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[60%] aspect-square opacity-[0.03] pointer-events-none select-none">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-secondary">
                    <path d="M50 50 m-50 0 a 50 50 0 1 0 100 0 a 50 50 0 1 0 -100 0 M50 50 m-40 0 a 40 40 0 1 0 80 0 a 40 40 0 1 0 -80 0 M50 50 m-30 0 a 30 30 0 1 0 60 0 a 30 30 0 1 0 -60 0" />
                </svg>
            </div>

            {/* Background Accent Text */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[10vw] lg:text-[15vw] font-serif text-primary/[0.02] pointer-events-none select-none -rotate-90 origin-left">
                ABOUT US
            </div>

            <div className="max-width relative z-10">
                <div className="flex flex-col lg:flex-row gap-32 lg:gap-48 items-center">
                    
                    {/* Left: Multilayered Image Composition */}
                    <div className="lg:w-1/2 relative w-full px-10 lg:px-0">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                            className="relative z-10 aspect-[3/4] rounded-sm overflow-hidden shadow-[0_50px_100px_-20px_rgba(74,4,4,0.2)]"
                        >
                            <img 
                                src={PLACEHOLDER_IMAGE} 
                                alt="Founder Ranjini Venkataraman" 
                                className="w-full h-full object-cover grayscale brightness-90 hover:brightness-100 transition-all duration-[2s]"
                            />
                            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
                        </motion.div>

                        {/* Floating Detail Overlay */}
                        <motion.div 
                            initial={{ opacity: 0, x: 60 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.6 }}
                            className="absolute -top-16 -right-16 w-56 h-72 border-[12px] border-white rounded-sm overflow-hidden z-20 hidden lg:block shadow-2xl"
                        >
                            <img 
                                src={PLACEHOLDER_IMAGE} 
                                alt="Saree Weaving Detail" 
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        {/* Vertical Heritage Tag */}
                        <div className="absolute -bottom-24 -left-12 text-[9px] uppercase tracking-[1.2em] text-primary/30 font-bold rotate-90 origin-left select-none whitespace-nowrap">
                            A LEGACY WOVEN IN SAREES
                        </div>
                    </div>

                    {/* Right: Narrative & Manifesto */}
                    <div className="lg:w-1/2 px-6 lg:px-0">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="flex items-center gap-6 mb-10">
                                <div className="w-12 h-[1px] bg-orange-accent" />
                                <span className="text-orange-accent uppercase tracking-[0.6em] text-[10px] font-bold">
                                    Our Story
                                </span>
                            </div>
                            
                            <h2 className="text-4xl md:text-6xl lg:text-7xl text-primary font-serif mb-10 lg:mb-14 leading-[0.9] lg:leading-[0.85] tracking-tight">
                                <span className="block overflow-hidden pb-2 lg:pb-4">
                                    <motion.span 
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                        className="block"
                                    >
                                        A Legacy Woven
                                    </motion.span>
                                </span>
                                <span className="block overflow-hidden">
                                    <motion.span 
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                                        className="font-display italic gold-gradient block"
                                    >
                                        in Sarees
                                    </motion.span>
                                </span>
                            </h2>
                            
                            <div className="space-y-12 text-primary/60 font-light leading-[1.9] text-lg font-sans mb-20">
                                <p className="text-2xl text-primary font-serif italic mb-10">The Poetry of the Loom</p>
                                <p>
                                    At Shardas Stuti, sarees are not just garments - they are memories, milestones, and masterpieces. For over <span className="text-primary font-medium">35 years</span>, our journey has been woven from a single thread of passion into a rich tapestry of tradition, craftsmanship, and community.
                                </p>
                                <p className="text-xl text-primary font-serif mt-16 mb-6">How It Began</p>
                                <p>
                                    It all started in a quiet corner of Bangalore, where our mother and founder, <span className="text-primary font-medium italic">Ranjini Venkataraman</span> - a woman with an eye for detail and a heart full of heritage - opened the doors to what would become a haven for lovers of Indian textiles. What began as a modest collection of handpicked sarees soon grew into a lifelong pursuit of understanding the soul of the saree.
                                </p>
                                <p>
                                    From early-morning visits to weaving clusters, to long conversations with artisans across Tamil Nadu, Andhra Pradesh, and Karnataka - every piece in our collection has been chosen with care, respect, and a deep appreciation for the hands that made it.
                                </p>
                                
                                <div className="p-12 border-l-4 border-orange-accent bg-primary/[0.02] mt-16 mb-16 relative group">
                                    <Quote className="absolute top-8 right-8 text-orange-accent/5 group-hover:text-orange-accent/10 transition-colors" size={64} strokeWidth={1} />
                                    <p className="text-2xl font-serif italic text-primary leading-relaxed relative z-10">
                                        "A Mother's instinct. Two Daughters' ambition. One unstoppable brand."
                                    </p>
                                </div>

                                <p>
                                    Today, that legacy finds a renewed voice in Shardas Stuti, led by Ranjini and her two daughters. Together, they have shaped a brand that moves effortlessly between past and present — where the richness of Kanjivaram silks and the lightness of handloom cottons are reimagined through a contemporary lens.
                                </p>
                                
                                <p className="text-primary/70 italic text-lg border-t border-primary/5 pt-12">
                                    There is an intentional restraint to everything we do. Nothing feels excessive; everything feels considered. The drape, the texture, the palette - each element speaks of a design philosophy rooted in clarity and purpose.
                                </p>
                            </div>


                        </motion.div>
                    </div>
                </div>

                {/* Articles Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-56 pt-40 border-t border-primary/5"
                >
                    <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-10">
                        <div className="max-w-2xl">
                            <span className="text-secondary uppercase tracking-[0.5em] text-[10px] font-bold mb-6 block">Press & Media</span>
                            <h3 className="text-4xl md:text-6xl text-primary font-serif">Articles that Speak <br /><span className="italic gold-gradient font-display">About Me</span></h3>
                        </div>
                        <p className="text-primary/40 text-[10px] uppercase tracking-[0.3em] font-bold pb-4">Featured Publications</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
                        {[
                            { pub: "Vogue Heritage", date: "Oct 2023", title: "Ranjini Venkataraman: The Woman Weaving Bangalore's Heritage" },
                            { pub: "The Hindu Editorial", date: "Aug 2023", title: "Preserving the Past: How Shardas’ Stuti is Keeping Traditions Alive" },
                            { pub: "Architectural Digest", date: "Jan 2024", title: "The Art of the Drape: Interior Spaces and Heritage Weaves" }
                        ].map((article, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                className="group cursor-pointer flex flex-col h-full"
                            >
                                <div className="relative aspect-[4/5] bg-ivory-dark overflow-hidden rounded-sm mb-10 shadow-2xl border border-primary/5">
                                    {/* Magazine Header Overlay */}
                                    <div className="absolute top-0 left-0 w-full p-8 z-20 flex justify-between items-start">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-white text-[10px] uppercase tracking-[0.3em] font-bold drop-shadow-md">Issue No. {String(index + 1).padStart(2, '0')}</span>
                                            <span className="text-white/60 text-[8px] uppercase tracking-widest drop-shadow-md">{article.date}</span>
                                        </div>
                                        <div className="w-10 h-10 rounded-full luxury-glass flex items-center justify-center text-white border-white/20">
                                            <ArrowRight size={18} strokeWidth={1.5} className="group-hover:rotate-[-45deg] transition-transform duration-500" />
                                        </div>
                                    </div>

                                    {/* Publication Label - Vertical */}
                                    <div className="absolute bottom-12 left-8 z-20 origin-bottom-left rotate-[-90deg] translate-y-full pb-2">
                                        <span className="text-white text-[9px] uppercase tracking-[0.8em] font-bold opacity-40 group-hover:opacity-100 transition-opacity duration-700 whitespace-nowrap">
                                            {article.pub}
                                        </span>
                                    </div>

                                    <img 
                                        src={PLACEHOLDER_IMAGE} 
                                        className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-50 transition-all duration-1000 group-hover:scale-110"
                                        alt={article.title}
                                    />
                                    
                                    {/* "Read Article" Overlay Button */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 z-30">
                                        <div className="px-10 py-4 luxury-glass rounded-full border border-white/30 backdrop-blur-md translate-y-10 group-hover:translate-y-0 transition-transform duration-700">
                                            <span className="text-white uppercase tracking-[0.4em] text-[9px] font-bold">Read Full Article</span>
                                        </div>
                                    </div>

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
                                </div>
                                
                                <div className="flex-grow">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-8 h-[1px] bg-secondary" />
                                        <span className="text-secondary text-[10px] uppercase tracking-[0.4em] font-bold block">{article.pub}</span>
                                    </div>
                                    
                                    <h4 className="text-2xl lg:text-3xl text-primary font-serif mb-6 leading-[1.2] group-hover:text-secondary transition-colors duration-500">
                                        {article.title}
                                    </h4>
                                </div>
                                
                                <div className="w-12 h-[1px] bg-primary/20 group-hover:w-full group-hover:bg-secondary transition-all duration-1000" />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BrandStory;
