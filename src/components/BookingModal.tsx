"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, CheckCircle2, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useBooking } from "./BookingContext";

const treatments = [
  "Porcelain Veneers",
  "All-on-4 Implants",
  "Digital Orthodontics",
  "Smile Makeover",
  "General Consultation",
];

const dates = ["Tomorrow", "In 3 Days", "Next Week", "Flexible"];
const times = ["Morning", "Afternoon", "Evening"];

export default function BookingModal() {
  const { isBookingOpen, closeBooking } = useBooking();
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    treatment: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
  });

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);
  const resetAndClose = () => {
    closeBooking();
    setTimeout(() => {
      setStep(1);
      setSelection({
        treatment: "",
        date: "",
        time: "",
        name: "",
        email: "",
        phone: "",
      });
    }, 500);
  };

  return (
    <AnimatePresence>
      {isBookingOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center font-sans">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBooking}
            className="absolute inset-0 bg-brand-900/30 backdrop-blur-lg"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl mx-2 sm:mx-4 bg-white shadow-[0_32px_80px_rgba(0,0,0,0.12)] flex flex-col md:flex-row overflow-hidden border border-brand-100/60 max-h-[95vh] sm:max-h-[90vh] rounded-2xl"
          >
            {/* Left Branding Side */}
            <div className="hidden md:flex md:w-2/5 p-12 bg-brand-900 text-white relative overflow-hidden flex-col justify-between rounded-l-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold rounded-full blur-[120px] opacity-[0.12] -translate-y-1/2 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400 rounded-full blur-[100px] opacity-[0.06] translate-y-1/3 -translate-x-1/3" />

              <div className="relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-accent-gold/20 to-accent-gold/5 border border-accent-gold/20 flex items-center justify-center mb-12 backdrop-blur-sm rounded-xl">
                  <span className="font-serif text-2xl text-accent-gold font-semibold">L</span>
                </div>
                <h2 className="text-3xl font-serif leading-tight mb-4 text-white tracking-[-0.02em]">
                  Curate Your <br /><i className="text-accent-gold not-italic">Aesthetic.</i>
                </h2>
                <p className="text-brand-400 font-light text-sm leading-relaxed mb-4">
                  Schedule a private consultation with our master clinicians to begin your smile transformation journey.
                </p>
              </div>

              {/* Progress */}
              <div className="relative z-10 space-y-4">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className={`flex items-center gap-4 transition-all duration-300 ${step >= s ? 'opacity-100' : 'opacity-25'}`}>
                    <div className={`w-7 h-7 rounded-full border flex items-center justify-center text-[10px] font-semibold transition-all ${step === s ? 'border-accent-gold text-accent-gold bg-accent-gold/10 shadow-[0_0_12px_rgba(37,99,235,0.15)]' : step > s ? 'border-emerald-400/50 text-emerald-400 bg-emerald-400/10' : 'border-white/20 text-white/40'}`}>
                      {step > s ? <CheckCircle2 className="w-3.5 h-3.5" /> : s}
                    </div>
                    <span className="text-xs tracking-[0.15em] uppercase font-medium">
                      {s === 1 ? 'Treatment' : s === 2 ? 'Schedule' : s === 3 ? 'Details' : 'Confirm'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Form Side */}
            <div className="w-full md:w-3/5 p-5 sm:p-8 md:p-12 relative flex flex-col min-h-[400px] sm:min-h-[500px] overflow-y-auto bg-white">
              <button
                onClick={closeBooking}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-brand-400 hover:text-brand-900 hover:bg-brand-100 transition-all z-20"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Mobile progress */}
              <div className="flex gap-2 md:hidden mb-6">
                {[1, 2, 3, 4].map((s) => (
                  <div
                    key={s}
                    className={`h-1 flex-1 transition-all duration-500 rounded-full ${
                      step >= s ? 'bg-accent-gold' : 'bg-brand-100'
                    }`}
                  />
                ))}
              </div>

              <div className="flex-1 mt-2 sm:mt-8">
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-2xl font-serif text-brand-900 mb-2 tracking-[-0.01em]">Select Treatment</h3>
                        <p className="text-brand-400 text-sm font-light">What are you looking to achieve with us?</p>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 mt-8">
                        {treatments.map((t) => (
                          <button
                            key={t}
                            onClick={() => setSelection({...selection, treatment: t})}
                            className={`p-4 border text-left flex justify-between items-center transition-all duration-200 rounded-xl ${
                              selection.treatment === t
                                ? 'border-accent-gold/40 bg-accent-light/50 text-brand-900 shadow-[0_4px_16px_rgba(37,99,235,0.06)]'
                                : 'border-brand-200/60 text-brand-600 hover:border-brand-300 hover:bg-brand-50/50'
                            }`}
                          >
                            <span className="text-sm font-medium">{t}</span>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${selection.treatment === t ? 'border-accent-gold' : 'border-brand-200'}`}>
                              {selection.treatment === t && <div className="w-2.5 h-2.5 rounded-full bg-accent-gold" />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <div>
                        <h3 className="text-2xl font-serif text-brand-900 mb-2 tracking-[-0.01em]">Preferred Timeline</h3>
                        <p className="text-brand-400 text-sm font-light mb-6">When would you like to visit us?</p>
                        <div className="grid grid-cols-2 gap-2.5">
                          {dates.map((d) => (
                            <button
                              key={d}
                              onClick={() => setSelection({...selection, date: d})}
                              className={`p-4 border flex flex-col gap-2 items-start transition-all duration-200 rounded-xl ${
                                selection.date === d
                                  ? 'border-accent-gold/40 bg-accent-light/50 text-brand-900 shadow-[0_4px_16px_rgba(37,99,235,0.06)]'
                                  : 'border-brand-200/60 text-brand-600 hover:border-brand-300 hover:bg-brand-50/50'
                              }`}
                            >
                              <Calendar className={`w-4 h-4 ${selection.date === d ? 'text-accent-gold' : 'text-brand-300'}`} />
                              <span className="text-sm font-medium">{d}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6 border-t border-brand-100/60">
                        <p className="text-brand-400 text-sm font-light mb-5">Preferred Time of Day</p>
                        <div className="grid grid-cols-3 gap-2.5">
                          {times.map((t) => (
                            <button
                              key={t}
                              onClick={() => setSelection({...selection, time: t})}
                              className={`p-3.5 border text-center transition-all duration-200 rounded-xl ${
                                selection.time === t
                                  ? 'border-accent-gold/40 bg-accent-light/50 text-brand-900 shadow-[0_4px_16px_rgba(37,99,235,0.06)]'
                                  : 'border-brand-200/60 text-brand-600 hover:border-brand-300 hover:bg-brand-50/50'
                              }`}
                            >
                              <span className="text-xs font-medium uppercase tracking-[0.12em]">{t}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-2xl font-serif text-brand-900 mb-2 tracking-[-0.01em]">Your Details</h3>
                        <p className="text-brand-400 text-sm font-light">How should we address our correspondence?</p>
                      </div>

                      <div className="space-y-4 mt-8">
                        <div>
                          <label className="block text-[10px] tracking-[0.18em] uppercase font-semibold text-brand-600 mb-2.5">Full Name</label>
                          <input
                            type="text"
                            value={selection.name}
                            onChange={(e) => setSelection({...selection, name: e.target.value})}
                            className="w-full bg-brand-50/50 border border-brand-200/60 focus:border-accent-gold/40 focus:ring-2 focus:ring-accent-gold/10 focus:outline-none px-4 py-3.5 text-sm text-brand-900 placeholder:text-brand-300 transition-all rounded-xl"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] tracking-[0.18em] uppercase font-semibold text-brand-600 mb-2.5">Email Address</label>
                          <input
                            type="email"
                            value={selection.email}
                            onChange={(e) => setSelection({...selection, email: e.target.value})}
                            className="w-full bg-brand-50/50 border border-brand-200/60 focus:border-accent-gold/40 focus:ring-2 focus:ring-accent-gold/10 focus:outline-none px-4 py-3.5 text-sm text-brand-900 placeholder:text-brand-300 transition-all rounded-xl"
                            placeholder="john@example.com"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] tracking-[0.18em] uppercase font-semibold text-brand-600 mb-2.5">Phone Number</label>
                          <input
                            type="tel"
                            value={selection.phone}
                            onChange={(e) => setSelection({...selection, phone: e.target.value})}
                            className="w-full bg-brand-50/50 border border-brand-200/60 focus:border-accent-gold/40 focus:ring-2 focus:ring-accent-gold/10 focus:outline-none px-4 py-3.5 text-sm text-brand-900 placeholder:text-brand-300 transition-all rounded-xl"
                            placeholder="+1 234 567 8900"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center py-12"
                    >
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200/50 flex items-center justify-center mb-8 relative shadow-[0_8px_24px_rgba(16,185,129,0.1)]">
                        <div className="absolute inset-0 rounded-2xl border border-emerald-300/30 animate-ping opacity-[0.2]" />
                        <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                      </div>
                      <h3 className="text-3xl font-serif text-brand-900 mb-4 tracking-[-0.02em]">Request Received</h3>
                      <p className="text-brand-500 text-sm font-light max-w-sm mb-8 leading-relaxed">
                        Thank you, {selection.name || "Guest"}. Our concierge team will contact you shortly to confirm your {selection.treatment || "Consultation"} appointment for {selection.date || "soon"}.
                      </p>
                      <button
                        onClick={resetAndClose}
                        className="px-10 py-4 bg-brand-900 text-white text-xs tracking-[0.15em] uppercase font-semibold hover:bg-accent-gold transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.08)] rounded-xl"
                      >
                        Return to Site
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Nav Buttons */}
              {step < 4 && (
                <div className="flex justify-between items-center mt-8 sm:mt-12 pt-5 sm:pt-6 border-t border-brand-100/60">
                  {step > 1 ? (
                    <button
                      onClick={handleBack}
                      className="text-xs uppercase tracking-[0.12em] font-semibold text-brand-400 hover:text-brand-900 transition-colors"
                    >
                      Back
                    </button>
                  ) : <div />}

                  <button
                    onClick={handleNext}
                    disabled={
                      (step === 1 && !selection.treatment) ||
                      (step === 2 && (!selection.date || !selection.time)) ||
                      (step === 3 && (!selection.name || !selection.email || !selection.phone))
                    }
                    className="flex items-center justify-center min-w-[140px] gap-3 px-6 py-3.5 sm:px-8 sm:py-4 bg-brand-900 text-white text-xs tracking-[0.12em] uppercase font-semibold hover:bg-accent-gold disabled:opacity-40 disabled:bg-brand-200 disabled:text-brand-400 disabled:cursor-not-allowed transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.2)] disabled:shadow-none group rounded-xl"
                  >
                    <span>{step === 3 ? "Submit Request" : "Continue"}</span>
                    {step < 3 && <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />}
                  </button>
                </div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
