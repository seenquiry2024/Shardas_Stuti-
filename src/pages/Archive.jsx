import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SareeCollectionGrid from '../components/SareeCollectionGrid';

const Archive = () => {
    React.useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, []);

    return (
        <div className="pt-32 min-h-screen">
            <div className="max-width px-6 md:px-12 mb-20">
                <Link 
                    to="/" 
                    className="group inline-flex items-center gap-4 text-primary/40 hover:text-secondary transition-colors mb-12"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform" />
                    <span className="text-[15px] uppercase tracking-[0.4em] font-bold">Back to Legacy</span>
                </Link>
                
                <h1 className="text-5xl md:text-7xl lg:text-8xl text-primary font-serif leading-[0.9] tracking-tighter mb-12">
                    The Full <br />
                    <span className="italic gold-gradient font-display">Archive</span>
                </h1>
                
                <p className="text-primary/60 font-light text-xl leading-relaxed max-w-2xl italic font-serif">
                    Explore every masterpiece from our collection. A complete digital journey through thirty-five years of weaving excellence and artisanal tradition.
                </p>
            </div>

            {/* Reusing the grid component but without limits */}
            <SareeCollectionGrid limit={25} />
        </div>
    );
};

export default Archive;
