import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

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
                        className="lg:w-1/2 p-12 bg-white shadow-2xl relative"
                    >
                        <Quote className="absolute top-8 right-8 text-orange-accent opacity-20" size={64} strokeWidth={1} />
                        <span className="text-orange-accent uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block">The Founder's Note</span>
                        <p className="text-2xl md:text-3xl font-serif text-primary italic leading-relaxed mb-10">
                            "I still remember the first saree I sold—a rich maroon silk with a gold border. The customer wore it to her daughter’s wedding, and came back years later to tell me how many compliments she received. It reminded me that sarees aren’t just fabric—they’re part of someone’s story."
                        </p>
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-full overflow-hidden bg-primary/10">
                                <img 
                                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" 
                                    alt="Ranjini Venkataraman" 
                                    className="w-full h-full object-cover grayscale"
                                />
                            </div>
                            <div>
                                <h4 className="font-serif text-xl text-primary leading-none">Ranjini Venkataraman</h4>
                                <p className="text-[10px] uppercase tracking-widest text-secondary mt-2 font-bold">Founder & Curator</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Customer Expressions */}
                    <div className="lg:w-1/2">
                        <span className="text-secondary uppercase tracking-[0.4em] text-[10px] font-bold mb-8 block">Kind Expressions</span>
                        <h2 className="text-5xl text-primary font-serif mb-16 leading-tight">Shared Stories of <br /><span className="italic text-orange-accent">Timeless Grace</span></h2>
                        
                        <div className="space-y-12">
                            {testimonials.map((t, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="border-b border-primary/5 pb-8"
                                >
                                    <p className="text-primary/70 font-light leading-relaxed mb-6 italic text-lg">"{t.text}"</p>
                                    <div className="flex justify-between items-center">
                                        <h5 className="font-serif text-primary text-xl">— {t.name}</h5>
                                        <span className="text-[10px] uppercase tracking-widest text-secondary">{t.location}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
