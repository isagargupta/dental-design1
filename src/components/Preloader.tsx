"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        document.body.style.overflow = '';
      }, 1000);
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-900 overflow-hidden"
        >
          {/* Ambient glow */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.2 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] bg-accent-gold rounded-full blur-[180px]"
          />
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.1 }}
            transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
            className="absolute top-1/3 left-1/3 w-[40vh] h-[40vh] bg-blue-400 rounded-full blur-[150px]"
          />

          {/* Logo + Text */}
          <div className="relative flex flex-col items-center gap-8">
            <div className="flex items-center gap-6">
              <motion.div
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                className="w-14 h-14 border border-accent-gold/60 flex items-center justify-center text-accent-gold font-serif font-bold text-3xl z-10 rounded-lg bg-white/5 backdrop-blur-sm shadow-[0_0_30px_rgba(37,99,235,0.15)]"
              >
                L
              </motion.div>

              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                  className="text-white text-5xl md:text-7xl font-serif tracking-[0.15em] uppercase leading-none"
                >
                  Lumina
                </motion.h1>
              </div>
            </div>

            {/* Tagline */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.6 }}
                className="text-brand-400 text-[10px] tracking-[0.4em] uppercase font-medium"
              >
                Cosmetic Dentistry
              </motion.p>
            </div>
          </div>

          {/* Loading bar */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-brand-800/50 overflow-hidden rounded-full">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="w-full h-full bg-gradient-to-r from-accent-gold/50 to-accent-gold rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
