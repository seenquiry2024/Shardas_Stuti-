import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HERO_IMAGE_1, HERO_IMAGE_2, HERO_IMAGE_3, HERO_IMAGE_4, HERO_IMAGE_5 } from '../constants/images';

const slides = [
    { 
        id: 1, 
        image: HERO_IMAGE_1,
        title: "Timeless Tradition",
        subtitle: "The Art of Heritage Silk",
        description: "Handcrafted with precision, our heritage collection brings centuries of weaving excellence to life."
    },
    { 
        id: 2, 
        image: HERO_IMAGE_2,
        title: "Ethereal Elegance",
        subtitle: "Bridal Masterpieces",
        description: "Intricate zari work and pure gold threads woven into stories of grace and celebration."
    },
    { 
        id: 3, 
        image: HERO_IMAGE_3,
        title: "Royal Drape",
        subtitle: "The Swarnam Series",
        description: "Exquisite patterns inspired by royal archives, curated for the modern connoisseur of luxury."
    },
    { 
        id: 4, 
        image: HERO_IMAGE_4,
        title: "Artisanal Soul",
        subtitle: "Weaves of the Heart",
        description: "Every thread tells a story of the artisan's dedication to preserving our cultural legacy."
    },
    { 
        id: 5, 
        image: HERO_IMAGE_5,
        title: "Grandeur Redefined",
        subtitle: "Celestial Collections",
        description: "Experience the magic of traditional craftsmanship meets contemporary sophistication."
    },
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const timerRef = useRef(null);

    // Preload ALL images immediately
    useEffect(() => {
        const preloadImages = async () => {
            const promises = slides.map((slide) => {
                return new Promise((resolve) => {
                    const img = new Image();
                    img.src = slide.image;
                    img.onload = resolve;
                    img.onerror = resolve; // Continue even on error
                });
            });
            await Promise.all(promises);
            setIsLoaded(true);
        };
        preloadImages();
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
                <div className="absolute inset-0 z-20 pointer-events-none">
                    <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    {/* Pattern with lower opacity and no blend mode for performance */}
                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none ethnic-pattern" />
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
                                x: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                                opacity: { duration: 0.3 }
                            }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.05}
                            onDragEnd={(_e, { offset, velocity }) => {
                                if (offset.x < -100 || velocity.x < -500) goNext();
                                else if (offset.x > 100 || velocity.x > 500) goPrev();
                            }}
                            className="absolute inset-0 w-full h-full will-change-[transform,opacity] cursor-grab active:cursor-grabbing transform-gpu overflow-hidden"
                        >
                            {/* Static image container for maximum performance with large files */}
                            <div className="w-full h-full transform-gpu overflow-hidden">
                                <img
                                    src={slides[currentSlide].image}
                                    className="w-full h-full object-cover transform-gpu"
                                    alt={slides[currentSlide].title}
                                    loading="eager"
                                    decoding="async"
                                    draggable="false"
                                />
                            </div>

                            {/* Text Content Overlay */}
                            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-6 mt-10">
                                <motion.span
                                    key={`subtitle-${currentSlide}`}
                                    variants={textVariants}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    transition={{ duration: 0.4 }}
                                    className="text-secondary text-xs md:text-sm uppercase tracking-[0.4em] font-bold mb-4 drop-shadow-lg"
                                >
                                    {slides[currentSlide].subtitle}
                                </motion.span>
                                
                                <motion.h1
                                    key={`title-${currentSlide}`}
                                    variants={textVariants}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    transition={{ duration: 0.4 }}
                                    className="text-white font-serif text-5xl md:text-7xl lg:text-9xl mb-6 tracking-tight leading-tight"
                                >
                                    {slides[currentSlide].title}
                                </motion.h1>
                                
                                <motion.p
                                    key={`desc-${currentSlide}`}
                                    variants={textVariants}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    transition={{ duration: 0.4 }}
                                    className="text-white/70 max-w-2xl text-sm md:text-lg font-light leading-relaxed px-4 mb-10 italic"
                                >
                                    {slides[currentSlide].description}
                                </motion.p>

                                <motion.div
                                    key={`cta-${currentSlide}`}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.7 }}
                                >
                                    <button className="group relative px-10 py-4 overflow-hidden rounded-full luxury-glass pointer-events-auto">
                                        <div className="absolute inset-0 bg-secondary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                        <span className="relative text-white uppercase tracking-widest text-xs font-bold">Explore Heritage</span>
                                    </button>
                                </motion.div>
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
                            <span className="text-white/40 text-[9px] md:text-[12px] uppercase tracking-widest font-bold">0{slides.length}</span>
                        </motion.div>

                        <div className="hidden md:flex flex-col items-end gap-3">
                            <span className="text-secondary uppercase tracking-[0.8em] text-[10px] font-bold">Shardas' Stuti</span>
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

