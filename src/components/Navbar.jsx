import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Portfolio', 'Services', 'Architects', 'Contact'];

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(targetId);
    if(element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed w-full z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-secondary-light/80 backdrop-blur-xl border-primary-dark/10 py-5 shadow-sm' 
          : 'bg-gradient-to-b from-primary-dark/50 to-transparent border-transparent py-8 text-white'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className={`flex flex-col ${!isScrolled ? 'text-white' : 'text-primary-dark'} transition-colors duration-500`} onClick={(e) => scrollToSection(e, 'body')}>
          <span className="font-serif text-2xl font-bold tracking-tight uppercase">Medipalli</span>
          <span className="text-xs tracking-[0.3em] font-medium uppercase mt-0.5 opacity-80">Interiors</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          <ul className={`flex space-x-10 text-sm uppercase tracking-widest font-medium ${!isScrolled ? 'text-white/90' : 'text-primary-dark'} transition-colors duration-500`}>
            {navLinks.map((link) => (
              <motion.li 
                key={link}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <a 
                  href={`#${link.toLowerCase()}`} 
                  onClick={(e) => scrollToSection(e, `#${link.toLowerCase()}`)}
                  className={`hover:text-accent-gold transition-all duration-300 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[2px] after:bg-accent-gold after:transition-all hover:after:w-full`}
                >
                  {link}
                </a>
              </motion.li>
            ))}
          </ul>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => scrollToSection(e, '#contact')}
            className={`px-8 py-3.5 text-sm tracking-widest uppercase transition-colors duration-300 shadow-md ${
              isScrolled 
                ? 'bg-primary-dark text-secondary-light hover:bg-accent-gold' 
                : 'bg-white text-primary-dark hover:bg-accent-gold hover:text-white'
            }`}
          >
            Consult Now
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden ${!isScrolled ? 'text-white' : 'text-primary-dark'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-secondary-light border-b border-primary-dark/10 shadow-2xl absolute top-full left-0 w-full text-primary-dark"
          >
            <ul className="flex flex-col px-6 py-6 space-y-6 text-sm uppercase tracking-widest">
              {navLinks.map((link, i) => (
                <motion.li 
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <a 
                    href={`#${link.toLowerCase()}`} 
                    onClick={(e) => scrollToSection(e, `#${link.toLowerCase()}`)}
                    className="block py-2 hover:text-accent-gold transition-colors font-medium border-b border-primary-dark/5"
                  >
                    {link}
                  </a>
                </motion.li>
              ))}
              <motion.li
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: navLinks.length * 0.1 }}
                 className="pt-4"
              >
                <button 
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="w-full bg-primary-dark text-secondary-light px-8 py-4 text-sm tracking-widest uppercase hover:bg-accent-gold transition-colors shadow-lg"
                >
                  Consult Now
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
