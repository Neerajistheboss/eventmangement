import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Award-Winning Actress",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      quote: "EventMangement transformed my 40th birthday into an unforgettable celebration. Every detail was perfect, from the venue selection to the entertainment. It was truly a night to remember.",
      rating: 5,
      event: "40th Birthday Party"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Chart-Topping Artist",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      quote: "The album launch event they organized for me was absolutely spectacular. The media coverage, the stage design, and the overall experience exceeded all my expectations.",
      rating: 5,
      event: "Album Launch Event"
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Fashion Icon & Influencer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      quote: "Their attention to detail is unmatched. The fan meet-and-greet they organized was seamless, professional, and created magical moments for everyone involved.",
      rating: 5,
      event: "Fan Meet & Greet"
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Film Director",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      quote: "I've worked with many event organizers, but EventMangement stands in a league of their own. Their creativity and execution are simply outstanding.",
      rating: 5,
      event: "Film Premiere Party"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  return (
    <section id="testimonials" ref={ref} className="section-padding bg-white">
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
            Client Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Hear from our clients about their extraordinary experiences
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            {/* Main Testimonial */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="card p-8 md:p-12"
              >
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                  {/* Image */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <img
                        src={testimonials[currentTestimonial].image}
                        alt={testimonials[currentTestimonial].name}
                        className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-accent-100"
                      />
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center">
                        <Quote className="w-3 h-3 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center lg:text-left">
                    {/* Quote */}
                    <blockquote className="text-lg md:text-xl text-neutral-700 mb-6 leading-relaxed">
                      "{testimonials[currentTestimonial].quote}"
                    </blockquote>

                    {/* Rating */}
                    <div className="flex justify-center lg:justify-start items-center space-x-1 mb-4">
                      {[...Array(testimonials[currentTestimonial].rating)].map((_, index) => (
                        <Star key={index} className="w-4 h-4 text-accent-500 fill-current" />
                      ))}
                    </div>

                    {/* Client Info */}
                    <div className="mb-4">
                      <h4 className="text-xl font-bold text-neutral-900">
                        {testimonials[currentTestimonial].name}
                      </h4>
                      <p className="text-accent-600 font-medium">
                        {testimonials[currentTestimonial].role}
                      </p>
                      <p className="text-neutral-500 text-sm">
                        {testimonials[currentTestimonial].event}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-neutral-50 text-neutral-600 p-3 rounded-full transition-colors duration-200 shadow-lg border border-neutral-200"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-neutral-50 text-neutral-600 p-3 rounded-full transition-colors duration-200 shadow-lg border border-neutral-200"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Testimonial Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentTestimonial
                    ? 'bg-accent-500 scale-125'
                    : 'bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-neutral-200"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-accent-600 mb-2">100%</div>
            <div className="text-neutral-600 text-sm">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent-600 mb-2">500+</div>
            <div className="text-neutral-600 text-sm">Events Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent-600 mb-2">5.0</div>
            <div className="text-neutral-600 text-sm">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent-600 mb-2">50+</div>
            <div className="text-neutral-600 text-sm">Happy Clients</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials; 