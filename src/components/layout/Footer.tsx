import Link from "next/link";
import { UtensilsCrossed, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-savore-charcoal text-savore-off-white pt-20 pb-10 border-t border-savore-gold/20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full border border-savore-gold/50">
                <UtensilsCrossed className="w-5 h-5 text-savore-gold" />
              </div>
              <span className="text-2xl font-serif font-bold text-savore-off-white tracking-wide">
                Savoré
              </span>
            </div>
            <p className="text-savore-off-white/60 leading-relaxed max-w-xs">
              Experience the finest culinary journey where tradition meets modern luxury.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "Twitter" }
              ].map(({ Icon, label }, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={label}
                  className="p-2 border border-white/10 rounded-full hover:border-savore-gold hover:text-savore-gold transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-savore-gold font-serif text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-savore-off-white/70">
              {['Home', 'Our Story', 'Menu', 'Reservations', 'Private Events'].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-savore-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-savore-gold font-serif text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-savore-off-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-savore-gold shrink-0" />
                <span>123 Culinary Avenue,<br />Metropolis, NY 10012</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-savore-gold shrink-0" />
                <span>+1 (212) 555-0123</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-savore-gold shrink-0" />
                <span>reservations@savore.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-savore-gold font-serif text-lg mb-6">Opening Hours</h4>
            <ul className="space-y-4 text-sm text-savore-off-white/70">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Mon - Thu</span>
                <span>5:00 PM - 10:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Fri - Sat</span>
                <span>5:00 PM - 11:00 PM</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Sunday</span>
                <span>11:00 AM - 9:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-savore-off-white/40">
          <p>&copy; {new Date().getFullYear()} Savoré Restaurant. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-savore-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-savore-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
