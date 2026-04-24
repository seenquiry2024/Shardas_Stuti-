import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';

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
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop" 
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
                                src="https://images.unsplash.com/photo-1610030469617-3f96d036136a?q=80&w=800&auto=format&fit=crop" 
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
                            
                            <h2 className="text-5xl md:text-7xl lg:text-8xl text-primary font-serif mb-10 lg:mb-14 leading-[0.9] lg:leading-[0.85] tracking-tight">
                                Woven with <br />
                                <span className="font-display italic gold-gradient">Tradition & Passion</span>
                            </h2>
                            
                            <div className="space-y-12 text-primary/60 font-light leading-[1.9] text-xl font-sans mb-20">
                                <p>
                                    At Shardas’ Stuti, sarees aren’t just garments—they’re memories, milestones, and masterpieces. For <span className="text-primary font-medium">35 years</span>, we’ve been on a journey that began with a single thread of passion and grew into a tapestry of tradition, craftsmanship, and community.
                                </p>
                                <p>
                                    It all started in a small corner of Bangalore, where our mother, <span className="text-primary font-medium italic">Ranjini Venkataraman</span>, a saree enthusiast with an eye for detail and a heart full of heritage—opened the doors to a boutique that would become a haven for lovers of Indian textiles. What began as a modest collection of handpicked sarees soon evolved into a lifelong pursuit of understanding the soul of the saree.
                                </p>
                                <p>
                                    From early morning visits to weaving clusters, to long conversations with artisans in Tamil Nadu, every saree in our boutique has been chosen with care, respect, and a deep appreciation for the hands that made it.
                                </p>
                                
                                <div className="luxury-glass p-14 relative overflow-hidden group rounded-sm mt-16 border-l-4 border-orange-accent">
                                    <Quote className="absolute top-8 right-8 text-orange-accent/5 group-hover:text-orange-accent/10 transition-colors" size={64} strokeWidth={1} />
                                    <p className="font-serif italic text-2xl md:text-3xl text-primary mb-10 relative z-10 leading-relaxed pr-10">
                                        “I still remember the first saree I sold—a rich maroon silk with a gold border. The customer wore it to her daughter’s wedding, and came back years later to tell me how many compliments she received. That moment stayed with me. It reminded me that sarees aren’t just fabric—they’re part of someone’s story."
                                    </p>
                                    <div className="flex flex-col relative z-10">
                                        <span className="text-xs uppercase tracking-widest font-bold text-secondary">Ranjini Venkataraman</span>
                                        <span className="text-[9px] uppercase tracking-[0.4em] text-primary/40 mt-2">Founder & Curator</span>
                                        
                                        {/* Signature Simulation */}
                                        <div className="mt-10 text-4xl font-display italic text-primary/30 select-none opacity-60">
                                            Ranjini V.
                                        </div>
                                    </div>
                                </div>

                                <p className="text-primary/70 italic text-lg border-t border-primary/5 pt-12">
                                    "Over the years, I’ve met brides, mothers, daughters, and grandmothers who’ve shared their lives with us through the sarees they chose. That’s what keeps us going—the joy of being part of something meaningful, something timeless.”
                                </p>
                            </div>

                            <motion.button 
                                whileHover={{ gap: "32px" }}
                                className="flex items-center gap-6 text-primary uppercase tracking-[0.5em] text-[10px] font-bold border-b border-orange-accent/30 pb-6 transition-all duration-700 hover:border-orange-accent"
                            >
                                Explore Our Legacy
                                <ArrowRight size={18} strokeWidth={1} />
                            </motion.button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandStory;
