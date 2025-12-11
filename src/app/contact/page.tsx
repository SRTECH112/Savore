"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 pb-24 bg-savore-off-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-savore-gold font-sans font-bold tracking-[0.2em] uppercase mb-4 block">
            Get in Touch
          </span>
          <h1 className="text-5xl font-serif font-bold text-savore-charcoal mb-6">
            Contact Us
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Info Section */}
          <div className="w-full lg:w-1/2 space-y-12">
            <div>
              <h2 className="text-2xl font-serif font-bold text-savore-charcoal mb-6">
                Visit Savoré
              </h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-savore-gold/10 rounded-full shrink-0">
                    <MapPin className="w-6 h-6 text-savore-gold" />
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-wide text-sm mb-1 text-savore-charcoal">Location</h3>
                    <p className="text-savore-charcoal/70 leading-relaxed">
                      123 Culinary Avenue<br />
                      Metropolis, NY 10012<br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-savore-gold/10 rounded-full shrink-0">
                    <Clock className="w-6 h-6 text-savore-gold" />
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-wide text-sm mb-1 text-savore-charcoal">Opening Hours</h3>
                    <div className="grid grid-cols-2 gap-x-8 text-savore-charcoal/70">
                      <div>
                        <p className="font-semibold text-savore-charcoal text-xs uppercase mb-1">Dinner</p>
                        <p>Mon-Thu: 5pm - 10pm</p>
                        <p>Fri-Sat: 5pm - 11pm</p>
                        <p>Sun: 5pm - 9:30pm</p>
                      </div>
                      <div>
                        <p className="font-semibold text-savore-charcoal text-xs uppercase mb-1">Brunch</p>
                        <p>Sat-Sun: 11am - 2:30pm</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-savore-gold/10 rounded-full shrink-0">
                    <Phone className="w-6 h-6 text-savore-gold" />
                  </div>
                  <div>
                    <h3 className="font-bold uppercase tracking-wide text-sm mb-1 text-savore-charcoal">Contact</h3>
                    <p className="text-savore-charcoal/70">
                      +1 (212) 555-0123<br />
                      reservations@savore.com<br />
                      events@savore.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-64 w-full rounded-sm overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
               {/* Placeholder for map - in a real project, embed Google Maps */}
               <Image
                 src="https://images.unsplash.com/photo-1577086281272-cccebbb63944?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                 alt="Map location"
                 fill
                 className="object-cover"
               />
               <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                 <span className="text-white font-bold uppercase tracking-widest border-2 border-white px-6 py-2">View on Map</span>
               </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white p-8 md:p-12 shadow-xl border border-savore-gold/10">
              <h2 className="text-2xl font-serif font-bold text-savore-charcoal mb-6">
                Send us a Message
              </h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="text-sm font-bold uppercase tracking-wide text-savore-charcoal block mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-bold uppercase tracking-wide text-savore-charcoal block mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-bold uppercase tracking-wide text-savore-charcoal block mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-savore-charcoal text-savore-off-white font-bold uppercase tracking-wide hover:bg-savore-gold hover:text-savore-charcoal transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
