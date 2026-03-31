import { motion } from "framer-motion";
import dockImg from "@/assets/services-dock.jpg";
import seawallImg from "@/assets/services-seawall.jpg";
import customImg from "@/assets/services-custom.jpg";

const services = [
  {
    title: "Dock Building & Repairs",
    desc: "New dock construction, repairs, and redecking using premium wood, PVC, and composite materials built to withstand Florida's toughest conditions.",
    img: dockImg,
  },
  {
    title: "Seawall Construction",
    desc: "Reinforced seawalls and bulkheads engineered for lasting protection against erosion and storm surge damage.",
    img: seawallImg,
  },
  {
    title: "Custom Waterfront Features",
    desc: "Boat lifts, boardwalks, fishing platforms, and custom waterfront structures designed to your exact specifications.",
    img: customImg,
  },
];

const ServicesSection = () => (
  <section id="services" className="py-24 bg-background">
    <div className="container px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="font-display text-sm tracking-[0.3em] uppercase text-gold mb-3">What We Do</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold uppercase text-foreground">
          Our Services
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="group bg-card rounded overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
          >
            <div className="h-56 overflow-hidden">
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                width={800}
                height={600}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold uppercase text-foreground mb-3">{s.title}</h3>
              <p className="font-body text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
