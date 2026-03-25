import { useState } from "react";
import heroReserve from "@/assets/hero-reserve.jpg";
import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

const Reserve = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", time: "", guests: "2", requests: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Reservation Request:\nName: ${form.name}\nDate: ${form.date}\nTime: ${form.time}\nGuests: ${form.guests}\nRequests: ${form.requests}`;
    window.open(`https://wa.me/628123456789?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div>
      <HeroSection image={heroReserve} title="Reserve Your Table" subtitle="Begin your warm journey" />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Form */}
            <SectionReveal>
              <h2 className="font-display text-4xl text-foreground mb-8">Make a Reservation</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { label: "Full Name", key: "name", type: "text", required: true },
                  { label: "Email", key: "email", type: "email", required: true },
                  { label: "Phone", key: "phone", type: "tel", required: true },
                  { label: "Preferred Date", key: "date", type: "date", required: true },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">{field.label}</label>
                    <input
                      type={field.type}
                      required={field.required}
                      value={form[field.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                ))}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Time</label>
                    <select
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      required
                      className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:border-primary focus:outline-none"
                    >
                      <option value="">Select time</option>
                      {["11:00", "11:30", "12:00", "12:30", "13:00", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Guests</label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:border-primary focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-body text-xs tracking-widest uppercase text-muted-foreground mb-2 block">Special Requests</label>
                  <textarea
                    value={form.requests}
                    onChange={(e) => setForm({ ...form, requests: e.target.value })}
                    placeholder="e.g. Extra spicy broth, birthday celebration, window seating..."
                    rows={4}
                    className="w-full bg-card border border-border px-4 py-3 font-body text-sm text-foreground focus:border-primary focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full font-body text-sm tracking-widest uppercase px-8 py-4 bg-primary text-primary-foreground hover:bg-gold-light transition-all duration-300"
                >
                  Reserve via WhatsApp
                </button>
              </form>
            </SectionReveal>

            {/* Info */}
            <SectionReveal>
              <div className="space-y-10">
                <div>
                  <h3 className="font-display text-2xl text-foreground mb-6">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-body text-sm text-foreground">Jl. Jendral Sudirman No. 35</p>
                        <p className="font-body text-sm text-muted-foreground">Singkawang, West Kalimantan, Indonesia</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={18} className="text-primary shrink-0" />
                      <a href="tel:+628123456789" className="font-body text-sm text-foreground hover:text-primary transition-colors">+62 812 3456 789</a>
                    </div>
                    <div className="flex items-center gap-3">
                      <MessageCircle size={18} className="text-primary shrink-0" />
                      <a href="https://wa.me/628123456789" target="_blank" rel="noopener noreferrer" className="font-body text-sm text-foreground hover:text-primary transition-colors">WhatsApp Us</a>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl text-foreground mb-4 flex items-center gap-2">
                    <Clock size={20} className="text-primary" /> Opening Hours
                  </h3>
                  <div className="space-y-2 font-body text-sm">
                    <div className="flex justify-between text-foreground">
                      <span>Monday — Thursday</span><span>11:00 AM — 10:00 PM</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Friday — Saturday</span><span>11:00 AM — 11:00 PM</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Sunday</span><span>10:00 AM — 10:00 PM</span>
                    </div>
                  </div>
                </div>

                <div className="h-64 border border-border overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8!2d108.9876!3d0.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwNTQnMDAuMCJOIDEwOMKwNTknMTUuNCJF!5e0!3m2!1sen!2sid!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
                    allowFullScreen
                    loading="lazy"
                    title="Location"
                  />
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-card border-t border-border text-center">
        <SectionReveal>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">Become Part of the Warm Legacy</h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Every bowl, every evening, every guest becomes part of our story. We look forward to welcoming you.
          </p>
        </SectionReveal>
      </section>
    </div>
  );
};

export default Reserve;
