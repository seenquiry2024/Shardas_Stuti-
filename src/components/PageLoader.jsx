import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_LOGO } from '../constants/images';

const PageLoader = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ 
                        opacity: 0,
                        transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
                    }}
                    className="fixed inset-0 z-[200] bg-ivory flex flex-col items-center justify-center grainy-overlay"
                >
                    <div className="relative flex flex-col items-center">
                        {/* Logo Container with Zoom */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ 
                                duration: 1.5, 
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            className="overflow-hidden flex items-center justify-center mb-12"
                            style={{ height: '80px', width: '240px' }}
                        >
                            <img 
                                src={BRAND_LOGO} 
                                alt="Shardas Stuti" 
                                className="w-full h-auto"
                                style={{ transform: 'scale(1.5)' }}
                            />
                        </motion.div>

                        {/* Loading Line */}
                        <div className="w-48 h-[1px] bg-primary/5 relative overflow-hidden">
                            <motion.div 
                                initial={{ x: "-100%" }}
                                animate={{ x: "100%" }}
                                transition={{ 
                                    repeat: Infinity, 
                                    duration: 2, 
                                    ease: "easeInOut" 
                                }}
                                className="absolute inset-0 bg-secondary"
                            />
                        </div>

                        {/* Subtext Reveal */}
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                            className="text-[12px] uppercase tracking-[0.6em] text-secondary mt-8 font-bold text-center px-4"
                        >
                            Every Woman’s Dream Woven to Perfection
                        </motion.span>
                    </div>

                    {/* Decorative Mandala */}
                    <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-[-10%] right-[-10%] w-[40%] aspect-square opacity-[0.03] pointer-events-none"
                    >
                        <svg viewBox="0 0 100 100" className="w-full h-full fill-primary">
                            <path d="M50 50 m-50 0 a 50 50 0 1 0 100 0 a 50 50 0 1 0 -100 0 M50 50 m-40 0 a 40 40 0 1 0 80 0 a 40 40 0 1 0 -80 0" />
                        </svg>
                    </motion.div>

                    {/* Cinematic background elements */}
                    <motion.div 
                        initial={{ scale: 1.1, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.03 }}
                        className="absolute inset-0 ethnic-pattern pointer-events-none"
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default PageLoader;
