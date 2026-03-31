import { Anchor } from "lucide-react";

const Footer = () => (
  <footer className="bg-navy py-10">
    <div className="container px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Anchor className="w-5 h-5 text-gold" />
          <span className="font-display text-sm uppercase tracking-widest text-navy-foreground">
            Brunner Marine Construction, LLC
          </span>
        </div>
        <p className="font-body text-sm text-navy-foreground/50">
          © {new Date().getFullYear()} Brunner Marine Construction, LLC. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
