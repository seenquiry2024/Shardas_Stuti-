import React from 'react';
import { motion } from 'framer-motion';
import { Gem, ShieldCheck, Heart, Scroll } from 'lucide-react';

const values = [
    { 
        icon: Gem, 
        title: "35 Years of Expertise", 
        desc: "35 years of expertise and trust, building a legacy that celebrates the soul of Indian textiles." 
    },
    { 
        icon: Scroll, 
        title: "Direct Artisan Ties", 
        desc: "Direct relationships with artisans and weavers across India, ensuring authenticity in every weave." 
    },
    { 
        icon: Heart, 
        title: "Personalized Service", 
        desc: "Personalized service and styling guidance to help you find the drape that speaks to your personality." 
    },
    { 
        icon: ShieldCheck, 
        title: "Ethical & Quality", 
        desc: "Ethical sourcing and uncompromising quality assurance for every masterpiece in our boutique." 
    },
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 lg:py-56 bg-white relative overflow-hidden">
            {/* Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] lg:text-[20vw] font-serif text-primary/[0.01] pointer-events-none select-none uppercase tracking-tighter">
                Aesthete
            </div>

            <div className="max-width relative z-10 px-6 md:px-0">
                <div className="text-center mb-20 lg:mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center"
                    >
                        <span className="text-orange-accent uppercase tracking-[0.6em] text-[8px] lg:text-[10px] font-bold mb-6 lg:mb-8">
                            🤝 Why Choose Us
                        </span>
                        <h2 className="text-4xl md:text-6xl lg:text-8xl text-primary font-serif leading-tight">
                            <span className="block overflow-hidden pb-2">
                                <motion.span 
                                    initial={{ y: "100%" }}
                                    whileInView={{ y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="block"
                                >
                                    The Pillars of
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden">
                                <motion.span 
                                    initial={{ y: "100%" }}
                                    whileInView={{ y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                                    className="font-display italic text-secondary block"
                                >
                                    Trust & Heritage
                                </motion.span>
                            </span>
                        </h2>
                        <div className="w-12 lg:w-16 h-[1px] bg-primary/10 mt-8 lg:mt-12" />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-primary/5 border border-primary/5">
                    {values.map((value, index) => (
                        <motion.div
                            key={value.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="bg-white p-16 lg:p-20 group hover:bg-ivory/50 transition-all duration-1000 relative overflow-hidden flex flex-col h-full"
                        >
                            {/* Gold Accent Top Bar */}
                            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-secondary/0 via-secondary to-secondary/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-center" />
                            
                            {/* Monogram Background */}
                            <div className="absolute -top-10 -right-10 text-[12rem] font-serif text-primary/[0.02] group-hover:text-secondary/[0.05] transition-all duration-1000 pointer-events-none select-none -rotate-12 group-hover:rotate-0 group-hover:scale-110">
                                {index + 1}
                            </div>

                            <div className="relative z-10 flex-grow">
                                <div className="mb-14 relative inline-block">
                                    {/* Icon Backdrop */}
                                    <div className="absolute inset-0 bg-secondary/5 rounded-full blur-2xl group-hover:bg-secondary/10 transition-colors duration-700" />
                                    <div className="relative w-16 h-16 flex items-center justify-center border border-secondary/20 rounded-full text-primary/40 group-hover:text-secondary group-hover:border-secondary/40 transition-all duration-700 group-hover:scale-110">
                                        <value.icon size={32} strokeWidth={1} />
                                    </div>
                                </div>
                                
                                <h3 className="text-3xl lg:text-4xl font-serif text-primary mb-8 leading-tight group-hover:text-secondary transition-colors duration-700">
                                    {value.title}
                                </h3>
                                
                                <p className="text-primary/50 font-light leading-relaxed text-lg lg:text-xl group-hover:text-primary transition-colors duration-700">
                                    {value.desc}
                                </p>
                            </div>

                            <div className="mt-16 pt-10 border-t border-primary/5 flex items-center justify-between relative z-10">
                                <span className="text-[10px] uppercase tracking-[0.4em] text-secondary font-bold opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-[-10px] group-hover:translate-x-0">
                                    Pillar {String(index + 1).padStart(2, '0')}
                                </span>
                                <div className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-secondary/20 group-hover:bg-secondary group-hover:shadow-[0_0_10px_rgba(184,134,11,0.5)] transition-all duration-700" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-secondary/5" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
