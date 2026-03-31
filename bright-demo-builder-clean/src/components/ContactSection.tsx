import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-24 bg-sand">
    <div className="container px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="font-display text-sm tracking-[0.3em] uppercase text-gold mb-3">Get In Touch</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold uppercase text-foreground">
          Request a Free Quote
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <p className="font-body text-lg text-muted-foreground leading-relaxed">
            Ready to start your waterfront project? Contact us today for a free, no-obligation estimate. We serve the Tampa Bay area and the entire Florida Gulf Coast.
          </p>

          <a href="tel:7274222793" className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded bg-primary flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-display text-sm uppercase tracking-wider text-muted-foreground">Call Us</p>
              <p className="font-display text-xl font-semibold text-foreground group-hover:text-gold transition-colors">(727) 422-2793</p>
            </div>
          </a>

          <a href="mailto:teambrunner3@gmail.com" className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded bg-primary flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-display text-sm uppercase tracking-wider text-muted-foreground">Email Us</p>
              <p className="font-display text-lg font-semibold text-foreground group-hover:text-gold transition-colors">teambrunner3@gmail.com</p>
            </div>
          </a>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded bg-primary flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-display text-sm uppercase tracking-wider text-muted-foreground">Service Area</p>
              <p className="font-display text-lg font-semibold text-foreground">Tampa Bay & Gulf Coast, FL</p>
            </div>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-lg p-8 shadow-lg flex flex-col gap-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded border border-border bg-background font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded border border-border bg-background font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full px-4 py-3 rounded border border-border bg-background font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <textarea
            rows={4}
            placeholder="Tell us about your project..."
            className="w-full px-4 py-3 rounded border border-border bg-background font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
          <button
            type="submit"
            className="w-full bg-gold px-6 py-4 rounded font-display text-sm uppercase tracking-widest text-secondary-foreground hover:brightness-110 transition font-semibold"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </div>
  </section>
);

export default ContactSection;
