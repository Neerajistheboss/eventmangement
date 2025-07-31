import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Crown, Users, Music, Star, Sparkles, Calendar } from 'lucide-react';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Crown,
      title: "Celebrity Birthday Parties",
      description: "Transform milestone celebrations into legendary events with our exclusive birthday party planning services. From intimate gatherings to grand celebrations.",
      features: ["Custom themes & decor", "Celebrity guest coordination", "Luxury venue selection", "Red carpet treatment"],
      color: "from-luxury-gold to-luxury-gold-dark"
    },
    {
      icon: Users,
      title: "Fan Meet & Greets",
      description: "Create unforgettable moments between celebrities and their fans with our expertly orchestrated meet-and-greet events.",
      features: ["VIP fan experiences", "Professional photography", "Security coordination", "Memorabilia management"],
      color: "from-luxury-purple to-luxury-purple-dark"
    },
    {
      icon: Music,
      title: "Song Launch Events",
      description: "Launch new music releases with spectacular events that generate buzz and create lasting memories for artists and audiences.",
      features: ["Stage & sound design", "Media coordination", "Guest list management", "After-party planning"],
      color: "from-luxury-purple-light to-luxury-gold"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="services" ref={ref} className="section-padding bg-luxury-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-64 h-64 bg-luxury-gold/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-80 h-80 bg-luxury-purple/5 rounded-full blur-3xl"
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
            Our <span className="gold-text-gradient">Services</span>
          </h2>
          <p className="text-xl text-luxury-cream/70 max-w-2xl mx-auto">
            We specialize in creating extraordinary experiences that leave lasting impressions
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative bg-gradient-to-br from-luxury-black to-luxury-purple-dark p-8 rounded-2xl border border-luxury-gold/20 hover:border-luxury-gold/40 transition-all duration-300 h-full">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-luxury-black" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-luxury font-bold text-luxury-cream mb-4">
                  {service.title}
                </h3>
                <p className="text-luxury-cream/70 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Star className="w-4 h-4 text-luxury-gold flex-shrink-0" />
                      <span className="text-luxury-cream/80 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="bg-luxury-gold text-luxury-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-luxury-gold-light transition-all duration-300 flex items-center space-x-2 mx-auto group"
          >
            <Calendar className="w-5 h-5" />
            <span>Start Planning Your Event</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 