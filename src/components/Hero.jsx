import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();
    
    const y1 = useTransform(scrollY, [0, 500], [0, 150]);
    const y2 = useTransform(scrollY, [0, 500], [0, -100]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    const titleWords = "Crafting Heritage, Wearing Art".split(" ");

    return (
        <section ref={containerRef} className="relative h-[110vh] flex items-center overflow-hidden bg-ivory">
            {/* Background Decorative Element */}
            <motion.div 
                style={{ y: y1 }}
                className="absolute top-20 right-[5%] w-[40%] aspect-[3/4] z-0 opacity-80"
            >
                <img 
                    src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1200&auto=format&fit=crop" 
                    alt="Heritage Saree" 
                    className="w-full h-full object-cover rounded-sm shadow-2xl"
                />
            </motion.div>

            <div className="max-width px-6 md:px-12 relative z-10">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-8"
                    >
                        <span className="text-secondary uppercase tracking-[0.5em] text-xs font-bold">The House of Sharada Stuti</span>
                    </motion.div>

                    <h1 className="text-7xl md:text-9xl text-primary font-serif leading-[0.9] mb-12 flex flex-wrap gap-x-6">
                        {titleWords.map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 100 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ 
                                    duration: 1, 
                                    delay: i * 0.1, 
                                    ease: [0.16, 1, 0.3, 1] 
                                }}
                                className="overflow-hidden inline-block py-2"
                            >
                                {word === "Art" ? <span className="italic font-display text-orange-accent">{word}</span> : word}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.p 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="text-lg md:text-xl text-primary/60 font-light max-w-xl leading-relaxed mb-12"
                    >
                        Step into a realm where every thread tells a thousand-year story. We curate the finest hand-woven masterpieces for the woman who carries tradition with grace.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.2 }}
                        className="flex items-center gap-10"
                    >
                        <button className="btn-primary group relative overflow-hidden">
                            <span className="relative z-10">Explore Collection</span>
                            <motion.div 
                                className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
                            />
                        </button>
                        
                        <motion.button 
                            whileHover={{ scale: 1.1 }}
                            className="text-primary/40 hover:text-primary transition-colors flex flex-col items-center gap-4"
                        >
                            <span className="uppercase tracking-[0.3em] text-[10px] font-bold">Discover</span>
                            <ArrowDown size={16} strokeWidth={1} className="animate-bounce" />
                        </motion.button>
                    </motion.div>
                </div>
            </div>

            {/* Floating Detail Image */}
            <motion.div 
                style={{ y: y2 }}
                className="absolute bottom-20 left-[10%] w-64 h-80 z-20 hidden lg:block"
            >
                <img 
                    src="https://images.unsplash.com/photo-1610030469617-3f96d036136a?q=80&w=800&auto=format&fit=crop" 
                    alt="Saree Detail" 
                    className="w-full h-full object-cover rounded-sm shadow-xl border-[12px] border-white"
                />
            </motion.div>

            {/* Bottom Gradient for Smooth Scroll Transition */}
            <motion.div 
                style={{ opacity }}
                className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-ivory to-transparent pointer-events-none"
            />
        </section>
    );
};

export default Hero;
