import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Briefcase, Heart, Gift, ArrowRight } from 'lucide-react';
import { PLACEHOLDER_IMAGE, SWARNAM_IMAGE } from '../constants/images';

const offeringCategories = [
    {
        title: "The Bride’s Chapter",
        tagline: "The Swarnam Collection",
        desc: "“Named in loving honour of our paternal grandmother, whose grace and blessings quietly inspire everything we do.” Swarnam lends its name to our most resplendent line. Heavy, luminous, and deeply ceremonial, each piece is crafted to feel as magnificent as the name itself. Because a bride deserves a saree that remembers the day as vividly as she does.",
        image: SWARNAM_IMAGE,
        icon: Sparkles,
    },
    {
        title: "Gifting Saree",
        tagline: "The Gift of Grace",
        desc: "“Wrap your love in tradition.” A saree given is a memory made. Our Gift Collection brings together pieces that feel considered and personal — each one a gesture of care, wrapped in the warmth of handloom tradition. Thoughtfully curated to the same standard of quality.",
        image: PLACEHOLDER_IMAGE,
        icon: Gift,
    },
    {
        title: "The Sacred Nine",
        tagline: "The Lalitha Collection",
        desc: "“She never ran a store. She just knew how to dress beautifully. Everything we built here began with watching her.” Named after our maternal grandmother, the Lalitha Collection is our most intimate tribute. This collection honors the nine-yard Madisar - the traditional drape of South Indian ceremony. A living inheritance, folded with memory and tied with meaning.",
        image: PLACEHOLDER_IMAGE,
        icon: Heart,
    },
    {
        title: "The Power Drape",
        tagline: "Work Wear Elegance",
        desc: "“Empowering silhouettes for the modern woman who leads with style and substance.” Elegance does not pause for the workday. Our Work Wear collection brings the beauty of handloom into the professional world - crisp cottons, breezy silk-cottons, and contemporary designs that move as gracefully as you do. Composed, considered, and entirely yours.",
        image: PLACEHOLDER_IMAGE,
        icon: Briefcase,
    },
    {
        title: "Milestones & Celebrations",
        tagline: "The Event Wear Sarees",
        desc: "“Centre Stage, Always” From a Graduation stage to a Naming ceremony, a Housewarming to an Upanayanam and more - life's most meaningful celebrations deserve a saree that rises to the moment. Crafted to be noticed - rich in texture, bold in character, and effortlessly commanding wherever you choose to wear them.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
    },
    {
        title: "Beyond the Signature",
        tagline: "Kalamkari, Ikat & Village Cotton",
        desc: "Beyond every collection, there is always one more story worth telling. From the mythic motifs of Kalamkari to the precision-dyed artistry of Ikat, and the honest simplicity of Village Cotton - each saree in this collection carries a story, a technique, and a tradition worth preserving. Different in character, united in craft.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
    }
];

const specializedTypes = [
    { 
        title: "Kalamkari Sarees", 
        tagline: "Stories Painted in Every Drape", 
        desc: "One of India’s oldest textile traditions. In every yard of hand-painted fabric, a story unfolds. Rooted in temple art and folk narrative, these sarees are not merely worn - they are carried. Each motif is a conversation between the artist and the ancient.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
    },
    { 
        title: "Ikat Sarees", 
        tagline: "Woven in Precision, Dyed in Spirit", 
        desc: "The resist-dyeing technique behind every Ikat weave demands extraordinary skill and patience. Each step is a quiet act of mastery. The result is bold in pattern, deep in spirit, and instantly recognisable.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
    }
];

const Collections = () => {
    return (
        <section id="collections" className="py-20 bg-white relative overflow-hidden">
            {/* Background Texture Layers */}
            <div className="absolute inset-0 bg-pattern-dots pointer-events-none" />
            
            {/* Background Watermark */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 text-[15vw] font-serif text-primary/[0.01] pointer-events-none select-none uppercase tracking-tighter origin-right -rotate-90">
                Offerings
            </div>

            <div className="max-width relative z-10 px-6 md:px-0">
                <div className="text-center mb-16 lg:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-secondary uppercase tracking-[0.6em] text-[15px] font-bold mb-4 lg:mb-6 block">
                            Curated Masterpieces
                        </span>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl text-primary font-serif mb-6 lg:mb-8">
                            The <span className="italic font-display gold-gradient">Offerings</span>
                        </h2>
                        <div className="w-12 lg:w-16 h-[1px] bg-primary/10 mx-auto mb-16" />
                        <p className="text-primary/60 font-light text-xl lg:text-3xl leading-relaxed max-w-3xl mx-auto font-serif italic">
                            "From timeless classics to contemporary favourites, our drapes are crafted to honour tradition while embracing modern sensibilities."
                        </p>
                    </motion.div>
                </div>

                <div className="space-y-32">
                    {offeringCategories.map((offering, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 lg:gap-24 items-center`}
                        >
                            <div className="lg:w-[40%] relative group">
                                <div className="absolute -inset-4 border border-secondary/10 group-hover:border-secondary/20 transition-colors duration-700" />
                                <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                                    <img 
                                        src={offering.image} 
                                        alt={offering.title}
                                        className="w-full h-full object-cover brightness-100 transition-all duration-1000 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-primary/10 group-hover:opacity-0 transition-opacity duration-1000" />
                                </div>
                            </div>
                            
                            <div className="lg:w-[60%] space-y-10">
                                <div className="flex items-center gap-6 mb-2">
                                    <div className="p-3 bg-secondary/5 rounded-full">
                                        <offering.icon size={20} strokeWidth={1} className="text-secondary" />
                                    </div>
                                    <span className="text-secondary uppercase tracking-[0.5em] text-[18px] font-bold">
                                        {offering.tagline}
                                    </span>
                                </div>
                                
                                <h3 className="text-4xl md:text-5xl lg:text-6xl text-primary font-serif leading-tight">
                                    {offering.title}
                                </h3>
                                
                                <p className="text-primary/60 font-light text-lg lg:text-xl leading-relaxed font-serif italic">
                                    {offering.desc}
                                </p>
                                

                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Specialized Types */}
                <div className="mt-40 grid grid-cols-1 md:grid-cols-2 gap-16">
                    {specializedTypes.map((type, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                            className="bg-ivory/30 p-12 lg:p-16 border border-primary/5 group"
                        >
                            <div className="relative aspect-square mb-12 overflow-hidden">
                                <img src={type.image} alt={type.title} className="w-full h-full object-cover brightness-100 transition-all duration-1000" />
                                <div className="absolute inset-0 bg-primary/10 group-hover:opacity-0 transition-opacity" />
                            </div>
                            <span className="text-secondary uppercase tracking-[0.4em] text-[12px] font-bold mb-4 block">{type.tagline}</span>
                            <h4 className="text-3xl font-serif text-primary mb-6">{type.title}</h4>
                            <p className="text-primary/50 font-light text-lg leading-relaxed font-serif italic mb-8">{type.desc}</p>

                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collections;
