"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function FeaturedChef() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[600px] w-full"
            >
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                alt="Chef Preparing Dish"
                fill
                className="object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 border-4 border-savore-gold z-[-1] hidden md:block" />
            </motion.div>
          </div>
          
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="text-savore-gold font-sans font-bold tracking-[0.2em] uppercase mb-4 block">
                Meet The Chef
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-savore-charcoal mb-8">
                Alessandro Romano
              </h2>
              <p className="text-lg text-savore-charcoal/70 mb-6 font-light leading-relaxed">
                With over 20 years of experience in Michelin-starred kitchens across Europe, Chef Alessandro brings a unique perspective to modern dining. His philosophy revolves around respecting ingredients while pushing the boundaries of traditional flavor combinations.
              </p>
              <p className="text-lg text-savore-charcoal/70 mb-8 font-light leading-relaxed">
                "Cooking is not just about sustenance; it's an emotional experience that should linger in your memory long after the last bite."
              </p>
              
              <Link
                href="/about"
                className="px-8 py-4 bg-savore-charcoal text-savore-off-white font-bold uppercase tracking-wide hover:bg-savore-gold hover:text-savore-charcoal transition-all duration-300"
              >
                Read Full Bio
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
