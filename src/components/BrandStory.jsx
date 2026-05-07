import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';
import { PLACEHOLDER_IMAGE, FOUNDER_IMAGE, BRAND_LOGO } from '../constants/images';

const BrandStory = () => {
    return (
        <section id="story" className="py-24 bg-ivory overflow-hidden relative ethnic-pattern">
            {/* Background Pattern Layer */}
            <div className="absolute inset-0 bg-pattern-dots pointer-events-none" />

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

            <div className="max-width relative z-10 px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-10 items-center">
                    
                    {/* Left: Multilayered Image Composition */}
                    <div className="lg:w-[40%] relative w-full px-4 lg:px-0 flex lg:justify-end mb-12 lg:mb-0">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                            className="relative z-10 aspect-[4/5] md:aspect-[2/3] max-w-[320px] mx-auto lg:mx-0 rounded-sm overflow-hidden shadow-[0_30px_60px_-10px_rgba(74,4,4,0.1)] bg-white p-3 md:p-4"
                        >
                            <img 
                                src={FOUNDER_IMAGE} 
                                alt="Founder Ranjini Venkataraman" 
                                className="w-full h-full object-cover object-top transition-all duration-[2s]"
                            />
                        </motion.div>
                    </div>

                    {/* Right: Narrative & Manifesto */}
                    <div className="lg:w-[65%] px-4 lg:px-0">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-10 h-[1px] bg-orange-accent" />
                                <span className="text-orange-accent uppercase tracking-[0.5em] text-[12px] font-bold">
                                    Our Story
                                </span>
                            </div>
                            
                            <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary font-serif mb-8 lg:mb-10 leading-[1] tracking-tight">
                                <span className="block overflow-hidden pb-1 lg:pb-2">
                                    <motion.span 
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                        className="block"
                                    >
                                        Trusted by Generations.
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
                                        Woven with Integrity
                                    </motion.span>
                                </span>
                            </h2>
                            
                            <div className="space-y-8 text-primary/80 font-light leading-[1.8] text-base font-sans mb-12">
                                <p className="text-xl text-primary font-serif italic mb-6">The Poetry of the Loom</p>
                                <p>
                                    At Shardas Stuti, sarees are not just garments - they are memories, milestones, and masterpieces. For over <span className="text-primary font-medium">35 years</span>, our journey has been woven from a single thread of passion into a rich tapestry of tradition, craftsmanship, and community.
                                </p>
                                <p className="text-lg text-primary font-serif mt-10 mb-4">How It Began</p>
                                <p>
                                    It all started in a quiet corner of Bangalore, where our mother and founder, <span className="text-primary font-medium italic">Ranjini Venkataraman</span> - a woman with an eye for detail and a heart full of tradition - opened the doors to what would become a haven for lovers of Indian textiles. What began as a modest collection of handpicked sarees soon grew into a lifelong pursuit of understanding the soul of the saree.
                                </p>
                                
                                <div className="p-10 border-l-4 border-orange-accent bg-primary/[0.02] mt-12 mb-12 relative group">
                                    <Quote className="absolute top-6 right-6 text-orange-accent/5 group-hover:text-orange-accent/10 transition-colors" size={48} strokeWidth={1} />
                                    <p className="text-xl font-serif italic text-primary leading-relaxed relative z-10">
                                        "A Mother's instinct. Two Daughters' ambition. One unstoppable brand."
                                    </p>
                                </div>
                                <div className="pt-10 border-t border-primary/5 flex flex-col sm:flex-row items-center gap-10">
                                    <div className="flex flex-col">
                                        <p className="text-secondary uppercase tracking-[0.4em] text-[10px] font-bold mb-4">Official Signature</p>
                                        <div className="overflow-hidden" style={{ height: '50px', width: '200px' }}>
                                            <img 
                                                src={BRAND_LOGO} 
                                                alt="Shardas Stuti Logo" 
                                                className="w-full h-auto"
                                                style={{ transform: 'scale(1.2)', transformOrigin: 'left center' }}
                                            />
                                        </div>
                                    </div>
                                    <div className="hidden sm:block w-[1px] h-12 bg-primary/10" />
                                    <p className="text-primary/40 font-serif italic text-sm">
                                        Generations of grace, <br />
                                        woven for you.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>


            </div>
        </section>
    );
};

export default BrandStory;
