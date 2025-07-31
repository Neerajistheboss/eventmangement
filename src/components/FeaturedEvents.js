import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Star, Calendar, MapPin, Users, ArrowLeft, ArrowRight, X } from 'lucide-react';

const FeaturedEvents = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const featuredEvents = [
    {
      id: 1,
      title: "A-List Birthday Extravaganza",
      category: "Birthday Party",
      date: "December 2023",
      location: "Beverly Hills, CA",
      guests: "200+",
      description: "A spectacular 40th birthday celebration featuring live performances, gourmet dining, and exclusive entertainment.",
      images: [
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1513151233558-d860c5398176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      highlights: ["Live Music Performance", "Celebrity Guest List", "Luxury Venue", "Custom Decor"]
    },
    {
      id: 2,
      title: "Global Fan Meet & Greet",
      category: "Fan Event",
      date: "November 2023",
      location: "Los Angeles, CA",
      guests: "500+",
      description: "An intimate fan experience with exclusive meet-and-greet sessions, photo opportunities, and memorabilia signing.",
      images: [
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      highlights: ["VIP Fan Experience", "Professional Photography", "Security Coordination", "Memorabilia Management"]
    },
    {
      id: 3,
      title: "Chart-Topping Album Launch",
      category: "Song Launch",
      date: "October 2023",
      location: "Miami, FL",
      guests: "300+",
      description: "A spectacular album launch event featuring live performances, media coverage, and exclusive after-party celebrations.",
      images: [
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      highlights: ["Live Performance", "Media Coverage", "Stage Design", "After-Party"]
    }
  ];

  const openEventModal = (event) => {
    setSelectedEvent(event);
    setCurrentImageIndex(0);
  };

  const closeEventModal = () => {
    setSelectedEvent(null);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === selectedEvent.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? selectedEvent.images.length - 1 : prev - 1
    );
  };

  return (
    <section id="events" ref={ref} className="section-padding bg-gradient-to-br from-luxury-purple-dark to-luxury-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute top-10 left-10 w-72 h-72 bg-luxury-gold/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-10 right-10 w-96 h-96 bg-luxury-purple/5 rounded-full blur-3xl"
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
            Featured <span className="gold-text-gradient">Events</span>
          </h2>
          <p className="text-xl text-luxury-cream/70 max-w-2xl mx-auto">
            Discover some of our most memorable and spectacular events
          </p>
        </motion.div>

        {/* Events Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {featuredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group cursor-pointer"
              onClick={() => openEventModal(event)}
            >
              <div className="bg-gradient-to-br from-luxury-black to-luxury-purple-dark rounded-2xl overflow-hidden border border-luxury-gold/20 hover:border-luxury-gold/40 transition-all duration-300">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={event.images[0]}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-luxury-gold text-luxury-black px-3 py-1 rounded-full text-sm font-semibold">
                      {event.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-luxury font-bold text-luxury-cream mb-3">
                    {event.title}
                  </h3>
                  <p className="text-luxury-cream/70 mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-luxury-cream/60">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-luxury-cream/60">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-luxury-cream/60">
                      <Users className="w-4 h-4" />
                      <span>{event.guests} guests</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {event.highlights.slice(0, 2).map((highlight, highlightIndex) => (
                      <span
                        key={highlightIndex}
                        className="bg-luxury-gold/10 text-luxury-gold px-2 py-1 rounded text-xs"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Events Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-luxury-gold text-luxury-gold px-8 py-4 rounded-full font-semibold text-lg hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300"
          >
            View All Events
          </motion.button>
        </motion.div>
      </div>

      {/* Event Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeEventModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-luxury-black to-luxury-purple-dark rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-luxury-gold/20 flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-luxury font-bold text-luxury-cream mb-2">
                    {selectedEvent.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-luxury-cream/60">
                    <span className="bg-luxury-gold text-luxury-black px-3 py-1 rounded-full font-semibold">
                      {selectedEvent.category}
                    </span>
                    <span>{selectedEvent.date}</span>
                    <span>{selectedEvent.location}</span>
                  </div>
                </div>
                <button
                  onClick={closeEventModal}
                  className="text-luxury-cream hover:text-luxury-gold transition-colors duration-300"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Image Gallery */}
              <div className="relative h-96">
                <img
                  src={selectedEvent.images[currentImageIndex]}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors duration-300"
                >
                  <ArrowLeft size={20} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors duration-300"
                >
                  <ArrowRight size={20} />
                </button>

                {/* Image Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {selectedEvent.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                        index === currentImageIndex ? 'bg-luxury-gold' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <p className="text-luxury-cream/80 mb-6 leading-relaxed">
                  {selectedEvent.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-luxury-gold font-semibold mb-3">Event Highlights</h4>
                    <ul className="space-y-2">
                      {selectedEvent.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm text-luxury-cream/70">
                          <Star className="w-3 h-3 text-luxury-gold flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-luxury-gold font-semibold mb-3">Event Details</h4>
                    <div className="space-y-2 text-sm text-luxury-cream/70">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{selectedEvent.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{selectedEvent.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>{selectedEvent.guests} guests</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FeaturedEvents; 