"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { menuCategories, menuItems } from "@/data/menu";
import { cn } from "@/lib/utils";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("appetizers");

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <div className="pt-24 pb-24 min-h-screen bg-savore-off-white">
      {/* Header */}
      <div className="container mx-auto px-6 mb-16 text-center">
        <span className="text-savore-gold font-sans font-bold tracking-[0.2em] uppercase mb-4 block">
          Culinary Delights
        </span>
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-savore-charcoal mb-6">
          Our Menu
        </h1>
        <p className="max-w-2xl mx-auto text-savore-charcoal/70 font-light leading-relaxed">
          Explore our seasonally inspired menu, where each dish is a masterpiece crafted with passion and the finest ingredients.
        </p>
      </div>

      {/* Category Navigation */}
      <div className="container mx-auto px-6 mb-16">
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 border-b border-savore-gold/20 pb-6">
          {menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "text-lg font-serif font-bold transition-colors duration-300 relative px-2 py-1",
                activeCategory === category.id
                  ? "text-savore-gold"
                  : "text-savore-charcoal/60 hover:text-savore-charcoal"
              )}
            >
              {category.name}
              {activeCategory === category.id && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute -bottom-[25px] left-0 right-0 h-1 bg-savore-gold"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="container mx-auto px-6">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="group flex gap-6 items-start"
              >
                {/* Image (Mobile hidden, desktop visible) */}
                <div className="hidden sm:block w-32 h-32 relative shrink-0 overflow-hidden rounded-sm">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="grow">
                  <div className="flex justify-between items-baseline border-b border-dotted border-savore-charcoal/20 pb-2 mb-3">
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-savore-charcoal group-hover:text-savore-gold transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-xl font-serif font-bold text-savore-gold ml-4">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-savore-charcoal/70 font-light leading-relaxed mb-3">
                    {item.description}
                  </p>
                  <div className="flex gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-wider font-bold text-savore-charcoal/40 border border-savore-charcoal/10 px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
