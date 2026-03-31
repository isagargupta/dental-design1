"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Play, Quote, Award, Users, Shield, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import AIChatWidget from "@/components/AIChatWidget";
import MagneticButton from "@/components/MagneticButton";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useBooking } from "@/components/BookingContext";

export default function Home() {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const { scrollY } = useScroll();
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const heroY = useTransform(scrollY, [0, 1000], [0, 250]);
  const scrollOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <main className="min-h-screen bg-professional-grid relative font-sans text-brand-900 overflow-hidden">
      <Navbar />

      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative w-full h-[100svh] min-h-[800px] flex items-center justify-center overflow-hidden bg-brand-50">
        {/* Full Background Image */}
        <motion.div
          style={heroLoaded ? { y: heroY, opacity: scrollOpacity } : undefined}
          className="absolute inset-0 z-0"
        >
          <motion.img
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=2560&q=80"
            alt="Luxury Dental Clinic"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-900/10 via-transparent to-brand-900/5 pointer-events-none" />
        </motion.div>

        {/* Central Glass Card */}
        <div className="relative z-10 max-w-4xl w-full mx-5 sm:mx-6 lg:mx-12 bg-white/92 backdrop-blur-2xl backdrop-saturate-[1.8] border border-white/80 p-10 sm:p-16 lg:p-20 shadow-[0_40px_80px_rgba(0,0,0,0.08),0_2px_4px_rgba(0,0,0,0.04)] flex flex-col items-center text-center rounded-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 2.1, ease: "easeOut" }}
            className="inline-flex items-center gap-3 bg-accent-light/60 border border-accent-gold/15 px-5 py-2.5 text-[10px] tracking-[0.2em] uppercase font-semibold text-accent-gold mb-8 rounded-full"
          >
            <div className="w-1.5 h-1.5 bg-accent-gold rounded-full animate-pulse" />
            <span>{t.hero.badge}</span>
          </motion.div>

          <div className="overflow-hidden py-2 mb-6 w-full">
            <motion.h1
              initial={{ opacity: 0, y: "150%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 2.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-7xl xl:text-[4.5rem] font-serif leading-[1.08] tracking-[-0.02em] text-brand-900"
            >
              {t.hero.title1} <br />
              <i className="text-accent-gold font-serif not-italic">{t.hero.title2}</i>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.5, ease: "easeOut" }}
            className="text-lg text-brand-500 max-w-2xl mx-auto leading-relaxed font-light mb-10"
          >
            {t.hero.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.7, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-center justify-center w-full"
          >
            <MagneticButton>
              <button
                onClick={openBooking}
                className="px-10 py-4.5 bg-brand-900 text-white text-[10px] tracking-[0.18em] uppercase font-semibold hover:bg-accent-gold transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_32px_rgba(37,99,235,0.25)] flex items-center justify-center gap-4 w-full sm:w-auto rounded-xl"
              >
                <span>{t.hero.btn1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </MagneticButton>

            <MagneticButton>
              <button className="px-10 py-4.5 text-[10px] tracking-[0.18em] uppercase font-semibold text-brand-700 hover:text-accent-gold transition-all duration-300 flex items-center justify-center gap-3 border border-brand-200 hover:border-accent-gold/30 bg-white hover:bg-accent-light/30 w-full sm:w-auto rounded-xl">
                <div className="w-9 h-9 rounded-full bg-brand-50 border border-brand-200 flex items-center justify-center transition-colors">
                  <Play className="w-3 h-3 fill-brand-700 text-brand-700" />
                </div>
                {t.hero.btn2}
              </button>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Floating Review Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 3.5, duration: 0.8 }}
          className="absolute bottom-10 left-10 lg:bottom-16 lg:left-16 z-20 bg-white/90 backdrop-blur-xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white/80 max-w-[260px] hidden md:block rounded-2xl animate-float"
        >
          <div className="flex gap-1 text-amber-400 mb-3">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
          </div>
          <p className="font-serif italic text-base text-brand-900 leading-snug">&ldquo;{t.hero.review}&rdquo;</p>
          <div className="mt-4 pt-4 border-t border-brand-100">
            <p className="text-[10px] tracking-[0.15em] uppercase font-semibold text-brand-400">Vogue Magazine</p>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          MARQUEE TRUST STRIP
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-7 border-y border-brand-100/60 bg-brand-50/50 relative overflow-hidden flex items-center">
        <div className="absolute left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10" />
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 22 }}
          className="flex whitespace-nowrap gap-10 sm:gap-16 lg:gap-32 items-center text-brand-300 font-serif text-lg sm:text-2xl tracking-[0.15em] uppercase w-max"
        >
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex gap-16 lg:gap-32 items-center">
              <span>Forbes</span>
              <span className="text-accent-gold/30 text-sm">&#9670;</span>
              <span>GQ</span>
              <span className="text-accent-gold/30 text-sm">&#9670;</span>
              <span>Vogue</span>
              <span className="text-accent-gold/30 text-sm">&#9670;</span>
              <span>Vanity Fair</span>
              <span className="text-accent-gold/30 text-sm">&#9670;</span>
              <span>Harper&apos;s Bazaar</span>
              <span className="text-accent-gold/30 text-sm">&#9670;</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SERVICES SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section id="treatments" className="py-24 lg:py-0 bg-white relative border-b border-brand-100/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 relative z-10 pt-16 lg:pt-32 mb-16 lg:mb-24">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1.5px] bg-gradient-to-r from-transparent to-accent-gold/60 rounded-full" />
              <h2 className="text-accent-gold font-semibold tracking-[0.2em] text-[10px] uppercase">{t.services.badge}</h2>
              <div className="w-12 h-[1.5px] bg-gradient-to-l from-transparent to-accent-gold/60 rounded-full" />
            </div>
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-brand-900 leading-tight mb-6 tracking-[-0.02em]" dangerouslySetInnerHTML={{ __html: t.services.title }} />
            <p className="text-brand-500 font-light leading-relaxed text-lg max-w-2xl">
              {t.services.desc}
            </p>
          </div>
        </div>

        <div className="flex flex-col w-full">
          {[t.services.s1, t.services.s2, t.services.s3].map((service: any, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-stretch border-t border-brand-100/60 group`}
            >
              {/* Image Side */}
              <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-[650px] overflow-hidden">
                <img
                  src={index === 0 ? "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1600&q=80" : index === 1 ? "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80" : "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80"}
                  alt={service.title}
                  className="w-full h-full absolute inset-0 object-cover scale-100 group-hover:scale-105 transition-transform duration-[1.2s] ease-[0.16,1,0.3,1]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>

              {/* Text Side */}
              <div className="lg:w-1/2 flex items-center bg-brand-50/50 lg:group-hover:bg-white transition-colors duration-700">
                <div className="p-10 sm:p-16 lg:p-24 max-w-2xl mx-auto lg:mx-0">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-accent-gold mb-8 block pb-3 w-fit flex items-center gap-3">
                    <span className="w-8 h-[1.5px] bg-accent-gold/40 rounded-full" />
                    0{index + 1} / {t.services.badge}
                  </span>
                  <div className="flex gap-2 mb-8 flex-wrap">
                    {service.tags.map((tag: string) => (
                      <span key={tag} className="text-[9px] tracking-[0.12em] uppercase border border-brand-200/80 px-3 py-1.5 text-brand-500 font-medium bg-white rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-brand-900 mb-6 tracking-[-0.02em] leading-[1.1]">{service.title}</h4>
                  <p className="text-brand-500 leading-[1.75] text-base sm:text-lg mb-12 font-light">
                    {service.desc}
                  </p>
                  <Link href="#" className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] font-semibold text-brand-700 group-hover:text-accent-gold transition-colors pb-2 w-fit">
                    <div className="w-11 h-11 rounded-full border border-brand-200 group-hover:border-accent-gold group-hover:bg-accent-light flex items-center justify-center transition-all duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                    {t.services.discover}
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          EXPERIENCE SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section id="experience" className="py-24 lg:py-32 bg-brand-50/60 text-brand-900 relative border-b border-brand-100/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 relative z-10">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 lg:mb-24">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1.5px] bg-gradient-to-r from-transparent to-accent-gold/60 rounded-full" />
              <h2 className="text-accent-gold font-semibold tracking-[0.2em] text-[10px] uppercase">{t.experience.badge}</h2>
              <div className="w-12 h-[1.5px] bg-gradient-to-l from-transparent to-accent-gold/60 rounded-full" />
            </div>
            <h3 className="text-4xl sm:text-5xl lg:text-7xl font-serif leading-[1.08] mb-10 text-brand-900 tracking-[-0.02em]">
              {t.experience.title1} <br /> <i className="text-accent-gold not-italic">{t.experience.title2}</i>
            </h3>
            <MagneticButton>
              <button
                onClick={openBooking}
                className="px-10 py-4 bg-white border border-brand-200 text-brand-700 text-[10px] tracking-[0.18em] uppercase font-semibold hover:border-accent-gold/30 hover:text-accent-gold hover:shadow-[0_8px_24px_rgba(37,99,235,0.08)] transition-all duration-300 rounded-xl"
              >
                {t.experience.btn}
              </button>
            </MagneticButton>
          </div>

          <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
            {[
              { ...t.experience.f1, icon: <Sparkles className="w-5 h-5" /> },
              { ...t.experience.f2, icon: <Award className="w-5 h-5" /> },
              { ...t.experience.f3, icon: <Shield className="w-5 h-5" /> },
              { title: "Elite Comfort Suites", desc: "Our private patient suites feature bespoke acoustics, ultra-plush seating, and seamless digital entertainment to ensure maximum relaxation during your treatment.", icon: <Users className="w-5 h-5" /> }
            ].map((feature: any, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-10 sm:p-12 lg:p-16 group relative hover:shadow-[0_20px_60px_rgba(0,0,0,0.05)] transition-all duration-500 border border-brand-100/60 rounded-2xl overflow-hidden"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent-gold to-blue-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />

                <div className="w-14 h-14 bg-accent-light/60 border border-accent-gold/10 flex items-center justify-center mb-8 group-hover:bg-accent-gold group-hover:text-white text-accent-gold transition-all duration-500 rounded-xl">
                  {feature.icon}
                </div>
                <h4 className="text-2xl lg:text-3xl font-serif mb-5 tracking-[-0.01em] text-brand-900 group-hover:text-accent-gold transition-colors duration-300">{feature.title}</h4>
                <p className="text-brand-500 font-light leading-[1.75] text-base lg:text-lg max-w-lg">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          STATS SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-brand-900 text-white relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-gold rounded-full blur-[200px] opacity-[0.06] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-400 rounded-full blur-[150px] opacity-[0.04] -translate-x-1/3 translate-y-1/3" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 relative z-10">
            {[
              { value: "15", suffix: "+", label: "Years of Excellence" },
              { value: "12", suffix: "k", label: "Smiles Transformed" },
              { value: "99", suffix: "%", label: "Patient Satisfaction" },
              { value: "24", suffix: "/7", label: "Hour Concierge Care" },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-start group hover:bg-white/[0.03] transition-all duration-500 border-r border-b border-white/[0.06] last:border-r-0"
              >
                <div className="flex items-start mb-4">
                  <span className="text-6xl sm:text-7xl lg:text-[5.5rem] font-serif leading-[0.8] tracking-tighter group-hover:text-accent-gold transition-colors duration-500">{stat.value}</span>
                  <span className="text-2xl sm:text-3xl font-serif text-accent-gold/80 ml-1 leading-none">{stat.suffix}</span>
                </div>
                <p className="text-[10px] tracking-[0.2em] uppercase font-semibold text-brand-400 group-hover:text-brand-300 transition-colors duration-500 lg:max-w-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          GALLERY SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section id="gallery" className="py-24 lg:py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col md:flex-row justify-between items-end gap-10"
          >
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1.5px] bg-gradient-to-r from-transparent to-accent-gold/60 rounded-full" />
                <h2 className="text-accent-gold font-semibold tracking-[0.2em] text-[10px] uppercase">Clinical Results</h2>
              </div>
              <h3 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-brand-900 leading-[1.08] mb-6 tracking-[-0.02em]">
                Artistry in <br /><i className="text-accent-gold not-italic">Motion.</i>
              </h3>
            </div>
            <p className="text-brand-500 font-light leading-relaxed max-w-sm pb-3">
              Every transformation tells a story. Explore the precision behind our patients&apos; journeys to their most confident aesthetic.
            </p>
          </motion.div>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1.5 px-1.5">
          {[
            { src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80", treatment: "Veneers", caption: "10 ultra-thin porcelain veneers" },
            { src: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80", treatment: "Implants", caption: "Complete arch restoration" },
            { src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80", treatment: "Invisalign", caption: "18-month AI-guided alignment" },
            { src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80", treatment: "Makeover", caption: "Multi-disciplinary aesthetic case" },
            { src: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=1200&q=80", treatment: "Bonding", caption: "Minimalist composite restoration" },
            { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80", treatment: "Contouring", caption: "Laser-assisted gum reshaping" },
          ].map((item, idx) => (
            <motion.div
              key={item.treatment + idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: (idx % 3) * 0.15, ease: "easeOut" }}
              className="group relative overflow-hidden aspect-square rounded-xl"
            >
              <img
                src={item.src}
                alt={item.treatment}
                className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-[1.5s] ease-[0.16,1,0.3,1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-brand-900/20 to-transparent group-hover:from-brand-900/40 group-hover:via-transparent transition-all duration-700" />

              <div className="absolute top-0 left-0 w-full p-6 md:p-8 flex justify-between items-start z-10">
                <span className="text-[10px] tracking-[0.18em] uppercase font-semibold text-white/90 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full">{item.treatment}</span>
                <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-white/20 transition-all duration-300">
                  <ArrowRight className="w-4 h-4 text-white group-hover:-rotate-45 transition-transform duration-500" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100 z-10">
                <p className="text-white text-xl font-serif italic">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 lg:py-32 bg-brand-50/40 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-gold rounded-full blur-[250px] opacity-[0.03]" />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-20"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-8 sm:w-12 h-[1.5px] bg-gradient-to-r from-transparent to-accent-gold/60 rounded-full" />
              <h2 className="text-accent-gold font-semibold tracking-[0.2em] text-[10px] uppercase">Testimonials</h2>
              <div className="w-8 sm:w-12 h-[1.5px] bg-gradient-to-l from-transparent to-accent-gold/60 rounded-full" />
            </div>
            <h3 className="text-3xl sm:text-4xl lg:text-6xl font-serif text-brand-900 leading-tight tracking-[-0.02em]">
              Words From <i className="text-accent-gold not-italic">Our Patients.</i>
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[
              { name: "Victoria A.", role: "Fashion Executive", text: "The level of care and artistry at Lumina is beyond anything I've experienced. My veneers look completely natural — people genuinely think it's my real smile.", stars: 5 },
              { name: "Dr. James L.", role: "Surgeon", text: "As a medical professional, I appreciate precision. The team used 3D imaging to show me the exact outcome before starting. The results exceeded the simulation.", stars: 5 },
              { name: "Sophie M.", role: "Interior Designer", text: "From the private suites to the follow-up care, every detail was considered. It felt less like a dental visit and more like a luxury wellness experience.", stars: 5 },
              { name: "Marcus T.", role: "CEO, Tech Startup", text: "I flew in from Singapore specifically for Lumina. The All-on-4 procedure gave me a completely new smile in one visit. Life-changing is an understatement.", stars: 5 },
              { name: "Elena R.", role: "Concert Pianist", text: "I was nervous about veneers affecting my natural appearance. The ceramists matched the translucency perfectly. Nobody can tell — and that's the highest compliment.", stars: 5 },
              { name: "David K.", role: "Portfolio Manager", text: "The Invisalign treatment was planned entirely digitally. I could see every stage of movement before committing. Absolutely flawless process from start to finish.", stars: 5 },
            ].map((testimonial, idx) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: (idx % 3) * 0.12, ease: "easeOut" }}
                className="group bg-white border border-brand-100/60 p-7 sm:p-8 lg:p-10 hover:border-accent-gold/20 hover:shadow-[0_16px_48px_rgba(0,0,0,0.06)] transition-all duration-500 flex flex-col relative rounded-2xl overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent-gold to-blue-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />

                <Quote className="w-8 h-8 text-brand-100 mb-6 rotate-180 group-hover:text-accent-gold/20 transition-colors duration-500" />

                <p className="text-brand-600 leading-[1.75] text-sm font-light flex-1 mb-8">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <div className="pt-6 border-t border-brand-100/60 flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-light to-accent-muted flex items-center justify-center text-accent-gold font-serif text-lg font-semibold rounded-full">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brand-900 tracking-wide">{testimonial.name}</p>
                    <p className="text-[10px] tracking-[0.15em] uppercase text-brand-400 font-semibold">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="bg-brand-900 py-24 lg:py-32 relative">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-[0.04] mix-blend-luminosity" />
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent-gold rounded-full blur-[200px] opacity-15 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-400 rounded-full blur-[180px] opacity-[0.06] translate-x-1/3 translate-y-1/3" />

          <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-12 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-accent-gold/20 to-accent-gold/5 border border-accent-gold/20 mx-auto flex items-center justify-center mb-10 backdrop-blur-sm rounded-2xl">
                <span className="font-serif text-3xl text-accent-gold">L</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-serif text-white leading-tight mb-5 sm:mb-6 tracking-[-0.02em]">
                Begin Your <i className="text-accent-gold not-italic">Transformation.</i>
              </h2>
              <p className="text-brand-300 font-light leading-relaxed text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-12">
                Your journey to a flawless smile begins with a single conversation. Book a private consultation with our master clinicians today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <MagneticButton>
                  <button
                    onClick={openBooking}
                    className="px-8 py-4 sm:px-12 sm:py-4.5 bg-accent-gold text-white text-[10px] tracking-[0.18em] uppercase font-semibold hover:bg-white hover:text-brand-900 transition-all duration-300 shadow-[0_8px_24px_rgba(37,99,235,0.3)] hover:shadow-[0_12px_36px_rgba(37,99,235,0.15)] flex items-center justify-center gap-4 w-full sm:w-auto rounded-xl"
                  >
                    <span>Schedule Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </MagneticButton>
                <MagneticButton>
                  <a href="tel:1300764537" className="px-8 py-4 sm:px-12 sm:py-4.5 border border-white/15 text-white text-[10px] tracking-[0.18em] uppercase font-semibold hover:border-accent-gold/40 hover:text-accent-gold hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-3 w-full sm:w-auto rounded-xl">
                    Call 1300 SMILES
                  </a>
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════════════════════ */}
      <footer className="bg-brand-900 text-white relative overflow-hidden pt-16 sm:pt-24 lg:pt-32 pb-10 sm:pb-12 border-t border-white/[0.06]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent-gold rounded-full blur-[250px] opacity-[0.06] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400 rounded-full blur-[200px] opacity-[0.03] -translate-x-1/2 translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-8 mb-16 sm:mb-24">

            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-accent-gold to-blue-600 flex items-center justify-center text-white font-serif font-bold text-xl rounded-lg">L</div>
                <div className="flex flex-col">
                  <span className="text-lg font-serif tracking-[0.2em] uppercase leading-none text-white font-semibold">Lumina</span>
                  <span className="text-[9px] tracking-[0.25em] text-accent-gold/80 uppercase font-medium mt-0.5">Dental</span>
                </div>
              </div>
              <p className="text-brand-400 font-light leading-relaxed text-sm mb-8">
                The pinnacle of cosmetic dentistry. We combine advanced AI technology, luxury comfort, and elite clinical expertise to craft your perfect smile.
              </p>
              <MagneticButton>
                <button
                  onClick={openBooking}
                  className="px-7 py-3 bg-accent-gold/10 border border-accent-gold/25 text-accent-gold text-[10px] tracking-[0.18em] uppercase font-semibold hover:bg-accent-gold hover:text-white transition-all duration-300 rounded-lg"
                >
                  {t.footer.btn}
                </button>
              </MagneticButton>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-serif text-lg mb-6 tracking-wide">Explore</h4>
              <ul className="space-y-3.5">
                {['Home', 'Our Philosophy', 'Smile Gallery', 'Clinical Team', 'Patient Experience'].map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-brand-400 hover:text-white transition-all text-sm font-light hover:translate-x-1.5 duration-300 block">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Treatments */}
            <div>
              <h4 className="text-white font-serif text-lg mb-6 tracking-wide">Treatments</h4>
              <ul className="space-y-3.5">
                {['Porcelain Veneers', 'All-on-4 Implants', 'Digital Orthodontics', 'Smile Makeovers', 'Teeth Whitening'].map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-brand-400 hover:text-white transition-all text-sm font-light hover:translate-x-1.5 duration-300 block">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-serif text-lg mb-6 tracking-wide">Contact</h4>
              <ul className="space-y-5 text-brand-400 text-sm font-light">
                <li className="flex flex-col gap-1.5">
                  <span className="text-[10px] tracking-[0.12em] text-accent-gold/80 uppercase font-semibold">Location</span>
                  <span>450 Prestige Boulevard</span>
                  <span>Sydney CBD, NSW 2000</span>
                </li>
                <li className="flex flex-col gap-1.5">
                  <span className="text-[10px] tracking-[0.12em] text-accent-gold/80 uppercase font-semibold">Direct Line</span>
                  <a href="tel:1300SMILES" className="hover:text-white transition-colors">1300 SMILES (764 537)</a>
                </li>
                <li className="flex flex-col gap-1.5">
                  <span className="text-[10px] tracking-[0.12em] text-accent-gold/80 uppercase font-semibold">Email</span>
                  <a href="mailto:concierge@luminadental.com.au" className="hover:text-white transition-colors">concierge@luminadental.com.au</a>
                </li>
              </ul>
            </div>

          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12" />

          {/* Large Typography */}
          <div className="w-full flex justify-center mb-8 overflow-hidden">
            <h1 className="text-[15vw] font-serif leading-[0.8] tracking-tighter text-brand-800/60 font-bold select-none text-center">LUMINA</h1>
          </div>

          <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-[0.15em] uppercase text-brand-500 font-semibold">
            <p>{t.footer.rights}</p>
            <div className="flex gap-8 pointer-events-auto">
              <Link href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors duration-300">Terms of Service</Link>
            </div>
          </div>

        </div>
      </footer>

      <AIChatWidget />
    </main>
  );
}
