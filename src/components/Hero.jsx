import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from './Magnetic';

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();
    
    // Smooth Parallax Transformations
    const imageY = useTransform(scrollY, [0, 1000], [0, 200]);
    const opacity = useTransform(scrollY, [0, 500], [1, 0]);

    return (
        <section ref={containerRef} className="relative min-screen lg:min-h-[110vh] flex items-center overflow-hidden bg-ivory pt-24 pb-12 lg:pt-32 lg:pb-20 ethnic-pattern">
            {/* Background Saree Texture - Ultra Subtle */}
            <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none scale-110">
                <img 
                    src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2000&auto=format&fit=crop" 
                    className="w-full h-full object-cover"
                    alt="Saree Texture Background"
                />
            </div>

            {/* Ethnic Decorative Motif - Subtle Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-[0.02] pointer-events-none select-none">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="currentColor" />
                </svg>
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] aspect-square border border-secondary/10 rounded-full" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[50%] aspect-square border border-secondary/10 rounded-full" />
            </div>

            <div className="max-width relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
                {/* Left Side: Editorial Copy */}
                <div className="flex-1 text-center lg:text-left px-4 md:px-0">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="mb-6 lg:mb-10 flex items-center justify-center lg:justify-start gap-4 lg:gap-6"
                    >
                        <span className="text-orange-accent uppercase tracking-[0.6em] text-[8px] lg:text-[10px] font-bold">Est. 1989</span>
                        <div className="w-8 lg:w-12 h-[1px] bg-primary/20" />
                        <span className="text-primary/40 uppercase tracking-[0.4em] text-[7px] lg:text-[9px] font-medium italic text-nowrap">Welcome to Shardas’ Stuti</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-[10rem] text-primary font-serif leading-[0.9] mb-8 lg:mb-14">
                        <span className="block overflow-hidden pb-2 lg:pb-4">
                            <motion.span 
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                className="block"
                            >
                                Tradition
                            </motion.span>
                        </span>
                        <span className="block overflow-hidden">
                            <motion.span 
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                                className="block font-display italic gold-gradient"
                            >
                                Meets Elegance
                            </motion.span>
                        </span>
                    </h1>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 2, delay: 0.8 }}
                        className="text-base lg:text-xl text-primary/50 font-light max-w-2xl leading-relaxed mb-10 lg:mb-16 mx-auto lg:mx-0 border-l-2 lg:border-l border-orange-accent/30 pl-6 lg:pl-10"
                    >
                        Step into a world woven with heritage, artistry, and timeless grace. We celebrate the soul of India through its most iconic attire—the saree. Our boutique is a sanctuary for connoisseurs of tradition.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-wrap justify-center lg:justify-start gap-10 items-center"
                    >
                        <Magnetic>
                            <button className="btn-premium group">
                                Explore Collection
                                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                            </button>
                        </Magnetic>
                    </motion.div>
                </div>

                {/* Right Side: Parallax Image Composition */}
                <div className="flex-1 relative w-full lg:w-auto">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10 w-[85%] mx-auto lg:ml-auto lg:mr-0"
                    >
                        <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-[0_50px_100px_-20px_rgba(74,4,4,0.15)] bg-white">
                            <motion.img 
                                style={{ y: imageY }}
                                src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1200&auto=format&fit=crop" 
                                alt="Heritage Silk Saree" 
                                className="w-full h-full object-cover scale-125"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
                className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
            >
                <span className="text-[7px] uppercase tracking-[0.8em] text-primary/30 font-bold rotate-90 mb-10">Scroll</span>
                <div className="w-[1px] h-24 bg-gradient-to-b from-primary/20 via-orange-accent to-transparent" />
            </motion.div>

            {/* Bottom Fade */}
            <motion.div 
                style={{ opacity }}
                className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-ivory via-ivory/50 to-transparent pointer-events-none" 
            />
        </section>
    );
};

export default Hero;
