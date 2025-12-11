"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "James Wilson",
    role: "Food Critic",
    content: "The most exquisite dining experience I've had in years. The attention to detail in every dish is simply remarkable.",
    rating: 5,
  },
  {
    name: "Sarah Jenkins",
    role: "Regular Guest",
    content: "Savoré never ceases to amaze. The ambiance, the service, and the food come together to create magic.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Chef de Cuisine",
    content: "A masterclass in modern gastronomy. Truly inspiring flavors and presentation.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-savore-charcoal text-savore-off-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-savore-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-savore-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-savore-gold font-sans font-bold tracking-[0.2em] uppercase mb-2 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            What Our Guests Say
          </h2>
          <div className="w-24 h-1 bg-savore-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 p-8 backdrop-blur-sm border border-white/10 relative"
            >
              <Quote className="absolute top-4 right-4 w-10 h-10 text-savore-gold/20" />
              <div className="flex gap-1 mb-6 text-savore-gold">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-lg italic mb-8 font-light leading-relaxed text-gray-300">
                "{testimonial.content}"
              </p>
              <div>
                <h4 className="font-serif font-bold text-xl text-savore-gold">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-gray-400 uppercase tracking-wider">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
