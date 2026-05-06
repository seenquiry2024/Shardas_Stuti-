import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Briefcase, Heart, Gift } from 'lucide-react';
import { PLACEHOLDER_IMAGE, SWARNAM_IMAGE, LALITHA_IMAGE, GIFTING_IMAGE, SIGNATURE_IMAGE, MILESTONES_IMAGE, POWERDRAPE_IMAGE } from '../constants/images';

const offeringCategories = [
    {
        title: "The Bride’s Chapter",
        tagline: "The Swarnam Collection",
        quote: "Named in loving honour of our paternal grandmother, whose grace and blessings quietly inspire everything we do",
        desc: "Swarnam lends its name to our most resplendent line. Heavy, luminous, and deeply ceremonial, each piece is crafted to feel as magnificent as the name itself. Because a bride deserves a saree that remembers the day as vividly as she does.",
        image: SWARNAM_IMAGE,
        icon: Sparkles,
        boldQuote: false
    },
    {
        title: "Gifting Saree",
        tagline: "The Gift of Grace",
        quote: "Wrap your love in tradition",
        desc: "A saree given is a memory made. Our Gift Collection brings together pieces that feel considered and personal — each one a gesture of care, wrapped in the warmth of handloom tradition. Thoughtfully curated to the same standard of quality.",
        image: GIFTING_IMAGE,
        icon: Gift,
        boldQuote: true
    },
    {
        title: "The Sacred Nine",
        tagline: "The Lalitha Collection",
        quote: "She never ran a store. She just knew how to dress beautifully. Everything we built here began with watching her",
        desc: "Named after our maternal grandmother, the Lalitha Collection is our most intimate tribute. This collection honors the nine-yard Madisar - the traditional drape of South Indian ceremony. A living inheritance, folded with memory and tied with meaning.",
        image: LALITHA_IMAGE,
        icon: Heart,
        boldQuote: false
    },
    {
        title: "The Power Drape",
        tagline: "Work Wear Elegance",
        quote: "Empowering silhouettes for the modern woman who leads with style and substance",
        desc: "Elegance does not pause for the workday. Our Work Wear collection brings the beauty of handloom into the professional world - crisp cottons, breezy silk-cottons, and contemporary designs that move as gracefully as you do. Composed, considered, and entirely yours.",
        image: POWERDRAPE_IMAGE,
        icon: Briefcase,
        boldQuote: false
    },
    {
        title: "Milestones & Celebrations",
        tagline: "The Event Wear Sarees",
        quote: "Centre Stage, Always",
        desc: "From a Graduation stage to a Naming ceremony, a Housewarming to an Upanayanam and more - life's most meaningful celebrations deserve a saree that rises to the moment. Crafted to be noticed - rich in texture, bold in character, and effortlessly commanding wherever you choose to wear them.",
        image: MILESTONES_IMAGE,
        icon: Sparkles,
        boldQuote: false
    },
    {
        title: "Beyond the Signature",
        tagline: "Kalamkari, Ikat & Village Cotton and many more",
        quote: "Beyond every collection, there is always one more story worth telling",
        desc: "From the mythic motifs of Kalamkari to the precision-dyed artistry of Ikat, and the honest simplicity of Village Cotton - each saree in this collection carries a story, a technique, and a tradition worth preserving. Different in character, united in craft.",
        image: SIGNATURE_IMAGE,
        icon: Sparkles,
        boldQuote: false
    }
];

const Collections = () => {
    return (
        <section id="offerings" className="py-16 lg:py-20 bg-white relative overflow-hidden">
            {/* Background Texture Layers */}
            <div className="absolute inset-0 bg-pattern-dots pointer-events-none" />
            
            {/* Background Watermark */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 text-[15vw] font-serif text-primary/[0.01] pointer-events-none select-none uppercase tracking-tighter origin-right -rotate-90">
                Offerings
            </div>

            <div className="max-width px-6 md:px-12 relative z-10">
                <div className="flex flex-col items-center mb-12 lg:mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <span className="text-secondary uppercase tracking-[0.6em] text-[13px] font-bold mb-4 block">
                            Curated Masterpieces
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary font-serif mb-6">
                            The <span className="italic font-display gold-gradient">Offerings</span>
                        </h2>
                        <div className="w-12 h-[1px] bg-primary/10 mx-auto mb-10" />
                        <p className="text-primary/60 font-light text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto font-serif italic">
                            "From timeless classics to contemporary favourites, our drapes are crafted to honour tradition while embracing modern sensibilities."
                        </p>
                    </motion.div>
                </div>

                <div className="space-y-32">
                    {offeringCategories.map((offering, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}
                        >
                            <div className="lg:w-[32%] relative group">
                                <div className="absolute -inset-3 border border-secondary/10 group-hover:border-secondary/20 transition-colors duration-700" />
                                <div className="relative aspect-[4/5] max-w-[300px] mx-auto lg:mx-0 overflow-hidden rounded-sm">
                                    <img 
                                        src={offering.image} 
                                        alt={offering.title}
                                        className="w-full h-full object-cover brightness-100 transition-all duration-1000 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-primary/5 group-hover:opacity-0 transition-opacity duration-1000" />
                                </div>
                            </div>
                            
                            <div className="lg:w-[68%] space-y-6">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="p-2.5 bg-secondary/5 rounded-full">
                                        <offering.icon size={16} strokeWidth={1.5} className="text-secondary" />
                                    </div>
                                    <span className="text-secondary uppercase tracking-[0.4em] text-[13px] font-bold">
                                        {offering.tagline}
                                    </span>
                                </div>
                                
                                <h3 className="text-2xl md:text-3xl text-primary font-serif leading-tight">
                                    {offering.title}
                                </h3>
                                <div className="space-y-4">
                                     <p className={`text-secondary/80 font-serif italic text-xl lg:text-2xl leading-relaxed mb-4 ${offering.boldQuote ? 'font-bold' : 'font-light'}`}>
                                         "{offering.quote}"
                                     </p>
                                     <p className="text-primary/60 font-light text-base lg:text-lg leading-relaxed font-serif max-w-2xl">
                                         {offering.desc}
                                     </p>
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
