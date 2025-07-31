import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../config/emailjs';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
     

      // EmailJS configuration - matching your template variables
      const templateParams = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || 'Not provided',
        eventType: formData.eventType || 'Not specified',
        eventDate: formData.eventDate || 'Not specified',
        guestCount: formData.guestCount || 'Not specified',
        message: formData.message || 'No additional details provided',
        title: `${formData.eventType || 'Event'} Event Inquiry`, // For the subject line
        time: new Date().toLocaleString() // For the timestamp in the template
      };

      // Log the parameters being sent for debugging
      console.log('EmailJS Template Parameters:', templateParams);

      // Send email using EmailJS
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form after showing success message
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          eventType: '',
          eventDate: '',
          guestCount: '',
          message: ''
        });
      }, 3000);
      
    } catch (error) {
      console.error('Email sending failed:', error);
      setIsSubmitting(false);
      alert('Failed to send message. Please try again or contact us directly.');
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "hello@luxuryevents.com",
      description: "Get in touch for inquiries"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+1 (555) 123-4567",
      description: "Speak with our team"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "Beverly Hills, CA",
      description: "Schedule a consultation"
    }
  ];

  return (
    <section id="contact" ref={ref} className="section-padding bg-gradient-to-br from-luxury-purple-dark to-luxury-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-20 w-80 h-80 bg-luxury-gold/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-luxury-purple/5 rounded-full blur-3xl"
        />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-8 h-8 text-luxury-gold mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-luxury font-bold text-luxury-cream mb-4">
            Get in <span className="gold-text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-luxury-cream/70 max-w-2xl mx-auto">
            Ready to create your next extraordinary event? Let's start planning together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-luxury font-bold text-luxury-cream mb-8">
              Let's Create Something Extraordinary
            </h3>
            <p className="text-luxury-cream/70 mb-8 leading-relaxed">
              Our team of luxury event specialists is ready to transform your vision into reality. 
              From intimate gatherings to grand celebrations, we handle every detail with precision and style.
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-luxury-gold to-luxury-gold-dark rounded-xl flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-luxury-black" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-luxury-cream mb-1">
                      {info.title}
                    </h4>
                    <p className="text-luxury-gold font-medium mb-1">
                      {info.details}
                    </p>
                    <p className="text-luxury-cream/60 text-sm">
                      {info.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 p-6 bg-gradient-to-br from-luxury-black to-luxury-purple-dark rounded-2xl border border-luxury-gold/20"
            >
              <h4 className="text-lg font-semibold text-luxury-cream mb-3">
                Why Choose Luxury Events?
              </h4>
              <ul className="space-y-2 text-sm text-luxury-cream/70">
                <li>• Exclusive access to premium venues</li>
                <li>• Celebrity-grade security and privacy</li>
                <li>• Custom design and theming</li>
                <li>• 24/7 dedicated event coordination</li>
                <li>• Post-event support and follow-up</li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gradient-to-br from-luxury-black to-luxury-purple-dark rounded-2xl p-8 border border-luxury-gold/20"
          >
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-luxury-cream font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-luxury-black/50 border border-luxury-gold/20 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-luxury-cream font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-luxury-black/50 border border-luxury-gold/20 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-luxury-cream font-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-luxury-black/50 border border-luxury-gold/20 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div>
                    <label htmlFor="eventType" className="block text-luxury-cream font-medium mb-2">
                      Event Type *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-luxury-black/50 border border-luxury-gold/20 rounded-lg text-luxury-cream focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                    >
                      <option value="">Select event type</option>
                      <option value="birthday">Birthday Party</option>
                      <option value="meet-greet">Fan Meet & Greet</option>
                      <option value="song-launch">Song Launch</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="eventDate" className="block text-luxury-cream font-medium mb-2">
                      Event Date
                    </label>
                    <input
                      type="date"
                      id="eventDate"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-luxury-black/50 border border-luxury-gold/20 rounded-lg text-luxury-cream focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="guestCount" className="block text-luxury-cream font-medium mb-2">
                      Expected Guests
                    </label>
                    <input
                      type="number"
                      id="guestCount"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-luxury-black/50 border border-luxury-gold/20 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                      placeholder="Number of guests"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-luxury-cream font-medium mb-2">
                    Event Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-luxury-black/50 border border-luxury-gold/20 rounded-lg text-luxury-cream placeholder-luxury-cream/50 focus:border-luxury-gold focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Tell us about your event vision, requirements, and any special requests..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-luxury-gold text-luxury-black py-4 rounded-lg font-semibold text-lg hover:bg-luxury-gold-light transition-colors duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="w-16 h-16 text-luxury-gold mx-auto mb-4" />
                <h3 className="text-2xl font-luxury font-bold text-luxury-cream mb-2">
                  Message Sent Successfully!
                </h3>
                <p className="text-luxury-cream/70">
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 