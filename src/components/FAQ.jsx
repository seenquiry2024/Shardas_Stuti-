import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';

const faqs = [
    {
        q: "What defines a Sharada Stuti masterpiece?",
        a: "Every piece in our atelier is authenticated by its thread count and the purity of the zari. We specialize in real silver and gold-dipped zari, hand-woven by national award-winning artisans."
    },
    {
        q: "Do you offer private bridal consultations?",
        a: "Absolutely. We offer both virtual and in-person private consultations. Our style concierge will guide you through our heritage archives to find or customize your dream wedding ensemble."
    },
    {
        q: "What is the provenance of your silks?",
        a: "We source our mulberry and muga silks directly from the weaving clusters of Banaras, Kanchipuram, and Assam. Each saree comes with a certificate of authenticity."
    },
    {
        q: "How should I preserve these heirlooms?",
        a: "Preservation is an art. We recommend professional dry cleaning only. Store your sarees in the provided acid-free muslin bags, away from direct sunlight and moisture."
    },
    {
        q: "Do you ship your curations internationally?",
        a: "Yes, Sharada Stuti ships to over 50 countries via premium white-glove courier services, ensuring your heritage piece reaches you in pristine condition."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="py-24 lg:py-40 bg-ivory/30">
            <div className="max-width px-6 md:px-12">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
                    <div className="lg:w-2/5">
                        <motion.span 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-secondary uppercase tracking-[0.5em] text-[8px] lg:text-[10px] font-bold mb-6 lg:mb-8 block"
                        >
                            Client Care
                        </motion.span>
                        <h2 className="text-4xl md:text-6xl text-primary font-serif mb-8 lg:mb-10 leading-tight">
                            Heritage <br />
                            <span className="font-display italic text-secondary">Assistance</span>
                        </h2>
                        <p className="text-primary/60 font-light leading-[1.8] mb-10 lg:mb-12 max-w-sm text-base lg:text-lg">
                            Our concierge team is dedicated to ensuring your experience with Sharada Stuti is as seamless as our silk.
                        </p>
                        <motion.button 
                            whileHover={{ x: 10 }}
                            className="flex items-center gap-4 text-primary font-bold uppercase tracking-widest text-[11px] group"
                        >
                            Contact Styling Desk <ArrowRight size={18} strokeWidth={1} className="group-hover:text-secondary transition-colors" />
                        </motion.button>
                    </div>

                    <div className="lg:w-3/5 border-t border-primary/5">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border-b border-primary/5">
                                <button 
                                    className="w-full py-10 flex justify-between items-center text-left group"
                                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                >
                                    <span className="text-xl md:text-2xl text-primary font-serif group-hover:text-secondary transition-colors duration-500">
                                        {faq.q}
                                    </span>
                                    <div className={`transition-all duration-500 ${openIndex === index ? 'rotate-180 text-secondary' : 'text-primary/30'}`}>
                                        {openIndex === index ? <Minus size={24} strokeWidth={1} /> : <Plus size={24} strokeWidth={1} />}
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {openIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-10 text-primary/60 font-light leading-[1.8] max-w-2xl text-lg">
                                                {faq.a}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
