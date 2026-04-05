import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="/assets/hero_bg.png" 
          alt="Modern luxury living room" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-dark/40 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 w-full container mx-auto px-6 md:px-12 mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-secondary-light leading-tight mb-6">
            Living <br />
            Architecture.
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-lg md:text-xl text-secondary-light/90 max-w-xl mb-10 font-light"
          >
            Crafting bespoke residential environments that balance structural precision with the warmth of human habitation.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <button 
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-accent-gold hover:bg-accent-gold-hover shadow-lg hover:shadow-xl text-secondary-light px-8 py-4 text-sm tracking-widest uppercase transition-all duration-300 w-fit hover:-translate-y-1"
            >
              Consult Now
            </button>
            <button 
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center text-secondary-light hover:text-accent-gold px-2 py-4 text-sm tracking-widest uppercase transition-colors duration-300 w-fit group"
            >
              View Portfolio 
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 right-10 hidden md:flex items-center space-x-4 text-secondary-light"
      >
        <span className="text-xs uppercase tracking-widest bg-secondary-light/20 px-4 py-2 backdrop-blur-sm shadow border border-secondary-light/10">Scroll To Explore</span>
      </motion.div>
    </section>
  );
};

export default Hero;
