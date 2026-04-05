import React from 'react';
import { motion } from 'framer-motion';

const Philosophy = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-secondary-light">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-primary-dark/50 mb-6 block">Our Ethos</span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary-dark mb-8 leading-tight">
              The Medipalli <br />Philosophy
            </h2>
            <p className="text-primary-dark/70 mb-10 text-lg font-light leading-relaxed">
              We believe that interior design is not merely the decoration of a space, but the orchestration of light, volume, and material to enhance the daily ritual of living.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 border border-primary-dark/20 flex items-center justify-center rounded-full text-accent-gold font-serif text-xl">
                  &and;
                </div>
                <div>
                  <h4 className="text-xl font-serif mb-2">Structural Integrity</h4>
                  <p className="text-sm font-light text-primary-dark/60 leading-relaxed max-w-sm">
                    Design that respects the core architecture while introducing contemporary layers.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 border border-primary-dark/20 flex items-center justify-center rounded-full text-accent-gold font-serif text-xl">
                  &#8764;
                </div>
                <div>
                  <h4 className="text-xl font-serif mb-2">Curated Textures</h4>
                  <p className="text-sm font-light text-primary-dark/60 leading-relaxed max-w-sm">
                    A sensory approach to materials, from raw stone to hand-woven linens.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="order-1 md:order-2 relative"
          >
            {/* The decorative offset background block */}
            <div className="absolute -inset-4 bg-primary-dark/5 translate-x-4 translate-y-4"></div>
            <img 
              src="/assets/philosophy_img.png" 
              alt="Minimalist Architecture" 
              className="w-full h-auto aspect-square object-cover relative z-10 shadow-xl"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Philosophy;
