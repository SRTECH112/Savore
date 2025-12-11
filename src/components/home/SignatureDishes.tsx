"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const dishes = [
  {
    name: "Truffle Risotto",
    description: "Arborio rice, black truffle shavings, parmesan crisp, and wild mushrooms.",
    price: "$32",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
  },
  {
    name: "Pan-Seared Scallops",
    description: "Jumbo scallops, cauliflower purée, crispy pancetta, and lemon butter sauce.",
    price: "$38",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
  },
  {
    name: "Wagyu Beef Tenderloin",
    description: "Grade A5 Wagyu, roasted root vegetables, red wine reduction.",
    price: "$85",
    image: "https://images.unsplash.com/photo-1546241072-48010ad2862c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
  },
];

export function SignatureDishes() {
  return (
    <section className="py-24 bg-savore-off-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-savore-gold font-sans font-bold tracking-[0.2em] uppercase mb-2 block">
            Our Menu
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-savore-charcoal mb-4">
            Signature Dishes
          </h2>
          <div className="w-24 h-1 bg-savore-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative h-80 w-full overflow-hidden mb-6">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
              </div>
              <div className="text-center px-4">
                <div className="flex justify-center items-baseline gap-2 mb-2">
                  <h3 className="text-2xl font-serif font-bold text-savore-charcoal">
                    {dish.name}
                  </h3>
                </div>
                <p className="text-savore-charcoal/70 mb-4 font-light leading-relaxed">
                  {dish.description}
                </p>
                <span className="text-xl font-serif text-savore-gold font-bold">
                  {dish.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-savore-charcoal font-bold uppercase tracking-wide border-b-2 border-savore-gold pb-1 hover:text-savore-gold transition-colors"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
