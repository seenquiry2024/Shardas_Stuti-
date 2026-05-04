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
                                    for Every Chapter
                                </motion.span>
                            </span>
                        </h2>
                        <p className="text-primary/50 font-light text-lg lg:text-2xl leading-relaxed border-l-4 border-orange-accent pl-8 lg:pl-12 max-w-3xl">
                            Step into a world woven with heritage. At Shardas’ Stuti, we curate sarees that honour the rich tapestry of Indian culture—from regal silks to earthy cottons.
                        </p>
                    </motion.div>
                </div>

                {/* Primary Showcase - Large Cards */}
                <div className="space-y-40 mb-56">
                    {offeringCategories.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-20 lg:gap-32`}
                        >
                            <div className="flex-1 w-full">
                                <div className="relative group overflow-hidden rounded-sm shadow-2xl aspect-[4/3] lg:aspect-[16/10]">
                                    <img 
                                        src={item.image} 
                                        alt={item.title} 
                                        className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-all duration-700" />
                                    {/* Floating Label */}
                                    <div className="absolute top-10 left-10 luxury-glass px-8 py-4">
                                        <span className="text-primary text-[10px] uppercase tracking-widest font-bold">{item.price}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 text-center lg:text-left">
                                <div className="inline-block p-4 bg-orange-accent/5 rounded-full mb-8 text-orange-accent">
                                    <item.icon size={32} strokeWidth={1} />
                                </div>
                                <motion.h3 
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="text-5xl md:text-7xl text-primary font-serif mb-6"
                                >
                                    {item.title}
                                </motion.h3>
                                <motion.p 
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="text-secondary text-[11px] uppercase tracking-[0.5em] font-bold mb-8 block"
                                >
                                    {item.tagline}
                                </motion.p>
                                <motion.p 
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="text-primary/60 font-light text-xl leading-relaxed mb-12 max-w-xl mx-auto lg:mx-0"
                                >
                                    {item.desc}
                                </motion.p>

                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Artisan Gallery - The Signature Edit */}
                <div className="mb-56 py-40 border-y border-orange-accent/10 relative overflow-hidden">
                    <div className="flex flex-col items-center text-center mb-32 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="w-20 h-20 bg-orange-accent/5 rounded-full flex items-center justify-center mb-10 border border-orange-accent/10"
                        >
                            <Sparkles size={32} className="text-orange-accent" strokeWidth={1} />
                        </motion.div>
                        <h3 className="text-6xl md:text-8xl text-primary font-serif mb-8 tracking-tight">Artisan <span className="gold-gradient italic">Signature Edits</span></h3>
                        <p className="text-primary/40 uppercase tracking-[0.5em] text-[10px] font-bold max-w-2xl">
                            A curated selection of our most precise weaves, where ancient spirit meets contemporary grace.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-10 relative z-10">
                        {specializedTypes.map((type, index) => (
                            <motion.div
                                key={type.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                className="bg-white p-14 group relative transition-all duration-1000 hover:-translate-y-4 shadow-[0_30px_60px_-15px_rgba(74,4,4,0.05)] hover:shadow-[0_50px_100px_-20px_rgba(74,4,4,0.1)] overflow-hidden w-full md:w-[calc(50%-20px)] lg:w-[calc(33.333%-27px)] xl:w-[calc(25%-30px)]"
                            >
                                {/* Gold Border Reveal */}
                                <div className="absolute inset-0 border border-orange-accent/0 group-hover:border-orange-accent/30 transition-all duration-1000 pointer-events-none" />
                                
                                {/* Monogram Watermark */}
                                <div className="absolute -top-10 -right-10 text-[15rem] font-serif text-primary/[0.02] group-hover:text-orange-accent/[0.04] transition-colors duration-1000 select-none pointer-events-none">
                                    {type.name.charAt(0)}
                                </div>

                                <div className="relative z-10 text-center flex flex-col items-center">
                                    <div className="flex flex-col items-center gap-4 mb-10">
                                        <div className="w-10 h-[1px] bg-orange-accent/20 group-hover:w-16 group-hover:bg-orange-accent transition-all duration-700" />
                                        <span className="text-secondary text-[9px] uppercase tracking-[0.5em] font-bold">Heritage Weave</span>
                                    </div>
                                    
                                    <h4 className="text-3xl md:text-4xl font-serif text-primary mb-6 leading-tight group-hover:text-orange-accent transition-colors duration-700">
                                        {type.name}
                                    </h4>
                                    
                                    <p className="text-orange-accent text-[10px] uppercase tracking-widest font-bold mb-8 italic leading-relaxed opacity-80">
                                        {type.tagline}
                                    </p>
                                    
                                    <p className="text-primary/50 text-base font-light leading-relaxed mb-10 group-hover:text-primary transition-colors duration-700">
                                        {type.desc}
                                    </p>

                                    {/* Hover Action */}
                                    <div className="pt-8 border-t border-primary/5 flex items-center justify-center gap-4 w-full">
                                        <span className="text-[8px] uppercase tracking-[0.4em] font-bold text-primary/30 group-hover:text-secondary transition-colors">Catalogue 2024</span>
                                        <div className="w-2 h-2 rounded-full bg-orange-accent scale-0 group-hover:scale-100 transition-transform duration-700 shadow-[0_0_15px_rgba(230,126,34,0.5)]" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Occasion Chapters - Premium Editorial Grid */}
                {/* Occasion Chapters - Text-Only Premium Editorial Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {occasionCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                            className="relative group overflow-visible h-full"
                        >
                            {/* Gold Border & Shimmer Wrapper */}
                            <div className="relative group/panel h-full">
                                {/* Luxury Corner Tag - Floating outside the box */}
                                <div className="absolute -top-6 -left-6 z-30">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-secondary border border-secondary/20 shadow-xl">
                                            <category.icon size={20} strokeWidth={1.5} />
                                        </div>
                                    </div>
                                </div>

                                {/* Gold Glow/Shimmer Effect */}
                                <div className="absolute -inset-1 bg-gradient-to-r from-secondary/0 via-secondary/10 to-secondary/0 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                
                                <div className="relative h-full flex flex-col bg-gradient-to-br from-white/90 via-white/70 to-ivory/50 backdrop-blur-3xl p-14 lg:p-20 rounded-[2.5rem] border border-secondary/30 transition-all duration-1000 group-hover:translate-y-[-15px] group-hover:border-secondary/60 group-hover:shadow-[0_50px_100px_-20px_rgba(74,4,4,0.1)]">
                                    {/* Subtle Interior Pattern */}
                                    <div className="absolute inset-0 opacity-[0.02] pointer-events-none ethnic-pattern mix-blend-multiply rounded-[2.5rem]" />
                                    
                                    {/* Heritage Corner Accents */}
                                    <div className="absolute top-8 left-8 w-6 h-6 border-t border-l border-secondary/30" />
                                    <div className="absolute bottom-8 right-8 w-6 h-6 border-b border-r border-secondary/30" />

                                    <div className="flex flex-col gap-10 relative z-10 flex-grow">
                                        <div className="flex items-center gap-8">
                                            <div className="w-[1px] h-12 bg-secondary" />
                                            <span className="text-secondary uppercase tracking-[0.7em] text-[10px] font-bold block opacity-90">
                                                {category.tagline}
                                            </span>
                                        </div>
                                        
                                        <h3 className="text-5xl lg:text-9xl text-primary font-serif leading-[0.85] tracking-tighter">
                                            {category.title}
                                        </h3>

                                        {category.subtitle && (
                                            <motion.span 
                                                initial={{ opacity: 0, y: 10 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.2 }}
                                                className="text-secondary text-[11px] lg:text-[14px] uppercase tracking-[0.5em] font-bold -mt-4 lg:-mt-8 block"
                                            >
                                                {category.subtitle}
                                            </motion.span>
                                        )}
                                        
                                        <p className="text-primary/60 font-light text-lg lg:text-2xl leading-relaxed max-w-2xl group-hover:text-primary transition-colors duration-500">
                                            {category.desc}
                                        </p>
                                    </div>
                                    
                                    {/* Subtle Detail Accent */}
                                    <div className="mt-14 pt-10 border-t border-secondary/10 flex items-center justify-between">
                                        <span className="text-[11px] uppercase tracking-[0.5em] text-secondary/60 font-bold italic">The Signature Edit</span>
                                        <div className="flex gap-3">
                                            <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_15px_rgba(184,134,11,0.5)]" />
                                            <div className="w-2 h-2 rounded-full bg-secondary/10" />
                                        </div>
                                    </div>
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
