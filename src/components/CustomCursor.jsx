import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
    const [isHovering, setIsHovering] = useState(false);
    const cursorX = useSpring(0, { damping: 20, stiffness: 300 });
    const cursorY = useSpring(0, { damping: 20, stiffness: 300 });

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
        };

        const handleHover = (e) => {
            const isClickable = e.target.closest('a, button, .cursor-pointer');
            setIsHovering(!!isClickable);
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleHover);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleHover);
        };
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/30 pointer-events-none z-[9999] hidden lg:flex items-center justify-center mix-blend-difference"
            style={{
                x: cursorX,
                y: cursorY,
                scale: isHovering ? 2.5 : 1,
            }}
            transition={{ scale: { type: "spring", stiffness: 300, damping: 20 } }}
        >
            <div className={`w-1 h-1 rounded-full bg-secondary transition-opacity duration-300 ${isHovering ? 'opacity-0' : 'opacity-100'}`} />
            {isHovering && (
                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="text-[4px] uppercase font-bold tracking-widest text-secondary"
                >
                    View
                </motion.div>
            )}
        </motion.div>
    );
};

export default CustomCursor;
