import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Crown, Users, Music, Star, Calendar, Sparkles } from 'lucide-react';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Crown,
      title: "Celebrity Events",
      description: "Transform milestone celebrations into legendary events with our exclusive party planning services.",
      features: ["Custom themes & decor", "Celebrity coordination", "Luxury venues", "VIP treatment"],
      color: "bg-accent-500"
    },
    {
      icon: Users,
      title: "Fan Meet & Greets",
      description: "Create unforgettable moments between celebrities and their fans with expertly orchestrated events.",
      features: ["VIP experiences", "Professional photography", "Security coordination", "Memorabilia"],
      color: "bg-accent-600"
    },
    {
      icon: Music,
      title: "Song Launch Events",
      description: "Launch new music releases with spectacular events that generate buzz and create lasting memories.",
      features: ["Stage & sound design", "Media coordination", "Guest management", "After-party planning"],
      color: "bg-accent-700"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="services" ref={ref} className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-accent-50 text-accent-700 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 mr-2" />
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            What We <span className="text-gradient">Offer</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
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
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="card h-full">
                {/* Icon */}
                <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-accent-500 rounded-full flex-shrink-0"></div>
                      <span className="text-neutral-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary flex items-center space-x-2 mx-auto group"
          >
            <Calendar className="w-4 h-4" />
            <span>Start Planning Your Event</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 