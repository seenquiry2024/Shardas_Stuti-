import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HERO_IMAGE_1, HERO_IMAGE_2, HERO_IMAGE_3, HERO_IMAGE_4, HERO_IMAGE_5, COL_BLACK_PINK, HERO_ORANGE_PINK } from '../constants/images';

const slides = [
    { 
        id: 1, 
        image: HERO_IMAGE_1,
        title: "The Timeless Archive",
        subtitle: "Every Woman’s Dream Woven to Perfection",
        description: "Step into a world woven with tradition, artistry, and timeless grace. We celebrate the soul of India through its most iconic attire."
    },
    { 
        id: 2, 
        image: HERO_ORANGE_PINK,
        title: "The Poetry of the Loom",
        subtitle: "Bridal Masterpieces",
        description: "From festive celebrations to everyday elegance, our sarees are curated to make you feel radiant and empowered."
    },
    { 
        id: 3, 
        image: HERO_IMAGE_3,
        title: "A Living Inheritance",
        subtitle: "The Swarnam Collection",
        description: "Each piece tells a story of skilled artisans, ancient techniques, and generations of living legacy."
    },
    { 
        id: 4, 
        image: HERO_IMAGE_4,
        title: "Intentional Restraint",
        subtitle: "Our Story",
        description: "A thoughtful celebration of India's handloom artistry, reinterpreted for the contemporary woman."
    },
    { 
        id: 5, 
        image: HERO_IMAGE_5,
        title: "Timeless Tradition",
        subtitle: "Honouring the Craft",
        description: "Welcome to Shardas Stuti - where every drape is a tribute to tradition, and every woman is a muse."
    },
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const timerRef = useRef(null);

    // Optimized Preloading: Load first image urgently, then others lazily
    useEffect(() => {
        const preloadFirstImage = () => {
            const img = new Image();
            img.src = slides[0].image;
            img.onload = () => {
                setIsLoaded(true);
                // After first image, preload the rest in background
                slides.slice(1).forEach(slide => {
                    const nextImg = new Image();
                    nextImg.src = slide.image;
                });
            };
            img.onerror = () => setIsLoaded(true); // Fail gracefully
        };
        preloadFirstImage();
    }, []);

    const startTimer = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            goNext();
        }, 6000);
    };

    useEffect(() => {
        startTimer();
        return () => clearInterval(timerRef.current);
    }, []);

    const goTo = (index) => {
        if (index === currentSlide || isTransitioning) return;
        setIsTransitioning(true);
        setDirection(index > currentSlide ? 1 : -1);
        setCurrentSlide(index);
        startTimer();
        setTimeout(() => setIsTransitioning(false), 1200);
    };

    const goPrev = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        const index = (currentSlide - 1 + slides.length) % slides.length;
        setDirection(-1);
        setCurrentSlide(index);
        startTimer();
        setTimeout(() => setIsTransitioning(false), 1200);
    };

    const goNext = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        const index = (currentSlide + 1) % slides.length;
        setDirection(1);
        setCurrentSlide(index);
        startTimer();
        setTimeout(() => setIsTransitioning(false), 1200);
    };

    const variants = {
        enter: (dir) => ({
            x: dir > 0 ? '100%' : '-100%',
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (dir) => ({
            zIndex: 0,
            x: dir < 0 ? '100%' : '-100%',
            opacity: 0,
        }),
    };

    const textVariants = {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 }
    };

    return (
        <section className="relative h-screen w-full flex items-center overflow-hidden bg-primary">
            {/* Main Immersive Container */}
            <div className="relative w-full h-full overflow-hidden">
                               {/* Cinematic Overlays */}
                <div className="absolute inset-0 z-10 pointer-events-none">
                    {/* Sophisticated Editorial Vignette */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.15)_60%,rgba(0,0,0,0.4)_100%)]" />
                    <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="absolute inset-0 opacity-[0.01] pointer-events-none ethnic-pattern" />
                </div>

                {/* Carousel Body */}
                <div className="absolute inset-0 z-0">
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={currentSlide}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                                opacity: { duration: 0.5 }
                            }}
                            className="absolute inset-0 w-full h-full transform-gpu overflow-hidden"
                        >
                            {/* Product Image with Subtle Zoom */}
                            <motion.div 
                                initial={{ scale: 1.1 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 6, ease: "linear" }}
                                className="w-full h-full relative"
                            >
                                <img
                                    src={slides[currentSlide].image}
                                    className="w-full h-full object-cover transform-gpu image-rendering-crisp premium-image-gloss"
                                    alt={slides[currentSlide].title}
                                    draggable="false"
                                    loading="eager"
                                />
                                <div className="absolute inset-0 bg-black/25" />
                            </motion.div>

                            {/* Text Content Overlay - Editorial Layout */}
                            <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none px-6">
                                <div className="max-width text-center relative">
                                    <motion.div
                                        key={`text-${currentSlide}`}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                                        className="relative py-8 md:py-12 px-6 md:px-16 rounded-[2rem] overflow-hidden"
                                    >
                                        {/* Luxury Glass Backing */}
                                        <div className="absolute inset-0 bg-black/40 backdrop-blur-md border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.3)] -z-10" />
                                        
                                        {/* Decorative Corner Accents */}
                                        <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-secondary/30 rounded-tl-3xl -z-10" />
                                        <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-secondary/30 rounded-br-3xl -z-10" />
                                        {/* Minimalist Header Line */}
                                        <div className="flex items-center justify-center gap-4 mb-6 md:mb-10">
                                            <div className="w-6 md:w-8 h-[0.5px] bg-secondary/40" />
                                            <span className="text-secondary text-[10px] md:text-[14px] uppercase tracking-[0.4em] md:tracking-[0.8em] font-modern font-bold drop-shadow-sm whitespace-nowrap">
                                                {slides[currentSlide].subtitle}
                                            </span>
                                            <div className="w-6 md:w-8 h-[0.5px] bg-secondary/40" />
                                        </div>

                                        <h1 className="text-2xl md:text-5xl lg:text-6xl font-hero leading-[1.2] md:leading-[1.1] tracking-wide mb-6 md:mb-8 text-white drop-shadow-2xl">
                                            {slides[currentSlide].title.split(' ').map((word, i) => (
                                                <React.Fragment key={i}>
                                                    {i === 1 ? (
                                                        <span className="font-accent italic gold-gradient brightness-110 px-1 md:px-2 text-3xl md:text-5xl lg:text-7xl">{word}</span>
                                                    ) : (
                                                        <span className="font-light">{word}</span>
                                                    )}
                                                    {' '}
                                                </React.Fragment>
                                            ))}
                                        </h1>

                                        <p className="font-body text-white text-[12px] md:text-base lg:text-lg leading-relaxed max-w-xl mx-auto font-light drop-shadow-md px-4 tracking-wide">
                                            {slides[currentSlide].description}
                                        </p>
                                        
                                        {/* Decorative Element */}
                                        <motion.div 
                                            initial={{ scaleX: 0 }}
                                            animate={{ scaleX: 1 }}
                                            transition={{ delay: 1, duration: 1.5 }}
                                            className="w-24 h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent mx-auto mt-12"
                                        />
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Premium Navigation Overlays */}
                <div className="absolute inset-0 z-40 pointer-events-none p-8 md:p-12 lg:p-20 flex flex-col justify-between">
                    {/* Top Row */}
                    <div className="flex justify-between items-start mt-12 md:mt-20">
                        <motion.div
                            key={`counter-${currentSlide}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="luxury-glass px-6 md:px-10 py-3 md:py-5 flex items-center gap-6"
                        >
                            <span className="text-secondary text-sm md:text-lg font-serif italic">0{currentSlide + 1}</span>
                            <div className="w-12 md:w-20 h-[1px] bg-secondary/40" />
                            <span className="text-white/40 text-[14px] md:text-[14px] uppercase tracking-widest font-bold">0{slides.length}</span>
                        </motion.div>

                        <div className="hidden md:flex flex-col items-end gap-3">
                            <div className="w-12 h-[1.5px] bg-secondary shadow-[0_0_10px_rgba(184,134,11,0.5)]" />
                        </div>
                    </div>

                    {/* Bottom: Navigation Controls */}
                    <div className="flex justify-center md:justify-between items-center mb-4 md:mb-0">
                        <div className="hidden md:flex gap-4 pointer-events-auto">
                            <button
                                onClick={goPrev}
                                className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:text-secondary hover:border-secondary transition-all duration-500 luxury-glass"
                            >
                                ‹
                            </button>
                            <button
                                onClick={goNext}
                                className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:text-secondary hover:border-secondary transition-all duration-500 luxury-glass"
                            >
                                ›
                            </button>
                        </div>

                        {/* Interactive Dots */}
                        <div className="flex gap-4 md:gap-6 pointer-events-auto">
                            {slides.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => goTo(i)}
                                    className="group relative flex items-center justify-center p-3"
                                >
                                    <motion.div
                                        initial={false}
                                        animate={{
                                            scale: i === currentSlide ? 1.8 : 1,
                                            backgroundColor: i === currentSlide ? "rgba(212, 175, 55, 1)" : "rgba(255, 255, 255, 0.2)"
                                        }}
                                        className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full transition-all duration-500"
                                    />
                                    {i === currentSlide && (
                                        <motion.div
                                            layoutId="active-dot"
                                            className="absolute inset-0 border-[1.5px] border-secondary/50 rounded-full"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="hidden md:block w-32 h-[1px] bg-white/10" />
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-white/5 z-50">
                    <motion.div
                        key={currentSlide}
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 6, ease: "linear" }}
                        className="h-full bg-secondary shadow-[0_0_10px_rgba(184,134,11,0.5)]"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;

