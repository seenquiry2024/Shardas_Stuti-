import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Snowflake, ShieldCheck, Heart, Scroll, Globe } from 'lucide-react';

const values = [
    { 
        icon: Gem, 
        title: "Purity of Material", 
        desc: "Exclusively using the finest Mulberry and Muga silks, authenticated with the Silk Mark." 
    },
    { 
        icon: Snowflake, 
        title: "Artisan Weaving", 
        desc: "Each masterpiece is hand-loomed by national award-winning weavers across India." 
    },
    { 
        icon: ShieldCheck, 
        title: "Heritage Assurance", 
        desc: "A rigorous 4-step quality appraisal ensures your heirloom arrives in pristine condition." 
    },
    { 
        icon: Heart, 
        title: "Bespoke Styling", 
        desc: "Personalized styling consultations to help you find the perfect drape for your legacy." 
    },
    { 
        icon: Scroll, 
        title: "Authentic Zari", 
        desc: "We use only real gold and silver-dipped zari, preserving the shine for generations." 
    },
    { 
        icon: Globe, 
        title: "Global Presence", 
        desc: "White-glove express delivery to over 50 countries with carbon-neutral logistics." 
    },
];

const WhyChooseUs = () => {
    return (
        <section className="py-40 bg-white relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>
            
            <div className="max-width px-6 md:px-12">
                <div className="text-center mb-24">
                    <motion.span 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-secondary uppercase tracking-[0.6em] text-[10px] font-bold mb-6 block"
                    >
                        Our Promise
                    </motion.span>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl text-primary font-serif"
                    >
                        The Pillars of <span className="font-display italic text-orange-accent">Heritage</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-16">
                    {values.map((value, index) => (
                        <motion.div
                            key={value.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 1 }}
                            className="group flex flex-col items-center text-center"
                        >
                            <div className="relative mb-10">
                                <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-sm border border-primary/5">
                                    <value.icon size={28} strokeWidth={1} />
                                </div>
                                <div className="absolute inset-0 w-20 h-20 bg-primary/5 rounded-full scale-0 group-hover:scale-150 transition-transform duration-1000 -z-10"></div>
                            </div>
                            
                            <h3 className="text-2xl font-serif text-primary mb-4 group-hover:text-secondary transition-colors duration-500">
                                {value.title}
                            </h3>
                            <p className="text-primary/50 text-sm font-light leading-relaxed max-w-[280px]">
                                {value.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
