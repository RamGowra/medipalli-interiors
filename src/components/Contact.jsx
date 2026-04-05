import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Residential Estate',
    details: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim()) newErrors.email = "Email Address is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone Number is required";
    if (!formData.details.trim()) newErrors.details = "Project Details are required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Prepare WhatsApp Message
    const text = `Hello Medipalli Interiors,\n\nI would like to consult regarding a new project:\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone}\n*Project Type:* ${formData.type}\n*Details:* ${formData.details}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/919392137247?text=${encodedText}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-secondary-light relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-serif text-primary-dark mb-6">
            Let's Build Your <br />
            <span className="italic text-accent-gold">Heritage Estate.</span>
          </h2>
          <p className="text-primary-dark/70 max-w-xl mx-auto font-light leading-relaxed">
            Every spatial journey begins with a conversation. Share your architectural vision, and our senior partners will reach out to schedule an immersive design consultation.
          </p>
        </motion.div>

        <div className="bg-white p-6 md:p-12 shadow-2xl shadow-primary-dark/5 relative z-10 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-primary-dark/60 mb-2 font-medium">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-secondary-light/50 border ${errors.name ? 'border-red-400' : 'border-primary-dark/10'} p-4 focus:outline-none focus:border-accent-gold transition-colors font-light`}
                    placeholder="Julianne Moore"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1 font-medium flex items-center"><AlertCircle size={12} className="mr-1" />{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-primary-dark/60 mb-2 font-medium">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-secondary-light/50 border ${errors.email ? 'border-red-400' : 'border-primary-dark/10'} p-4 focus:outline-none focus:border-accent-gold transition-colors font-light`}
                    placeholder="julianne@estates.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-medium flex items-center"><AlertCircle size={12} className="mr-1" />{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-primary-dark/60 mb-2 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full bg-secondary-light/50 border ${errors.phone ? 'border-red-400' : 'border-primary-dark/10'} p-4 focus:outline-none focus:border-accent-gold transition-colors font-light`}
                    placeholder="+91 99661 26564"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium flex items-center"><AlertCircle size={12} className="mr-1" />{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-primary-dark/60 mb-2 font-medium">Project Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full bg-secondary-light/50 border border-primary-dark/10 p-4 focus:outline-none focus:border-accent-gold transition-colors font-light appearance-none text-primary-dark/70"
                  >
                    <option>Residential Estate</option>
                    <option>Commercial Space</option>
                    <option>Retail Boutique</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-primary-dark/60 mb-2 font-medium">Project Details</label>
                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows="4"
                  className={`w-full bg-secondary-light/50 border ${errors.details ? 'border-red-400' : 'border-primary-dark/10'} p-4 focus:outline-none focus:border-accent-gold transition-colors font-light resize-none`}
                  placeholder="Describe the scale, location, and aesthetic preferences of your vision..."
                ></textarea>
                {errors.details && <p className="text-red-500 text-xs mt-1 font-medium flex items-center"><AlertCircle size={12} className="mr-1" />{errors.details}</p>}
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="bg-accent-gold hover:bg-accent-gold-hover text-secondary-light px-8 py-4 text-sm tracking-widest uppercase transition-colors duration-300 w-full md:w-auto shadow-md hover:shadow-xl"
              >
                Submit Inquiry &rarr;
              </motion.button>
            </motion.form>

            {/* Map & Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col justify-between"
            >
              <div className="w-full h-64 bg-primary-dark relative mb-10 overflow-hidden flex items-center justify-center border border-primary-dark/10">
                {/* Simulated Map */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="relative z-10"
                >
                  <MapPin className="text-accent-gold w-10 h-10 animate-bounce" />
                </motion.div>
                <div className="absolute bottom-6 left-6 bg-white p-4 shadow-lg z-10 border border-primary-dark/5">
                  <h4 className="font-serif text-primary-dark font-bold text-lg">The Design Studio</h4>
                  <p className="text-xs uppercase tracking-widest text-primary-dark/60 font-light mt-1">Kurnool</p>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-primary-dark/60 mb-3 font-medium">Founder CEO</h4>
                  <p className="font-light text-primary-dark leading-relaxed p-2s">
                    Medipalli HariNathreddy
                  </p>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-primary-dark/60 mb-3 font-medium">Physical Presence</h4>
                  <p className="font-light text-primary-dark leading-relaxed">
                    A Gokulapadu<br />
                    Near Shiavalam Temple<br />
                    Kurnool, Andhra Pradesh 518002
                  </p>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-widest text-primary-dark/60 mb-3 font-medium">Digital Channels</h4>
                  <div className="space-y-3 font-light">
                    <a href="mailto:partners@medipalli.com" className="flex items-center hover:text-accent-gold transition-colors">
                      <Mail size={16} className="mr-3 text-accent-gold" /> harinathreddy134@gmail.com
                    </a>
                    <a href="tel:+919392137247" className="flex items-center hover:text-accent-gold transition-colors">
                      <Phone size={16} className="mr-3 text-accent-gold" /> +91 9392137247
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
