import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { PLACEHOLDER_IMAGE } from '../constants/images';

const testimonials = [
    {
        name: "Priya Sharma",
        location: "Bengaluru",
        text: "I wore a Shardas' Stuti Kanchipuram for my wedding, and it felt like wearing a piece of art. The craftsmanship is truly unparalleled.",
        rating: 5
    },
    {
        name: "Anjali Nair",
        location: "Mumbai",
        text: "Their semi-linen collection is a dream for work wear. Breathable, elegant, and always professional. My go-to for board meetings.",
        rating: 5
    },
    {
        name: "Meera Iyer",
        location: "Chennai",
        text: "The direct artisan relationship shows in the quality. You can feel the soul of the weaver in every thread of their Maheshwari sarees.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section className="py-40 bg-ivory">
            <div className="max-width px-6 md:px-12">
                <div className="flex flex-col lg:flex-row gap-24 items-center">
                    {/* Founder's Reflection */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-2/3 p-16 bg-white shadow-2xl relative border border-primary/5"
                    >
                        <Quote className="absolute top-12 right-12 text-orange-accent opacity-20" size={80} strokeWidth={1} />
                        <span className="text-orange-accent uppercase tracking-[0.4em] text-[10px] font-bold mb-10 block">A Note from Our Founder</span>
                        
                        <div className="space-y-10">
                            <p className="text-2xl md:text-3xl font-serif text-primary italic leading-relaxed">
                                “I still remember the first saree I sold — a rich maroon silk with a gold border. The customer wore it to her daughter’s wedding and came back years later to tell me how many compliments she received. That moment stayed with me. It reminded me that sarees aren’t just fabric — they’re part of someone’s story."
                            </p>
                            
                            <p className="text-lg md:text-xl font-light text-primary/60 leading-relaxed max-w-3xl">
                                Over the years, I’ve met brides, mothers, daughters, and grandmothers who’ve shared their lives with us through the sarees they chose. That’s what keeps us going — the joy of being part of something meaningful, something timeless.
                            </p>
                        </div>

                        <div className="flex items-center gap-10 mt-16 pt-12 border-t border-primary/5">
                            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-secondary/20 p-1">
                                <img 
                                    src={PLACEHOLDER_IMAGE} 
                                    alt="Ranjini Venkataraman" 
                                    className="w-full h-full object-cover rounded-full grayscale"
                                />
                            </div>
                            <div>
                                <h4 className="font-serif text-2xl text-primary leading-none">Ranjini Venkataraman</h4>
                                <p className="text-[11px] uppercase tracking-[0.5em] text-secondary mt-3 font-bold">Founder & Curator</p>
                                <div className="mt-6 text-3xl font-display italic text-primary/20 select-none">
                                    Ranjini V.
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Editorial Sidebar */}
                    <div className="lg:w-1/3">
                        <div className="p-12 luxury-glass border border-white/40">
                            <h3 className="text-3xl text-primary font-serif mb-10 italic">"The language of the present"</h3>
                            <p className="text-primary/50 font-light leading-relaxed mb-12">
                                At Shardas Stuti, we believe that the saree is not a relic of the past — it is the language of the present. Discover the perfect drape for every moment.
                            </p>
                            <div className="w-16 h-[1px] bg-secondary" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
