import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-dock.jpg";

const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background image */}
    <img
      src={heroImg}
      alt="Stunning wooden dock at golden hour sunset"
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/80" />

    <div className="relative container text-center px-4">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-display text-sm md:text-base tracking-[0.3em] uppercase text-gold mb-4"
      >
        Licensed &amp; Insured · 40+ Years Experience
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="font-display text-4xl sm:text-5xl md:text-7xl font-bold uppercase leading-tight text-primary-foreground mb-6"
      >
        Custom Waterfront
        <br />
        <span className="text-gold">Construction</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="font-body text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10"
      >
        Dock building, repairs, redecks, seawalls, and custom waterfront features using wood, PVC, and composite materials.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 bg-gold px-8 py-4 rounded font-display text-sm uppercase tracking-widest text-secondary-foreground hover:brightness-110 transition"
        >
          Get a Free Quote
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href="#services"
          className="inline-flex items-center justify-center gap-2 border-2 border-primary-foreground/30 px-8 py-4 rounded font-display text-sm uppercase tracking-widest text-primary-foreground hover:bg-primary-foreground/10 transition"
        >
          Our Services
        </a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
