import { motion } from "framer-motion";
import { Shield, Clock, Award } from "lucide-react";

const stats = [
  { icon: Clock, value: "40+", label: "Years Experience" },
  { icon: Shield, value: "100%", label: "Licensed & Insured" },
  { icon: Award, value: "500+", label: "Projects Completed" },
];

const AboutSection = () => (
  <section id="about" className="py-24 bg-navy text-navy-foreground">
    <div className="container px-4">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-display text-sm tracking-[0.3em] uppercase text-gold mb-3">About Us</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase mb-6">
            Built on Trust &<br />Craftsmanship
          </h2>
          <p className="font-body text-lg text-navy-foreground/80 leading-relaxed mb-6">
            Brunner Marine Construction, LLC is a licensed and insured land-based marine construction company with over 40 years of combined experience. We specialize in building docks, seawalls, and custom waterfront features across the Tampa Bay area and surrounding Florida Gulf Coast communities.
          </p>
          <p className="font-body text-navy-foreground/70 leading-relaxed">
            From residential repairs to large-scale waterfront projects, our team brings the expertise and attention to detail that your property deserves. We work with wood, PVC, and composite materials to deliver structures that are built to last.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-6"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-5 bg-navy-foreground/5 rounded p-6 border border-navy-foreground/10"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded bg-gold/20 flex items-center justify-center">
                <s.icon className="w-7 h-7 text-gold" />
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-gold">{s.value}</p>
                <p className="font-display text-sm tracking-widest uppercase text-navy-foreground/60">{s.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
