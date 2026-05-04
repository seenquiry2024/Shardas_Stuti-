import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Briefcase, Heart, Gift, ArrowRight } from 'lucide-react';
import { PLACEHOLDER_IMAGE, SWARNAM_IMAGE } from '../constants/images';

const offeringCategories = [
    {
        title: "Swarnam",
        tagline: "The Gold Standard",
        desc: "A masterpiece of heritage luxury, meticulously woven with real gold zari. Designed for the most regal occasions where only the zenith of elegance suffices.",
        image: SWARNAM_IMAGE,
        icon: Sparkles,
        price: "80k - 90k Above"
    },
    {
        title: "Silk Sarees",
        tagline: "Luxury in Every Thread",
        desc: "Rich textures and regal designs that turn every occasion into a celebration. Opulent Kanjeevarams and intricate Banarasis.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
        price: "Exquisite Silk"
    },
    {
        title: "Cotton Sarees",
        tagline: "Rooted in Comfort, Styled for Life",
        desc: "Pure, breathable elegance for those who cherish simplicity with soul. Perfect for everyday grace.",
        image: PLACEHOLDER_IMAGE,
        icon: Heart,
        price: "Pure Cotton"
    },
    {
        title: "Silk-Cotton Sarees",
        tagline: "Where Tradition Meets Ease",
        desc: "The perfect balance of sheen and softness—crafted for versatility and grace. A rhythmic blend of two worlds.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
        price: "Elegant Blend"
    },
    {
        title: "Kalamkari Sarees",
        tagline: "Stories Painted in Every Drape",
        desc: "Handcrafted with myth, art, and soul—where every motif speaks a tale of ancient heritage.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
        price: "Hand-Painted Art"
    }
];

const specializedTypes = [
    { name: "Ikat Sarees", tagline: "Woven in Precision, Dyed in Spirit", desc: "A rhythmic dance of threads and patterns—bold, timeless, and unmistakably you." },
    { name: "Maheshwari Sarees", tagline: "Grace in Geometry, Heritage in Weave", desc: "Light as air, regal in feel—where tradition meets understated elegance." },
    { name: "Semi Tussar Sarees", tagline: "Raw Elegance, Refined Charm", desc: "The rustic beauty of Tussar, softened for everyday sophistication." },
    { name: "Semi Linen Sarees", tagline: "Breezy Drapes with a Touch of Luxe", desc: "Cool, contemporary, and effortlessly graceful—linen reimagined." },
    { name: "Village Cotton Sarees", tagline: "Rooted in Earth, Woven with Heart", desc: "Simple, soulful, and full of character—sarees that feel like home." },
    { name: "Tribal Sarees", tagline: "Echoes of Ancestry, Threads of Identity", desc: "Bold motifs and earthy tones—crafted by communities, worn with pride." },
    { name: "Semi Banarasi Sarees", tagline: "Banaras, Lightly Whispered", desc: "The shimmer of tradition in a lighter weave—perfect for celebration." }
];

const occasionCategories = [
    {
        title: "Bridal Collection",
        tagline: "Woven for the Moment She Becomes a Queen",
        desc: "Celebrate your big day in grandeur with our luxurious silk sarees—think opulent Kanjeevarams and radiant Paithanis. Each piece is crafted to make you feel regal, cherished, and unforgettable.",
        icon: Sparkles,
        image: PLACEHOLDER_IMAGE
    },
    {
        title: "Lalitha",
        subtitle: "Kacche Saree",
        tagline: "Rooted in Earth, Woven with Heart",
        desc: "Pure, breathable elegance for those who cherish simplicity with soul. Hand-loomed with natural fibers and traditional techniques for a timeless, organic grace.",
        icon: Briefcase,
        image: PLACEHOLDER_IMAGE
    },
    {
        title: "Casual Wear",
        tagline: "Effortless Charm, Everyday Grace",
        desc: "Light, breathable, and full of personality—sarees that move with your rhythm. Lightweight cottons and soft silk-cottons offer effortless charm for relaxed days and spontaneous outings.",
        icon: Heart,
        image: PLACEHOLDER_IMAGE
    },
    {
        title: "Gifting",
        tagline: "Wrap Your Love in Tradition",
        desc: "Timeless gifts that speak from the heart and celebrate every bond. Share the joy of tradition with sarees that make memorable gifts for milestone celebrations or heartfelt gestures.",
        icon: Gift,
        image: PLACEHOLDER_IMAGE
    }
];

const Collections = () => {
    return (
        <section id="collections" className="py-24 lg:py-56 bg-white relative overflow-hidden ethnic-pattern">
            {/* Background Visuals */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-ivory/20 -z-10" />
            
            <div className="max-width px-6 md:px-0">
                {/* Section Header */}
                <div className="mb-20 lg:mb-40">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-4xl"
                    >
                        <span className="text-orange-accent uppercase tracking-[0.8em] text-[8px] lg:text-[10px] font-bold mb-6 lg:mb-10 block">
                            🎨 WHAT WE OFFER
                        </span>
                        <h2 className="text-5xl md:text-7xl lg:text-9xl text-primary font-serif leading-[0.9] mb-8 lg:mb-12">
                            <span className="block overflow-hidden pb-2 lg:pb-4">
                                <motion.span 
                                    initial={{ y: "100%" }}
                                    whileInView={{ y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="block"
                                >
                                    A Masterpiece
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden">
                                <motion.span 
                                    initial={{ y: "100%" }}
                                    whileInView={{ y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                                    className="gold-gradient font-display italic block"
                                >
                                                               </motion.span>
                            </span>
                        </h2>
                        <p className="text-primary/50 font-light text-lg lg:text-2xl leading-relaxed border-l-4 border-secondary pl-8 lg:pl-12 max-w-3xl">
                            Step into a world woven with heritage. At Shardas’ Stuti, we curate sarees that honour the rich tapestry of Indian culture—from regal silks to earthy cottons.
                        </p>
                    </motion.div>
                </div>

                {/* Primary Showcase - Large Cards */}
                <div className="space-y-40 lg:space-y-64 mb-64">
                    {offeringCategories.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-20 lg:gap-40`}
                        >
                            <div className="flex-1 w-full group cursor-pointer relative">
                                <div className="relative overflow-hidden rounded-sm shadow-2xl aspect-[4/3] lg:aspect-[16/10] bg-ivory-dark">
                                    <motion.div 
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 2, ease: "easeOut" }}
                                        className="w-full h-full"
                                    >
                                        <img 
                                            src={item.image} 
                                            alt={item.title} 
                                            className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                                        />
                                    </motion.div>
                                    
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                    
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700">
                                        <div className="px-14 py-6 luxury-glass rounded-full border border-white/30 backdrop-blur-md translate-y-10 group-hover:translate-y-0 transition-transform duration-700">
                                            <span className="text-white uppercase tracking-[0.5em] text-[10px] font-bold">Explore Masterpiece</span>
                                        </div>
                                    </div>

                                    <div className="absolute top-10 left-10 luxury-glass px-10 py-5 border border-white/10 backdrop-blur-md">
                                        <span className="text-primary text-[10px] uppercase tracking-[0.4em] font-bold">{item.price}</span>
                                    </div>
                                </div>
                                {/* Decorative Floating Element */}
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-secondary/10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-1000 rotate-12">
                                    <Sparkles size={40} className="text-secondary/20" />
                                </div>
                            </div>
                            
                            <div className="flex-1 text-center lg:text-left">
                                <motion.div 
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    className="inline-block p-8 bg-secondary/5 rounded-full mb-12 text-secondary border border-secondary/10 shadow-2xl"
                                >
                                    <item.icon size={40} strokeWidth={1} />
                                </motion.div>
                                
                                <div className="overflow-hidden mb-8">
                                    <motion.h3 
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                        className="text-7xl md:text-9xl text-primary font-serif leading-none tracking-tighter"
                                    >
                                        {item.title}
                                    </motion.h3>
                                </div>

                                <motion.p 
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 }}
                                    className="text-secondary text-[14px] uppercase tracking-[0.7em] font-bold mb-12 block"
                                >
                                    {item.tagline}
                                </motion.p>
                                
                                <motion.p 
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                    className="text-primary/60 font-light text-2xl lg:text-3xl leading-relaxed mb-16 max-w-xl mx-auto lg:mx-0"
                                >
                                    {item.desc}
                                </motion.p>

                                <motion.button 
                                    whileHover={{ x: 15 }}
                                    className="flex items-center gap-8 group/btn mx-auto lg:mx-0"
                                >
                                    <div className="w-20 h-[1px] bg-secondary group-hover/btn:w-32 transition-all duration-1000" />
                                    <span className="text-secondary text-[11px] uppercase tracking-[0.6em] font-bold">Catalogue Archive</span>
                                    <ArrowRight size={20} className="text-secondary group-hover/btn:translate-x-3 transition-transform duration-700" />
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Artisan Gallery - The Signature Edit */}
                <div className="mb-64 py-40 border-y border-secondary/10 relative overflow-hidden bg-ivory/30">
                    <div className="flex flex-col items-center text-center mb-40 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="w-24 h-24 bg-secondary/5 rounded-full flex items-center justify-center mb-12 border border-secondary/10 shadow-inner"
                        >
                            <Sparkles size={40} className="text-secondary" strokeWidth={1} />
                        </motion.div>
                        <h3 className="text-7xl md:text-9xl text-primary font-serif mb-10 tracking-tight">Artisan <span className="gold-gradient italic">Signature Edits</span></h3>
                        <p className="text-secondary uppercase tracking-[0.6em] text-[12px] font-bold max-w-3xl leading-relaxed">
                            A curated selection of our most precise weaves, where ancient spirit meets contemporary grace.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-12 relative z-10">
                        {specializedTypes.map((type, index) => (
                            <motion.div
                                key={type.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                                className="bg-white p-16 group relative transition-all duration-1000 hover:-translate-y-6 shadow-[0_40px_80px_-20px_rgba(74,4,4,0.05)] hover:shadow-[0_60px_120px_-30px_rgba(74,4,4,0.15)] overflow-hidden w-full md:w-[calc(50%-24px)] lg:w-[calc(33.333%-32px)] xl:w-[calc(25%-36px)] rounded-sm"
                            >
                                <div className="absolute inset-0 border border-secondary/0 group-hover:border-secondary/20 transition-all duration-1000 pointer-events-none" />
                                
                                <div className="absolute -top-12 -right-12 text-[18rem] font-serif text-primary/[0.02] group-hover:text-secondary/[0.05] transition-colors duration-1000 select-none pointer-events-none">
                                    {type.name.charAt(0)}
                                </div>

                                <div className="relative z-10 flex flex-col items-center">
                                    <div className="flex flex-col items-center gap-6 mb-12">
                                        <div className="w-12 h-[1px] bg-secondary/20 group-hover:w-20 group-hover:bg-secondary transition-all duration-1000" />
                                        <span className="text-secondary text-[10px] uppercase tracking-[0.6em] font-bold">Heritage Weave</span>
                                    </div>
                                    
                                    <h4 className="text-4xl md:text-5xl font-serif text-primary mb-8 leading-tight group-hover:text-secondary transition-colors duration-1000 text-center">
                                        {type.name}
                                    </h4>
                                    
                                    <p className="text-secondary/80 text-[11px] uppercase tracking-[0.3em] font-bold mb-10 italic leading-relaxed text-center">
                                        {type.tagline}
                                    </p>
                                    
                                    <p className="text-primary/40 text-lg font-light leading-relaxed mb-12 group-hover:text-primary transition-colors duration-1000 text-center">
                                        {type.desc}
                                    </p>

                                    <div className="pt-10 border-t border-primary/5 flex items-center justify-center gap-6 w-full">
                                        <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-primary/20 group-hover:text-secondary transition-colors">Vol. 2024</span>
                                        <div className="w-3 h-3 rounded-full bg-secondary scale-0 group-hover:scale-100 transition-transform duration-1000 shadow-[0_0_20px_rgba(184,134,11,0.6)]" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Occasion Chapters - Premium Editorial Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
                    {occasionCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.15 }}
                            className="relative group h-full"
                        >
                            <div className="relative h-full flex flex-col bg-gradient-to-br from-white/95 via-white/80 to-ivory/40 backdrop-blur-2xl p-16 lg:p-24 rounded-[3rem] border border-secondary/20 transition-all duration-1000 group-hover:translate-y-[-20px] group-hover:border-secondary/50 group-hover:shadow-[0_60px_120px_-30px_rgba(74,4,4,0.1)]">
                                <div className="absolute top-10 right-10 w-16 h-16 bg-white/50 rounded-full flex items-center justify-center text-secondary border border-secondary/10 shadow-2xl group-hover:scale-110 transition-transform duration-700">
                                    <category.icon size={24} strokeWidth={1} />
                                </div>

                                <div className="flex flex-col gap-12 relative z-10 flex-grow">
                                    <div className="flex items-center gap-10">
                                        <div className="w-1 h-16 bg-secondary shadow-[0_0_15px_rgba(184,134,11,0.5)]" />
                                        <span className="text-secondary uppercase tracking-[0.8em] text-[11px] font-bold block opacity-90">
                                            {category.tagline}
                                        </span>
                                    </div>
                                    
                                    <h3 className="text-6xl lg:text-8xl xl:text-9xl text-primary font-serif leading-[0.8] tracking-tighter">
                                        {category.title}
                                    </h3>

                                    {category.subtitle && (
                                        <span className="text-secondary text-[14px] uppercase tracking-[0.6em] font-bold -mt-6 lg:-mt-10 block opacity-60">
                                            {category.subtitle}
                                        </span>
                                    )}
                                    
                                    <p className="text-primary/50 font-light text-2xl lg:text-3xl leading-relaxed max-w-2xl group-hover:text-primary transition-colors duration-700">
                                        {category.desc}
                                    </p>
                                </div>
                                
                                <div className="mt-20 pt-12 border-t border-secondary/10 flex items-center justify-between">
                                    <span className="text-[12px] uppercase tracking-[0.6em] text-secondary font-bold italic">The Signature Drape</span>
                                    <motion.div 
                                        whileHover={{ x: 10 }}
                                        className="flex items-center gap-4 text-secondary cursor-pointer"
                                    >
                                        <span className="text-[10px] uppercase tracking-widest font-bold">Discover</span>
                                        <ArrowRight size={16} />
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collections;
