"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Users, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ReservationsPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "2",
    name: "",
    email: "",
    phone: "",
    requests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen pt-24 pb-24 bg-savore-off-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-savore-gold font-sans font-bold tracking-[0.2em] uppercase mb-4 block">
              Reservations
            </span>
            <h1 className="text-5xl font-serif font-bold text-savore-charcoal mb-6">
              Book a Table
            </h1>
            <p className="text-savore-charcoal/70 font-light">
              Secure your spot for an unforgettable dining experience.
            </p>
          </div>

          {/* Success Modal/State */}
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-12 text-center shadow-xl border border-savore-gold/10"
            >
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-savore-charcoal mb-4">
                Reservation Confirmed!
              </h2>
              <p className="text-savore-charcoal/70 mb-8">
                Thank you for choosing Savoré, {formData.name}. We have sent a confirmation email to {formData.email}.
              </p>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setStep(1);
                  setFormData({
                    date: "",
                    time: "",
                    guests: "2",
                    name: "",
                    email: "",
                    phone: "",
                    requests: "",
                  });
                }}
                className="px-8 py-3 bg-savore-charcoal text-savore-off-white font-bold uppercase tracking-wide hover:bg-savore-gold hover:text-savore-charcoal transition-colors"
              >
                Make Another Reservation
              </button>
            </motion.div>
          ) : (
            /* Form */
            <div className="bg-white p-8 md:p-12 shadow-xl border border-savore-gold/10">
              <form onSubmit={handleSubmit}>
                {/* Step Indicator */}
                <div className="flex mb-12 border-b border-gray-100 pb-6">
                  <div className={cn("flex items-center gap-2", step === 1 ? "text-savore-gold" : "text-gray-400")}>
                    <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold">1</div>
                    <span className="font-bold uppercase tracking-wide text-sm hidden md:inline">Details</span>
                  </div>
                  <div className="w-12 h-px bg-gray-200 mx-4 self-center" />
                  <div className={cn("flex items-center gap-2", step === 2 ? "text-savore-gold" : "text-gray-400")}>
                    <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold">2</div>
                    <span className="font-bold uppercase tracking-wide text-sm hidden md:inline">Contact Info</span>
                  </div>
                </div>

                {step === 1 ? (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-wide text-savore-charcoal">Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                          <input
                            type="date"
                            required
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-wide text-savore-charcoal">Time</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                          <select
                            required
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors appearance-none bg-white"
                          >
                            <option value="">Select Time</option>
                            <option value="17:00">5:00 PM</option>
                            <option value="17:30">5:30 PM</option>
                            <option value="18:00">6:00 PM</option>
                            <option value="18:30">6:30 PM</option>
                            <option value="19:00">7:00 PM</option>
                            <option value="19:30">7:30 PM</option>
                            <option value="20:00">8:00 PM</option>
                            <option value="20:30">8:30 PM</option>
                            <option value="21:00">9:00 PM</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="guests" className="text-sm font-bold uppercase tracking-wide text-savore-charcoal">Guests</label>
                      <div className="relative">
                        <Users className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <select
                          id="guests"
                          required
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors appearance-none bg-white"
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                            <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                          ))}
                          <option value="large">10+ (Large Group)</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-6">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-full px-8 py-4 bg-savore-charcoal text-savore-off-white font-bold uppercase tracking-wide hover:bg-savore-gold hover:text-savore-charcoal transition-colors"
                      >
                        Continue
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-bold uppercase tracking-wide text-savore-charcoal">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-bold uppercase tracking-wide text-savore-charcoal">Email</label>
                        <input
                          type="email"
                          id="email"
                          required
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-bold uppercase tracking-wide text-savore-charcoal">Phone</label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="w-full px-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="requests" className="text-sm font-bold uppercase tracking-wide text-savore-charcoal">Special Requests (Optional)</label>
                      <textarea
                        id="requests"
                        name="requests"
                        value={formData.requests}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Allergies, occasion, seating preference..."
                        className="w-full px-4 py-3 border border-gray-200 focus:border-savore-gold focus:ring-0 outline-none transition-colors resize-none"
                      />
                    </div>

                    <div className="flex gap-4 pt-6">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="w-1/3 px-8 py-4 border border-savore-charcoal text-savore-charcoal font-bold uppercase tracking-wide hover:bg-gray-50 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-2/3 px-8 py-4 bg-savore-charcoal text-savore-off-white font-bold uppercase tracking-wide hover:bg-savore-gold hover:text-savore-charcoal transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? "Confirming..." : "Confirm Reservation"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
