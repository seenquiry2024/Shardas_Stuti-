import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, ArrowRight } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-40 bg-white relative overflow-hidden">
            {/* Background Text */}
            <div className="absolute top-10 lg:top-20 left-0 w-full text-[15vw] lg:text-[20vw] font-serif text-primary/[0.02] select-none pointer-events-none whitespace-nowrap leading-none">
                STUTI • SHARADA • STUTI
            </div>

            <div className="max-width px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
                    {/* Info Side */}
                    <div className="lg:col-span-5">
                        <motion.span 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-secondary uppercase tracking-[0.5em] text-[10px] font-bold mb-8 block"
                        >
                            The Heritage Desk
                        </motion.span>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl lg:text-7xl text-primary font-serif mb-10 lg:mb-12 leading-[1.1]"
                        >
                            Connect <br />
                            <span className="font-display italic text-secondary">With Us</span>
                        </motion.h2>
                        
                        <div className="space-y-12">
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="flex items-start gap-8 group"
                            >
                                <div className="text-secondary mt-1">
                                    <MapPin size={24} strokeWidth={1} />
                                </div>
                                <div>
                                    <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-3">Our Atelier</h4>
                                    <p className="text-primary/60 font-light leading-relaxed">
                                        122, MG Road, Heritage District,<br />
                                        Bengaluru, KA 560001, India
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="flex items-start gap-8 group"
                            >
                                <div className="text-secondary mt-1">
                                    <MessageSquare size={24} strokeWidth={1} />
                                </div>
                                <div>
                                    <h4 className="text-primary font-bold uppercase tracking-widest text-xs mb-3">Styling Concierge</h4>
                                    <p className="text-primary/60 font-light mb-2">WhatsApp Assistance:</p>
                                    <p className="text-primary text-lg font-serif italic">+91 96994 99995</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="lg:col-span-7 bg-ivory/50 backdrop-blur-sm p-12 md:p-20 border border-primary/5 shadow-2xl relative overflow-hidden">
                        {/* Decorative Corner */}
                        <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-secondary/20"></div>
                        
                        <form className="space-y-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-4">
                                    <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary/40">Full Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full bg-transparent border-b border-primary/10 py-3 focus:outline-none focus:border-secondary transition-colors font-light placeholder:text-primary/10" />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary/40">Email Address</label>
                                    <input type="email" placeholder="email@example.com" className="w-full bg-transparent border-b border-primary/10 py-3 focus:outline-none focus:border-secondary transition-colors font-light placeholder:text-primary/10" />
                                </div>
                            </div>
                            
                            <div className="space-y-4">
                                <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary/40">Inquiry Essence</label>
                                <select className="w-full bg-transparent border-b border-primary/10 py-3 focus:outline-none focus:border-secondary transition-colors font-light text-primary/60 cursor-pointer appearance-none">
                                    <option>Bridal Masterpiece Consultation</option>
                                    <option>Bespoke Design Inquiry</option>
                                    <option>Private Showroom Viewing</option>
                                    <option>General Concierge</option>
                                </select>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary/40">Your Message</label>
                                <textarea rows="3" placeholder="How may we assist you?" className="w-full bg-transparent border-b border-primary/10 py-3 focus:outline-none focus:border-secondary transition-colors font-light resize-none placeholder:text-primary/10"></textarea>
                            </div>

                            <motion.button 
                                whileHover={{ x: 10 }}
                                className="group flex items-center gap-6 text-primary uppercase tracking-[0.4em] text-[11px] font-bold pt-4"
                            >
                                Submit Inquiry <ArrowRight size={18} strokeWidth={1} className="group-hover:text-secondary transition-colors" />
                            </motion.button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
