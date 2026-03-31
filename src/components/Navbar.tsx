"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/translations";
import { useBooking } from "@/components/BookingContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { openBooking } = useBooking();
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [langMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: t.nav.treatments, href: "#treatments" },
    { name: t.nav.experience, href: "#experience" },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'de', label: 'Deutsch' },
    { code: 'pl', label: 'Polski' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-2xl backdrop-saturate-[1.8] py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.05),0_8px_24px_rgba(0,0,0,0.04)] border-b border-brand-100/60"
            : "bg-transparent py-5 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-accent-gold to-blue-700 flex items-center justify-center text-white font-serif font-bold text-xl group-hover:shadow-[0_4px_20px_rgba(37,99,235,0.3)] transition-all duration-500 rounded-lg">
              L
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-serif tracking-[0.2em] uppercase leading-none text-brand-900 font-semibold">
                Lumina
              </span>
              <span className="text-[9px] tracking-[0.25em] text-accent-gold uppercase font-semibold mt-0.5">
                {t.nav.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.18em] font-semibold text-brand-500 hover:text-brand-900 transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-accent-gold after:rounded-full hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA / Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-500 hover:text-brand-900 transition-colors px-3 py-2 rounded-lg hover:bg-brand-50"
              >
                <span className="w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center text-[9px] font-bold text-brand-600">{language.toUpperCase()}</span>
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full right-0 mt-3 w-36 bg-white/90 backdrop-blur-xl border border-brand-100 shadow-[0_12px_40px_rgba(0,0,0,0.08)] py-1.5 flex flex-col z-50 rounded-xl overflow-hidden"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={`text-left px-4 py-2.5 text-[10px] uppercase tracking-[0.15em] font-semibold transition-all ${
                          language === lang.code ? 'text-accent-gold bg-accent-light' : 'text-brand-600 hover:bg-brand-50 hover:text-brand-900'
                        }`}
                      >
                        {lang.code} &mdash; {lang.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={openBooking}
              className="bg-brand-900 text-white px-7 py-2.5 text-[10px] uppercase tracking-[0.18em] font-semibold hover:bg-accent-gold transition-all duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.25)] rounded-lg relative overflow-hidden group"
            >
              <span className="relative z-10">{t.nav.book}</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2.5 text-brand-900 hover:text-accent-gold transition-colors rounded-lg hover:bg-brand-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-[64px] z-40 bg-white/95 backdrop-blur-2xl border-b border-brand-100 shadow-[0_12px_40px_rgba(0,0,0,0.06)] lg:hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={handleNavClick}
                  className="text-sm uppercase tracking-[0.15em] font-semibold text-brand-600 hover:text-brand-900 transition-colors py-3 border-b border-brand-100/60"
                >
                  {link.name}
                </Link>
              ))}

              {/* Language switcher in mobile */}
              <div className="flex gap-2 pt-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                    }}
                    className={`text-[10px] uppercase tracking-[0.15em] font-semibold px-4 py-2.5 border transition-all rounded-lg ${
                      language === lang.code
                        ? 'text-accent-gold border-accent-gold/30 bg-accent-light'
                        : 'text-brand-500 border-brand-200 hover:border-accent-gold/30 hover:text-accent-gold'
                    }`}
                  >
                    {lang.code}
                  </button>
                ))}
              </div>

              <button
                onClick={() => { openBooking(); setMobileMenuOpen(false); }}
                className="mt-2 w-full bg-brand-900 text-white py-4 text-xs uppercase tracking-[0.15em] font-semibold hover:bg-accent-gold transition-colors rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.1)]"
              >
                {t.nav.book}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
