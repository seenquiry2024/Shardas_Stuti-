import React from 'react';
import { motion } from 'framer-motion';
import { Gem, ShieldCheck, Heart, Scroll } from 'lucide-react';
import { BRAND_LOGO } from '../constants/images';

const pillars = [
    { 
        id: "01",
        icon: Gem, 
        title: "Expertise", 
        subtitle: "35 Years of Mastery",
        desc: "Over three decades of trusted relationships and expertise in the soul of Indian textiles. A legacy that understands every thread." 
    },
    { 
        id: "02",
        icon: Scroll, 
        title: "Authenticity", 
        subtitle: "Direct Artisan Ties",
        desc: "Direct partnerships with artisans and weavers across South India, ensuring ethical authenticity and preservation of craft." 
    },
    { 
        id: "03",
        icon: Heart, 
        title: "Styling", 
        subtitle: "Personalised Service",
        desc: "Expert styling guidance to help you find the drape that perfectly speaks to your story. We curate for your unique personality." 
    },
    { 
        id: "04",
        icon: ShieldCheck, 
        title: "Quality", 
        subtitle: "Uncompromising Standards",
        desc: "Ethical sourcing and rigorous quality assurance for every masterpiece in our collection. Only the finest drapes make the cut." 
    },
];

const WhyChooseUs = () => {
    return (
        <section className="py-20 bg-white relative overflow-hidden">
            {/* Background Architectural Layer */}
            <div className="absolute inset-0 bg-architectural-grid pointer-events-none opacity-[0.03]" />
            
            {/* Large Floating Watermark */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-serif text-primary/[0.01] pointer-events-none select-none uppercase tracking-[-0.05em] leading-none -rotate-90 origin-left">
                Foundations
            </div>

            <div className="max-width relative z-10 px-6 md:px-12">
                {/* Header: Centered & Authoritative */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center"
                    >
                        <div className="mb-8 overflow-hidden" style={{ height: '40px', width: '160px' }}>
                            <img src={BRAND_LOGO} alt="Shardas Stuti Logo" className="w-full h-auto opacity-40" style={{ transform: 'scale(1.2)' }} />
                        </div>
                        <span className="text-secondary uppercase tracking-[0.8em] text-[13px] font-bold mb-6">Our Philosophy</span>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl text-primary font-serif leading-tight">
                            The Pillars of <span className="italic font-display gold-gradient">Legacy</span>
                        </h2>
                        <div className="w-12 h-[1px] bg-secondary/30 mt-10" />
                    </motion.div>
                </div>

                {/* The Pillars: Architectural Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-primary/5">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={pillar.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                            className={`group relative py-14 px-12 lg:px-14 border-b lg:border-b-0 border-primary/5 hover:bg-ivory transition-colors duration-1000 cursor-default
                                ${index < 3 ? 'lg:border-r' : ''}`}
                        >
                            {/* Pillar Number - Vertical */}
                            <div className="absolute top-12 right-8 overflow-hidden">
                                <motion.span 
                                    className="block text-6xl font-serif text-primary/5 group-hover:text-secondary/20 transition-colors duration-700 select-none"
                                >
                                    {pillar.id}
                                </motion.span>
                            </div>

                            {/* Content Composition */}
                            <div className="relative z-10 space-y-8 h-full flex flex-col">
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-secondary/5 rounded-full group-hover:bg-secondary/10 transition-colors">
                                            <pillar.icon size={20} strokeWidth={1} className="text-secondary" />
                                        </div>
                                        <span className="text-secondary uppercase tracking-[0.4em] text-[13px] font-bold">{pillar.title}</span>
                                    </div>
                                    
                                    <h3 className="text-2xl md:text-3xl font-serif text-primary leading-tight group-hover:text-secondary transition-colors duration-700">
                                        {pillar.subtitle}
                                    </h3>
                                </div>

                                <div className="flex-grow">
                                    <p className="text-primary/80 font-light text-base leading-relaxed font-serif italic">
                                        {pillar.desc}
                                    </p>
                                </div>

                                <div className="pt-8">
                                    <div className="w-8 h-[1px] bg-primary/20 group-hover:w-full group-hover:bg-secondary transition-all duration-1000" />
                                </div>
                            </div>

                            {/* Interactive Hover Accent */}
                            <div className="absolute inset-0 bg-gradient-to-b from-secondary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
