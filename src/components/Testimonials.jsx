import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { PLACEHOLDER_IMAGE, FOUNDER_IMAGE } from '../constants/images';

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
        <section className="py-20 bg-ivory relative overflow-hidden">
            <div className="max-width px-6 md:px-12">
                <div className="max-w-6xl mx-auto">
                    {/* Integrated Founder's Narrative */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="p-10 md:p-20 bg-white shadow-[0_40px_100px_-20px_rgba(74,4,4,0.08)] relative border border-primary/5 rounded-sm overflow-hidden"
                    >
                        {/* Background Text Accent */}
                        <div className="absolute top-0 right-0 p-10 text-[10rem] font-serif text-primary/[0.02] select-none pointer-events-none leading-none">
                            “
                        </div>

                        <div className="relative z-10">
                            <span className="text-secondary uppercase tracking-[0.5em] text-[15px] font-bold mb-12 block">The Founder's Narrative</span>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
                                <div className="lg:col-span-3 space-y-10">
                                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-primary italic leading-tight border-l-4 border-secondary/20 pl-10">
                                        “I still remember the first saree I sold — a rich maroon silk with a gold border. That moment stayed with me. It reminded me that sarees aren’t just fabric — <span className="gold-gradient">they’re part of someone’s story."</span>
                                    </h3>
                                    
                                    <p className="text-xl font-light text-primary/60 leading-relaxed max-w-2xl font-serif">
                                        Over the years, I’ve met brides, mothers, and grandmothers who’ve shared their lives with us. At Shardas Stuti, we believe the saree is not a relic of the past — <span className="text-primary italic">it is the language of the present.</span>
                                    </p>
                                </div>

                                <div className="lg:col-span-2 flex flex-col justify-end lg:items-end text-left lg:text-right">
                                    <div className="flex items-center lg:flex-row-reverse gap-8 mb-8">
                                        <div className="flex-shrink-0 w-24 h-24 rounded-full overflow-hidden border border-secondary/20 p-1 bg-white shadow-sm">
                                            <img 
                                                src={FOUNDER_IMAGE} 
                                                alt="Ranjini Venkataraman" 
                                                className="w-full h-full object-cover object-center rounded-full"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-serif text-2xl text-primary leading-none">Ranjini Venkataraman</h4>
                                            <p className="text-[14px] uppercase tracking-[0.4em] text-secondary mt-3 font-bold">Founder & Curator</p>
                                        </div>
                                    </div>
                                    <div className="text-5xl font-display italic text-primary/90 select-none tracking-tight">
                                        Ranjini V.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
