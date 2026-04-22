import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Ananya Sharma",
        role: "The Bridal Muse",
        text: "My Sharada Stuti Banarasi was not just a garment, but a spiritual companion on my wedding day. The gold zari has a luminescence I've never seen before."
    },
    {
        name: "Priyanka Verma",
        role: "Connoisseur of Silk",
        text: "I have been a patron of their weaves for years. The consistency in the thread count and the purity of the dye is what sets Sharada Stuti apart."
    },
    {
        name: "Meera Reddy",
        role: "Heritage Advocate",
        text: "They don't just sell sarees; they preserve stories. Every piece I own from their atelier feels like a tribute to the master weavers of India."
    }
];

const Testimonials = () => {
    return (
        <section className="py-40 bg-white relative overflow-hidden">
            {/* Artistic Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-serif text-primary/[0.01] pointer-events-none select-none">
                VOICES
            </div>

            <div className="max-width px-6 md:px-12 relative z-10">
                <div className="text-center mb-24">
                    <motion.span 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-secondary uppercase tracking-[0.5em] text-[10px] font-bold mb-8 block"
                    >
                        Testimonials
                    </motion.span>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-7xl text-primary font-serif"
                    >
                        Kind <span className="font-display italic text-secondary">Expressions</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, duration: 1 }}
                            className="flex flex-col items-center text-center group"
                        >
                            <div className="mb-10 text-secondary/30 group-hover:text-secondary transition-colors duration-700">
                                <Quote size={40} strokeWidth={1} />
                            </div>
                            
                            <p className="text-primary font-serif italic text-2xl mb-12 leading-relaxed px-4">
                                "{t.text}"
                            </p>
                            
                            <div className="mt-auto">
                                <div className="w-12 h-[1px] bg-secondary/30 mx-auto mb-6 group-hover:w-20 transition-all duration-700"></div>
                                <h4 className="text-primary font-bold uppercase tracking-widest text-[11px] mb-2">{t.name}</h4>
                                <span className="text-secondary text-[10px] uppercase tracking-[0.3em] font-medium">{t.role}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
