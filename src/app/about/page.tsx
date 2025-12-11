"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-savore-off-white">
      {/* Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
          alt="Restaurant Interior"
          fill
          className="object-cover"
        />
        <div className="relative z-20 text-center text-white px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="block text-savore-gold font-sans font-bold tracking-[0.2em] uppercase mb-4"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif font-bold"
          >
            A Legacy of Flavor
          </motion.h1>
        </div>
      </section>

      {/* The Story */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <span className="text-savore-gold font-sans font-bold tracking-[0.2em] uppercase mb-4 block">
                Since 1985
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-savore-charcoal mb-8">
                Passion on a Plate
              </h2>
              <div className="space-y-6 text-savore-charcoal/70 font-light text-lg leading-relaxed">
                <p>
                  Savoré began with a simple vision: to create a dining experience that honors tradition while embracing the future of gastronomy. Founded by Chef Marco Rossi, our restaurant has been a cornerstone of the city's culinary scene for over three decades.
                </p>
                <p>
                  Every dish tells a story of heritage, sourced from the finest local producers and transformed through modern techniques. We believe that food is not just sustenance, but an art form that brings people together.
                </p>
                <p>
                  Our commitment to excellence extends beyond the kitchen. From the warm, ambient lighting to the carefully curated wine list, every detail is designed to transport you to a world of refined luxury.
                </p>
              </div>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-12">
                <div className="relative h-64 w-full overflow-hidden rounded-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                    alt="Interior Detail"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="relative h-48 w-full overflow-hidden rounded-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                    alt="Cocktail"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="relative h-48 w-full overflow-hidden rounded-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                    alt="Chef Plating"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="relative h-64 w-full overflow-hidden rounded-sm">
                  <Image
                    src="https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                    alt="Dining Room"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-savore-charcoal text-savore-off-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold text-savore-gold">Sourcing</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                We work directly with local farmers and fishermen to ensure only the freshest, sustainable ingredients reach your plate.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold text-savore-gold">Craftsmanship</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                Our kitchen is a laboratory of flavor, where traditional methods meet avant-garde techniques to create something truly unique.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold text-savore-gold">Hospitality</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                We believe in service that anticipates your needs, creating an atmosphere where you feel both honored and at home.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
