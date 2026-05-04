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
                    exit={{ y: "-100%", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } }}
                    className="fixed inset-0 z-[1000] bg-ivory flex flex-col items-center justify-center overflow-hidden"
                >
                    {/* Background Texture */}
                    <div className="absolute inset-0 opacity-[0.03] grainy-overlay pointer-events-none" />
                    
                    {/* Logo - cropped to show only the orange banner */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden flex items-center justify-center mb-10"
                        style={{ height: '110px', width: '250px' }}
                    >
                        <img 
                            src={BRAND_LOGO}
                            alt="Shardas Stuti"
                            className="w-full h-auto"
                            style={{ transform: 'scale(1.5)', marginTop: '0px' }}
                        />
                    </motion.div>

                    <div className="w-48 h-[1px] bg-primary/10 relative overflow-hidden">
                        <motion.div 
                            initial={{ x: "-100%" }}
                            animate={{ x: "100%" }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 bg-secondary"
                        />
                    </div>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-8 text-[10px] uppercase tracking-[0.5em] text-primary/40 font-bold"
                    >
                        Heritage Since 1989
                    </motion.p>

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
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default PageLoader;
