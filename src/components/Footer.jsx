import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-secondary-light py-12 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0">
        
        <div className="text-center md:text-left">
          <a href="#" className="flex flex-col mb-4">
            <span className="font-serif text-2xl font-bold tracking-tight uppercase">Medipalli</span>
            <span className="text-xs tracking-[0.3em] font-medium uppercase mt-0.5 text-accent-gold">Interiors</span>
          </a>
          <p className="text-xs font-light text-white/50 max-w-xs">
            Curating architectural excellence across premium residences and commercial landscapes since 2014.
          </p>
        </div>

        <div className="flex gap-16 text-center md:text-left">
          <div>
            <h4 className="text-xs uppercase tracking-widest font-medium mb-4 text-white/50">Follow Our Journey</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#" className="hover:text-accent-gold transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors">Pinterest</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-medium mb-4 text-white/50">Engagement</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><a href="#contact" className="hover:text-accent-gold transition-colors">Consult an Architect</a></li>
            </ul>
            <p className="text-xs font-light text-white/30 mt-8">
              &copy; 2024 Medipalli Interiors. All rights reserved.
            </p>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
