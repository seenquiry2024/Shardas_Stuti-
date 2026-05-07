import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Instagram, ArrowUpRight } from 'lucide-react';
import { BRAND_LOGO } from '../constants/images';

const Contact = () => {
    return (
        <section id="contact" className="py-32 bg-white relative overflow-hidden">
            {/* Background Architectural Grid */}
            <div className="absolute inset-0 bg-architectural-grid opacity-[0.03] pointer-events-none" />
            
            {/* Artistic Watermark */}
            <div className="absolute -top-20 -left-20 w-[60vw] opacity-[0.015] pointer-events-none select-none rotate-12">
                <img src={BRAND_LOGO} alt="" className="w-full h-auto" />
            </div>
            
            <div className="max-width relative z-10 px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-stretch">
                    
                    {/* Left: Contact Info & Poetic Narrative */}
                    <div className="lg:col-span-6 flex flex-col justify-center space-y-16">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-secondary uppercase tracking-[0.8em] text-[15px] font-bold mb-10 block">An invitation to visit</span>
                            <h2 className="text-3xl md:text-5xl text-primary font-serif leading-tight mb-8">
                                Where Tradition <span className="italic font-display gold-gradient">Meets You</span>
                            </h2>
                            <p className="text-primary/50 font-light text-xl leading-relaxed font-serif italic max-w-lg">
                                "Our doors are always open to those who seek the stories woven into every thread. Come, experience the drape of legacy in person."
                            </p>
                        </motion.div>

                        <div className="space-y-10">
                            <div className="flex gap-8 group cursor-default">
                                <div className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-secondary group-hover:border-secondary transition-all duration-500">
                                    <MapPin size={20} strokeWidth={1} className="text-primary group-hover:text-white transition-colors" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-secondary uppercase tracking-widest text-[13px] font-bold mb-3">Address</h4>
                                    <p className="text-primary font-serif text-xl leading-relaxed">
                                        Shardas Stuti, Esteem Plaza,<br />
                                        13th Cross Rd, Sadashiva Nagar,<br />
                                        Bengaluru, Karnataka 560080
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-8 group cursor-default">
                                <div className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-secondary group-hover:border-secondary transition-all duration-500">
                                    <Phone size={20} strokeWidth={1} className="text-primary group-hover:text-white transition-colors" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-secondary uppercase tracking-widest text-[13px] font-bold mb-3">Connect</h4>
                                    <p className="text-primary font-serif text-xl">+91 91084 42728</p>
                                </div>
                            </div>

                            <div className="flex gap-8 group cursor-default">
                                <div className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-secondary group-hover:border-secondary transition-all duration-500">
                                    <Clock size={20} strokeWidth={1} className="text-primary group-hover:text-white transition-colors" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-secondary uppercase tracking-widest text-[13px] font-bold mb-3">Hours</h4>
                                    <p className="text-primary font-serif text-xl">Mon–Sun: 10:30 AM – 9:00 PM</p>
                                </div>
                            </div>
                        </div>

                        <motion.a 
                            href="https://www.instagram.com/shardasstuti/"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02 }}
                            className="inline-flex items-center gap-4 text-primary uppercase tracking-[0.5em] text-[13px] font-bold group border-b border-primary/10 pb-4 w-fit"
                        >
                            <Instagram size={20} strokeWidth={1} className="text-secondary" /> 
                            Join the Community 
                            <ArrowUpRight size={16} strokeWidth={1} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </motion.a>
                    </div>

                    {/* Right: Immersive Map Composition */}
                    <div className="lg:col-span-6 relative h-[500px]">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5 }}
                            className="w-full h-full relative group"
                        >
                            {/* Frame Accent */}
                            <div className="absolute -inset-6 border border-secondary/10 pointer-events-none group-hover:border-secondary/20 transition-colors duration-1000" />
                            
                            {/* Map Container */}
                            <a 
                                href="https://maps.app.goo.gl/qjSkwsH52LVDmufw5"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full h-full rounded-sm overflow-hidden shadow-[0_50px_100px_-20px_rgba(74,4,4,0.15)] bg-ivory group"
                            >
                                <div className="absolute inset-0 z-10 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                                <iframe 
                                    title="Shardas Stuti Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.276461413813!2d77.5804571!3d13.0180295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16518177372d%3A0x6b0003057e937d3d!2sShardas%20Stuti!5e0!3m2!1sen!2sin!4v1714476600000!5m2!1sen!2sin"
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 0, pointerEvents: 'none', filter: 'grayscale(100%) invert(8%) contrast(1.1) brightness(0.95)' }} 
                                    allowFullScreen="" 
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="transition-all duration-[2s] group-hover:grayscale-0 group-hover:invert-0 group-hover:brightness-100"
                                />
                                
                                {/* Click to Expand Prompt */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 luxury-glass px-8 py-4 rounded-full pointer-events-none">
                                    <span className="text-white text-[10px] uppercase tracking-[0.3em] font-bold flex items-center gap-2">
                                        View Live Map <ArrowUpRight size={14} />
                                    </span>
                                </div>
                            </a>

                            {/* Floating "Get Directions" Card */}
                            <motion.a 
                                href="https://maps.app.goo.gl/qjSkwsH52LVDmufw5"
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="absolute bottom-6 right-6 lg:bottom-12 lg:right-12 luxury-glass px-10 py-8 flex items-center gap-8 group cursor-pointer pointer-events-auto border border-white/10 backdrop-blur-2xl shadow-2xl"
                            >
                                <div className="text-right">
                                    <p className="text-[10px] uppercase tracking-[0.5em] text-white/40 mb-2 font-bold">Directions to</p>
                                    <p className="text-white font-serif text-2xl lg:text-3xl italic">Shardas Stuti</p>
                                </div>
                                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-lg shadow-secondary/20">
                                    <ArrowUpRight size={24} className="text-primary" strokeWidth={1.5} />
                                </div>
                            </motion.a>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
