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
        price: "Signature Archive"
    },
    {
        title: "The Sacred Nine",
        tagline: "The Lalitha Collection",
        desc: "“She never ran a store. She just knew how to dress beautifully. Everything we built here began with watching her.” Named after our maternal grandmother, the Lalitha Collection is our most intimate tribute. This collection honors the nine-yard Madisar — the traditional drape of South Indian ceremony. A living inheritance, folded with memory and tied with meaning.",
        image: PLACEHOLDER_IMAGE,
        icon: Heart,
        price: "Intimate Tribute"
    },
    {
        title: "The Power Drape",
        tagline: "Work Wear Elegance",
        desc: "“Empowering silhouettes for the modern woman who leads with style and substance.” Elegance does not pause for the workday. Our Work Wear collection brings the beauty of handloom into the professional world — crisp cottons, breezy silk-cottons, and contemporary designs that move as gracefully as you do. Composed, considered, and entirely yours.",
        image: PLACEHOLDER_IMAGE,
        icon: Briefcase,
        price: "Professional Grace"
    },
    {
        title: "Milestones & Celebrations",
        tagline: "The Event Wear Sarees",
        desc: "“Centre Stage, Always” From a Graduation stage to a Naming ceremony, a Housewarming to an Upanayanam and more — life's most meaningful celebrations deserve a saree that rises to the moment. Crafted to be noticed — rich in texture, bold in character, and effortlessly commanding wherever you choose to wear them.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
        price: "Event Wear"
    },
    {
        title: "Gifting Sarees",
        tagline: "The Gift of Grace",
        desc: "“Wrap your love in tradition.” A saree given is a memory made. Our Gift Collection brings together pieces that feel considered and personal — each one a gesture of care, wrapped in the warmth of handloom tradition. Thoughtfully curated across a range of price points, every piece holds true to the same standard of quality.",
        image: PLACEHOLDER_IMAGE,
        icon: Gift,
        price: "Considered Gifts"
    },
    {
        title: "Beyond the Signature",
        tagline: "Kalamkari, Ikat & Village Cotton",
        desc: "Beyond every collection, there is always one more story worth telling. From the mythic motifs of Kalamkari to the precision-dyed artistry of Ikat, and the honest simplicity of Village Cotton — each saree in this collection carries a story, a technique, and a tradition worth preserving. Different in character, united in craft.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
        price: "Artisanal Archive"
    }
];

const specializedTypes = [
    { 
        title: "Kalamkari Sarees", 
        tagline: "Stories Painted in Every Drape", 
        desc: "One of India’s oldest textile traditions. In every yard of hand-painted fabric, a story unfolds. Rooted in temple art and folk narrative, these sarees are not merely worn — they are carried. Each motif is a conversation between the artist and the ancient.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
        price: "Hand-Painted Art"
    },
    { 
        title: "Ikat Sarees", 
        tagline: "Woven in Precision, Dyed in Spirit", 
        desc: "The resist-dyeing technique behind every Ikat weave demands extraordinary skill and patience. Each step is a quiet act of mastery. The result is bold in pattern, deep in spirit, and instantly recognisable.",
        image: PLACEHOLDER_IMAGE,
        icon: Sparkles,
        price: "Precision Weave"
    },
    { 
        title: "Village Cotton Sarees", 
        tagline: "Rooted in Earth, Woven with Heart", 
        desc: "Woven by hand in small villages across South India, carrying the warmth of the people who made them. Lightweight, breathable, and utterly honest — sarees you reach for without thinking, and remember for a lifetime.",
        image: PLACEHOLDER_IMAGE,
        icon: Heart,
        price: "Soulful Cotton"
    }
]; 

const occasionCategories = []; 

const Collections = () => {
    return (
        <section id="collections" className="py-32 lg:py-64 bg-white relative overflow-hidden grainy-overlay">
            {/* Artistic Watermark - Proper Luxury Detail */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[18vw] font-serif text-primary/[0.02] select-none pointer-events-none z-0 whitespace-nowrap">
                REPERTOIRE
            </div>

            <div className="max-width relative z-10">
                {/* Header: Symmetrical & Poetic */}
                <div className="text-center mb-40 lg:mb-72">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-5xl mx-auto"
                    >
                        <span className="text-orange-accent uppercase tracking-[1em] text-[10px] font-bold mb-12 block">
                            The Collection Archive
                        </span>
                        <h2 className="text-6xl md:text-8xl lg:text-[11rem] text-primary font-serif leading-[0.8] mb-20 tracking-tighter">
                            Drapes of <br />
                            <span className="font-display italic gold-gradient">Heritage</span>
                        </h2>
                        <div className="w-24 h-[1px] bg-secondary/30 mx-auto mb-16" />
                        <p className="text-primary/60 font-light text-xl lg:text-3xl leading-relaxed max-w-3xl mx-auto font-serif italic">
                            "From timeless classics to contemporary favourites, our sarees are crafted to honour tradition while embracing modern sensibilities."
                        </p>
                    </motion.div>
                </div>

                {/* Chapter I: Signature Masterpieces - Zig-Zag Layout */}
                <div className="mb-64">
                    <div className="flex flex-col items-center mb-32">
                        <span className="text-secondary text-[11px] uppercase tracking-[0.8em] font-bold mb-6">Chapter I</span>
                        <h3 className="text-4xl md:text-6xl text-primary font-serif text-center">Signature Masterpieces</h3>
                        <div className="w-40 h-[1px] bg-primary/5 mt-10" />
                    </div>

                    <div className="space-y-48 lg:space-y-80">
                        {offeringCategories.slice(0, 3).map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2 }}
                                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-20 lg:gap-40 items-center`}
                            >
                                <div className="lg:w-3/5 relative group">
                                    <div className="relative aspect-[16/10] overflow-hidden rounded-sm shadow-2xl">
                                        <img 
                                            src={item.image} 
                                            alt={item.title} 
                                            className="w-full h-full object-cover transition-all duration-[4s] ease-out group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0" 
                                        />
                                        <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-1000" />
                                    </div>
                                    <div className={`absolute -bottom-12 ${index % 2 === 0 ? '-right-12' : '-left-12'} w-48 h-48 border border-secondary/10 -z-10 group-hover:scale-110 transition-transform duration-1000 hidden lg:block`} />
                                </div>
                                <div className="lg:w-2/5 flex flex-col items-start text-left">
                                    <span className="text-secondary uppercase tracking-[0.6em] text-[10px] font-bold mb-8">{item.tagline}</span>
                                    <h4 className="text-4xl md:text-5xl lg:text-7xl text-primary font-serif mb-12 leading-none">{item.title}</h4>
                                    <div className="w-16 h-[2px] bg-secondary/30 mb-10" />
                                    <p className="text-primary/70 font-light text-xl lg:text-2xl leading-relaxed mb-12 font-serif italic border-l-4 border-orange-accent/20 pl-10">
                                        {item.desc}
                                    </p>
                                    <button className="group flex items-center gap-6 py-4 border-b border-primary/10 hover:border-secondary transition-all duration-500">
                                        <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-primary group-hover:text-secondary transition-colors">Explore Repertoire</span>
                                        <ArrowRight size={20} className="text-primary group-hover:text-secondary group-hover:translate-x-3 transition-all" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Chapter II: Occasions & Gifting - Symmetrical Grid */}
                <div className="mb-64 py-48 border-t border-primary/5">
                    <div className="flex flex-col items-center mb-32 text-center">
                        <span className="text-secondary text-[11px] uppercase tracking-[0.8em] font-bold mb-6">Chapter II</span>
                        <h3 className="text-4xl md:text-6xl text-primary font-serif">Occasions & Gifting</h3>
                        <div className="w-40 h-[1px] bg-primary/5 mt-10" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-24 lg:gap-40">
                        {offeringCategories.slice(3, 5).map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="relative aspect-[4/5] w-full overflow-hidden mb-16 shadow-xl rounded-sm">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-all duration-[4s] group-hover:scale-110" />
                                </div>
                                <span className="text-secondary uppercase tracking-[0.5em] text-[10px] font-bold mb-6">{item.tagline}</span>
                                <h4 className="text-3xl md:text-5xl text-primary font-serif mb-10">{item.title}</h4>
                                <p className="text-primary/50 font-light text-xl leading-relaxed max-w-xl italic font-serif">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Chapter III: Beyond the Signature - Artisanal Gallery */}
                <div className="mb-64 py-48 border-t border-primary/5">
                    <div className="max-w-5xl mx-auto text-center mb-40">
                        <span className="text-secondary text-[11px] uppercase tracking-[0.8em] font-bold mb-8 block">Chapter III</span>
                        <h3 className="text-5xl md:text-7xl lg:text-8xl text-primary font-serif mb-16">Beyond the Signature</h3>
                        <p className="text-primary/40 font-light text-2xl lg:text-4xl leading-relaxed italic font-serif max-w-4xl mx-auto">
                            "Beyond every collection, there is always one more story worth telling. India's handloom story doesn't begin or end with a single weave."
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
                        {specializedTypes.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="group flex flex-col items-center text-center"
                            >
                                <div className="aspect-[3/4] w-full overflow-hidden mb-12 shadow-lg relative rounded-sm">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-all duration-[3s] group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-1000" />
                                </div>
                                <span className="text-secondary uppercase tracking-[0.4em] text-[9px] font-bold mb-4">{item.tagline}</span>
                                <h5 className="text-2xl md:text-4xl text-primary font-serif mb-8">{item.title}</h5>
                                <p className="text-primary/40 font-light text-lg leading-relaxed">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Final Philosophy Quote: The Symmetrical Conclusion */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center max-w-7xl mx-auto py-48 border-t-2 border-primary/5 relative"
                >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white border border-secondary/20 flex items-center justify-center">
                        <Sparkles size={24} className="text-secondary" strokeWidth={1} />
                    </div>

                    <h3 className="text-3xl md:text-5xl lg:text-6xl text-primary font-serif leading-[1.2] mb-20 max-w-5xl mx-auto">
                        “At Shardas Stuti, we believe that the saree is not a relic of the past — it is the <span className="italic gold-gradient">language of the present</span>.”
                    </h3>
                    <div className="flex flex-col items-center gap-12">
                        <div className="w-48 h-[1px] bg-secondary/30" />
                        <p className="text-secondary uppercase tracking-[1.5em] text-xs font-bold opacity-60">
                            Woven with Intentional Restraint
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Collections;
