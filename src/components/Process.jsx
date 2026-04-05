import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Compass, Hammer, Star } from 'lucide-react';

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Deep dive into your lifestyle, aspirations, and the unique constraints of your site.",
    icon: Compass
  },
  {
    num: "02",
    title: "Design",
    desc: "Translating vision into 3D visualizations, material boards, and detailed blueprints.",
    icon: Layout
  },
  {
    num: "03",
    title: "Execution",
    desc: "Project management with our trusted network of master craftsmen and architects.",
    icon: Hammer
  },
  {
    num: "04",
    title: "Unveiling",
    desc: "The final transformation where your architectural dream becomes a tangible reality.",
    icon: Star
  }
];

const Process = () => {
  return (
    <section className="py-24 md:py-32 bg-secondary-light/50 border-t border-primary-dark/5">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end mb-20 md:mb-24"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-primary-dark/50 mb-4 block">Workflow</span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary-dark">Our Process</h2>
          </div>
          <p className="text-sm text-primary-dark/60 max-w-xs text-left md:text-right mt-6 md:mt-0 font-light border-l border-primary-dark/20 pl-6">
            A meticulous four-step journey from initial conceptualization to the final architectural reveal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  whileHover: { duration: 0.3 }
                }}
                className="bg-white p-8 border border-primary-dark/5 rounded-none shadow-sm hover:shadow-2xl hover:border-accent-gold/30 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Decorative background element on hover */}
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none transform translate-x-4 -translate-y-4">
                  <Icon size={120} />
                </div>

                <div className="flex justify-between items-start mb-12">
                  <div className="p-3 bg-secondary-light rounded-sm text-primary-dark group-hover:bg-accent-gold group-hover:text-white transition-colors duration-300">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className="text-4xl font-serif text-primary-dark/10 group-hover:text-accent-gold/20 transition-colors duration-300 font-bold">
                    {step.num}
                  </span>
                </div>
                
                <h3 className="text-xl font-serif mb-4 text-primary-dark relative z-10">{step.title}</h3>
                <p className="text-sm font-light text-primary-dark/60 leading-relaxed relative z-10">
                  {step.desc}
                </p>
                
                {/* Bottom highlight bar */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-transparent group-hover:bg-accent-gold transition-colors duration-300"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
