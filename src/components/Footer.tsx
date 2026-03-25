import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-display text-3xl font-semibold text-primary mb-4">Sop Connective</h3>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              Connecting Heritage, Timeless Broths, Singkawang Legends. A fine-dining destination reimagining
              the legendary Sop Iga Mak Garang.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Navigate</h4>
            <div className="flex flex-col gap-2">
              {[
                { to: "/", label: "Home" },
                { to: "/heritage", label: "Our Heritage" },
                { to: "/menu", label: "Signature Menu" },
                { to: "/experience", label: "The Experience" },
                { to: "/events", label: "Events & Celebrations" },
                { to: "/reserve", label: "Reserve Your Table" },
              ].map((l) => (
                <Link key={l.to} to={l.to} className="text-muted-foreground hover:text-primary transition-colors text-sm font-body">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground font-body">
              <a href="https://maps.google.com/?q=Jl.+Jendral+Sudirman+No.+35,+Singkawang" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-primary transition-colors">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                Jl. Jendral Sudirman No. 35, Singkawang, West Kalimantan, Indonesia
              </a>
              <a href="tel:+628123456789" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={16} className="shrink-0" /> +62 812 3456 789
              </a>
              <a href="mailto:reserve@sopconnective.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail size={16} className="shrink-0" /> reserve@sopconnective.com
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <a href="https://instagram.com/sopconnective" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com/sopconnective" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Facebook size={18} />
              </a>
              <a href="https://youtube.com/@sopconnective" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all">
                <Youtube size={18} />
              </a>
            </div>
            <p className="text-xs text-muted-foreground font-body">Open Daily</p>
            <p className="text-sm text-foreground font-body">11:00 AM — 11:00 PM</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="w-full h-64 rounded overflow-hidden mb-8">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8!2d108.9876!3d0.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwNTQnMDAuMCJOIDEwOMKwNTknMTUuNCJF!5e0!3m2!1sen!2sid!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sop Connective Location"
            />
          </div>
          <p className="text-center text-xs text-muted-foreground font-body">
            © 2026 Sop Connective. All rights reserved. Connecting heritage through timeless broths.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
