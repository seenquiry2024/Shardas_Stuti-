import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GlobalBackground = () => {
    const { scrollYProgress } = useScroll();
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Architectural Base Layers */}
            <div className="absolute inset-0 bg-architectural-grid opacity-[0.015]" />
            <div className="absolute inset-0 bg-pattern-dots opacity-[0.02]" />

            {/* Parallax Floating Text */}
            <motion.div 
                style={{ y: y1 }}
                className="absolute top-[20%] -left-20 text-[25vw] font-serif text-primary/[0.01] select-none whitespace-nowrap rotate-90 origin-left"
            >
                HERITAGE
            </motion.div>

            <motion.div 
                style={{ y: y2 }}
                className="absolute bottom-[20%] -right-20 text-[25vw] font-serif text-primary/[0.01] select-none whitespace-nowrap -rotate-90 origin-right"
            >
                TRADITION
            </motion.div>

            {/* Floating Motifs - Lotus SVG */}
            <div className="absolute top-[15%] right-[10%] animate-float-slow opacity-[0.03]">
                <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 20C50 20 40 40 20 45C40 50 50 70 50 70C50 70 60 50 80 45C60 40 50 20 50 20Z" fill="var(--secondary)" />
                </svg>
            </div>

            <div className="absolute bottom-[15%] left-[10%] animate-float-slower opacity-[0.03]">
                <svg width="180" height="180" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 10C50 10 30 40 10 50C30 60 50 90 50 90C50 90 70 60 90 50C70 40 50 10 50 10Z" fill="var(--secondary)" />
                </svg>
            </div>

            {/* Subtle Gradient Pockets */}
            <div className="absolute top-[40%] left-[30%] w-[600px] h-[600px] bg-secondary/[0.03] rounded-full blur-[150px]" />
            <div className="absolute bottom-[40%] right-[30%] w-[800px] h-[800px] bg-secondary/[0.02] rounded-full blur-[200px]" />

            {/* Side Scroll Indicator Line */}
            <div className="absolute left-12 top-0 h-full w-[1px] bg-primary/[0.03] hidden lg:block">
                <motion.div 
                    style={{ scaleY: scrollYProgress }}
                    className="w-full h-full bg-secondary/20 origin-top"
                />
            </div>
            <div className="absolute right-12 top-0 h-full w-[1px] bg-primary/[0.03] hidden lg:block" />
        </div>
    );
};

export default GlobalBackground;
