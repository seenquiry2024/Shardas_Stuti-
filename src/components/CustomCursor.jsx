import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const mouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            const target = e.target;
            if (
                target.tagName === 'BUTTON' || 
                target.tagName === 'A' || 
                target.closest('button') || 
                target.closest('a') ||
                target.closest('.cursor-pointer')
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', mouseMove);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', mouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    const variants = {
        default: {
            x: mousePosition.x - 8,
            y: mousePosition.y - 8,
            transition: { type: 'spring', damping: 30, stiffness: 400, mass: 0.5 }
        },
        hover: {
            x: mousePosition.x - 32,
            y: mousePosition.y - 32,
            scale: 4,
            backgroundColor: 'transparent',
            border: '1px solid rgba(230, 126, 34, 0.4)',
            mixBlendMode: 'difference',
            transition: { type: 'spring', damping: 20, stiffness: 200 }
        }
    };

    const trailVariants = {
        default: {
            x: mousePosition.x - 24,
            y: mousePosition.y - 24,
            transition: { type: 'spring', damping: 40, stiffness: 200, mass: 1 }
        },
        hover: {
            x: mousePosition.x - 24,
            y: mousePosition.y - 24,
            scale: 0.5,
            opacity: 0,
            transition: { duration: 0.3 }
        }
    };

    return (
        <div className="hidden md:block">
            {/* Primary Dot */}
            <motion.div
                className="fixed top-0 left-0 w-4 h-4 bg-orange-accent rounded-full pointer-events-none z-[10000] mix-blend-difference"
                variants={variants}
                animate={isHovering ? 'hover' : 'default'}
            />
            
            {/* Secondary Trail */}
            <motion.div
                className="fixed top-0 left-0 w-12 h-12 border border-primary/20 rounded-full pointer-events-none z-[9999]"
                variants={trailVariants}
                animate={isHovering ? 'hover' : 'default'}
            />

            {/* Subtle Aura Glow */}
            <motion.div
                className="fixed top-0 left-0 w-64 h-64 bg-orange-accent/5 blur-[120px] rounded-full pointer-events-none z-[9998]"
                animate={{
                    x: mousePosition.x - 128,
                    y: mousePosition.y - 128,
                }}
                transition={{ type: 'spring', damping: 60, stiffness: 100 }}
            />
        </div>
    );
};

export default CustomCursor;
