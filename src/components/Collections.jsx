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
        desc: "The perfect balance of sheen and softness-crafted for versatility and grace. A rhythmic blend of two worlds.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
        price: "Elegant Blend"
    },
    {
        title: "Kalamkari Sarees",
        tagline: "Stories Painted in Every Drape",
        desc: "Handcrafted with myth, art, and soul-where every motif speaks a tale of ancient heritage.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
        price: "Hand-Painted Art"
    }
];

const specializedTypes = [
    { name: "Ikat Sarees", tagline: "Woven in Precision, Dyed in Spirit", desc: "A rhythmic dance of threads and patterns-bold, timeless, and unmistakably you." },
    { name: "Maheshwari Sarees", tagline: "Grace in Geometry, Heritage in Weave", desc: "Light as air, regal in feel-where tradition meets understated elegance." },
    { name: "Semi Tussar Sarees", tagline: "Raw Elegance, Refined Charm", desc: "The rustic beauty of Tussar, softened for everyday sophistication." },
    { name: "Semi Linen Sarees", tagline: "Breezy Drapes with a Touch of Luxe", desc: "Cool, contemporary, and effortlessly graceful-linen reimagined." },
    { name: "Village Cotton Sarees", tagline: "Rooted in Earth, Woven with Heart", desc: "Simple, soulful, and full of character-sarees that feel like home." },
    { name: "Tribal Sarees", tagline: "Echoes of Ancestry, Threads of Identity", desc: "Bold motifs and earthy tones-crafted by communities, worn with pride." },
    { name: "Semi Banarasi Sarees", tagline: "Banaras, Lightly Whispered", desc: "The shimmer of tradition in a lighter weave-perfect for celebration." }
];

const occasionCategories = [
    {
        title: "Bridal Collection",
        tagline: "Woven for the Moment She Becomes a Queen",
        desc: "Celebrate your big day in grandeur with our luxurious silk sarees-think opulent Kanjeevarams and radiant Paithanis. Each piece is crafted to make you feel regal, cherished, and unforgettable.",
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
        desc: "Light, breathable, and full of personality-sarees that move with your rhythm. Lightweight cottons and soft silk-cottons offer effortless charm for relaxed days and spontaneous outings.",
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
                        <h2 className="text-4xl md:text-6xl lg:text-7xl text-primary font-serif leading-[0.9] mb-8 lg:mb-12">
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
                                    For Every Chapter
                                </motion.span>
                            </span>
                        </h2>
                        <p className="text-primary/50 font-light text-base lg:text-xl leading-relaxed border-l-4 border-secondary pl-8 lg:pl-12 max-w-3xl">
                            Step into a world woven with heritage. At Shardas’ Stuti, we curate sarees that honour the rich tapestry of Indian culture-from regal silks to earthy cottons.
                        </p>
                    </motion.div>
                </div>

                {/* Immersive Visual Archive Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 auto-rows-[350px] lg:auto-rows-[450px] grid-flow-dense">
                    
                    {/* Integrated Collection Wall with Universal Image Support */}
                    {[...offeringCategories, ...specializedTypes, ...occasionCategories].map((item, index) => {
                        const title = item.title || item.name;
                        const isHero = ['Swarnam', 'Bridal Collection', 'Lalitha'].includes(title);
                        
                        // Dynamic Grid Spanning
                        let gridClasses = "col-span-1 row-span-1";
                        if (isHero) gridClasses = "md:col-span-2 md:row-span-2";
                        else if (index % 7 === 0) gridClasses = "md:col-span-2 row-span-1";

                        return (
                            <motion.div
                                key={title}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.1 }}
                                className={`${gridClasses} group relative overflow-hidden rounded-[2.5rem] cursor-pointer shadow-xl bg-primary`}
                            >
                                {/* Immersive Background Layer */}
                                <div className="absolute inset-0 z-0">
                                    <img 
                                        src={item.image || `https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1200&h=1600`} 
                                        alt={title} 
                                        className={`w-full h-full object-cover transition-all duration-[3s] ease-out ${isHero ? 'grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105' : 'grayscale brightness-[0.7] group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110'}`}
                                    />
                                    
                                    {/* Premium Overlays for Hero items */}
                                    {isHero ? (
                                        <>
                                            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent z-10 opacity-90" />
                                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/gold-dust.png')] opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-1000 z-10" />
                                        </>
                                    ) : (
                                        <>
                                            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90 opacity-80 group-hover:opacity-60 transition-opacity duration-1000" />
                                            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
                                        </>
                                    )}
                                </div>

                                {/* Animated Gold Border (Only on Hero) */}
                                {isHero && (
                                    <div className="absolute inset-6 border border-secondary/20 rounded-[2rem] z-20 pointer-events-none group-hover:border-secondary/60 transition-all duration-1000">
                                        <div className="absolute -inset-[2px] border border-secondary/40 rounded-[2.1rem] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                    </div>
                                )}

                                {/* Content Overlay */}
                                <div className={`absolute inset-0 p-10 lg:p-14 flex flex-col z-30 ${['Casual Wear', 'Gifting'].includes(title) ? 'justify-center items-center text-center' : 'justify-end'}`}>
                                    {/* Luxury Seal for Hero */}
                                    {isHero && (
                                        <div className="absolute top-12 left-12 flex flex-col items-center">
                                            <div className="w-16 h-16 rounded-full border border-secondary/40 flex items-center justify-center backdrop-blur-xl mb-4 group-hover:scale-110 transition-transform duration-700">
                                                <span className="text-secondary font-serif text-xl italic">S</span>
                                            </div>
                                            <span className="text-secondary text-[8px] uppercase tracking-[0.4em] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-700">Certified Heirloom</span>
                                        </div>
                                    )}

                                    {/* Top Tag */}
                                    {!['Casual Wear', 'Gifting'].includes(title) && (
                                        <div className={`absolute top-10 right-10 luxury-glass px-6 py-2 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-[-10px] group-hover:translate-y-0 ${isHero ? 'bg-secondary/20 border-secondary/30' : ''}`}>
                                            <span className={`${isHero ? 'text-secondary' : 'text-white/60'} text-[8px] uppercase tracking-[0.5em] font-bold`}>
                                                {isHero ? 'Signature Masterpiece' : 'Collection'}
                                            </span>
                                        </div>
                                    )}

                                    <div className={`relative overflow-hidden mb-6 ${['Casual Wear', 'Gifting'].includes(title) ? '' : ''}`}>
                                        <span className="text-secondary text-[11px] uppercase tracking-[0.6em] font-bold block translate-y-full group-hover:translate-y-0 transition-transform duration-700">
                                            {item.tagline || 'Exquisite Weave'}
                                        </span>
                                    </div>
                                    
                                    <h3 className={`text-white font-serif leading-[0.8] tracking-tighter mb-8 ${isHero ? 'text-5xl lg:text-[7rem]' : 'text-3xl lg:text-4xl'}`}>
                                        {title}
                                    </h3>

                                    {/* Animated Reveal Section */}
                                    <div className={`${isHero ? 'max-h-[300px] opacity-100' : 'max-h-0 group-hover:max-h-[200px] opacity-0 group-hover:opacity-100'} overflow-hidden transition-all duration-1000 ease-[0.16, 1, 0.3, 1]`}>
                                        <p className={`text-white/70 font-light leading-relaxed mb-10 ${['Casual Wear', 'Gifting'].includes(title) ? '' : 'border-l-2 border-secondary/40 pl-6'} ${isHero ? 'text-lg lg:text-xl max-w-2xl' : 'text-base'}`}>
                                            {item.desc}
                                        </p>
                                        
                                        <div className={`flex items-center pt-8 border-t border-white/10 ${['Casual Wear', 'Gifting'].includes(title) ? 'justify-center gap-10' : 'justify-between'}`}>
                                            <div className="flex items-center gap-6">
                                                <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-700 ${isHero ? 'bg-secondary border-secondary scale-110' : 'bg-secondary/10 border-secondary/20 group-hover:bg-secondary'}`}>
                                                    {item.icon && <item.icon size={isHero ? 24 : 18} className={isHero ? 'text-primary' : 'text-secondary group-hover:text-primary'} strokeWidth={1} />}
                                                </div>
                                                <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold italic">Heritage Archive</span>
                                            </div>
                                            <div className="flex items-center gap-6 group/btn cursor-pointer">
                                                <span className="text-white text-[11px] uppercase tracking-[0.5em] font-bold">Discover Chapter</span>
                                                <ArrowRight size={24} className="text-secondary group-hover/btn:translate-x-4 transition-transform duration-700" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Hover Monogram Layer */}
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
                                    <span className={`font-serif font-bold italic text-white/[0.02] transition-all duration-1000 rotate-12 ${isHero ? 'text-[50rem] group-hover:text-secondary/[0.06] group-hover:rotate-0' : 'text-[30rem] group-hover:text-secondary/[0.04]'}`}>
                                        {title.charAt(0)}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Collections;
