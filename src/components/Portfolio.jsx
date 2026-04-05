import React from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';

const portfolios = [
  {
    title: "Living Room",
    desc: "Social spaces designed for connection. We blend bespoke furniture with light-filled architecture to create the heart of the home.",
    img: "/assets/living_room.png",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    title: "Modular Kitchen",
    desc: "Where culinary art meets ergonomic precision. Smart storage, premium finishes, and seamless workflows.",
    img: "/assets/modular_kitchen.png",
    colSpan: "col-span-1",
  },
  {
    title: "Bedroom",
    desc: "Sanctuaries of rest. We utilize soft textures, acoustic layering, and intimate lighting to foster tranquility.",
    img: "/assets/bedroom.png",
    colSpan: "col-span-1",
  },
  {
    title: "Office Design",
    desc: "Inspiring productivity. Professional environments that balance corporate rigor with the comfort of a curated workspace.",
    img: "/assets/office_design.png", // NOTE: may be missing due to quota, will fallback gracefully
    colSpan: "col-span-1 md:col-span-2",
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-10 md:mb-0"
          >
            <h2 className="text-5xl md:text-7xl font-serif text-primary-dark mb-4 group">
              Our Design <br/>
              <span className="italic text-accent-gold selection:bg-accent-gold selection:text-white">Philosophy</span>
            </h2>
            <p className="text-primary-dark/70 max-w-md font-light leading-relaxed">
              At Medipalli Interiors, we don't just design rooms; we curate experiences. Each service is tailored to the rhythm of your lifestyle, blending architectural precision with the warmth of home.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:text-right"
          >
             <span className="text-xs uppercase tracking-[0.3em] font-medium text-primary-dark/50 block mb-2">Est. 2014</span>
             <h4 className="text-2xl font-serif">Curated Excellence</h4>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-16">
          {portfolios.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`${item.colSpan} group cursor-pointer`}
            >
              <div className="overflow-hidden mb-6 bg-secondary-light/50 relative">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback for missing images
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback box shown if image is missing */}
                <div className="absolute inset-0 hidden items-center justify-center bg-primary-dark/5 text-primary-dark/30 flex-col gap-4">
                  <ImageIcon size={48} strokeWidth={1} />
                  <span className="text-sm font-serif tracking-widest uppercase">Image Unavailable</span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-serif mb-2 text-primary-dark transition-colors group-hover:text-accent-gold">{item.title}</h3>
                  <p className="text-sm font-light text-primary-dark/60 leading-relaxed max-w-md">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;
