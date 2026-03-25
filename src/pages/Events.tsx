import heroEvents from "@/assets/hero-events.jpg";
import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";
import { Link } from "react-router-dom";

const packages = [
  { name: "Family Heritage Feast", guests: "10–20 guests", price: "From IDR 3,500,000", features: ["Shared steaming sop pots", "Selection of grilled meats", "Heritage sambal trio", "Warm desserts & teh tarik", "Dedicated service team"] },
  { name: "Celebration Package", guests: "20–50 guests", price: "From IDR 8,000,000", features: ["Exclusive venue use", "Custom menu curation", "Lantern & floral décor", "Live cooking station", "Complimentary birthday/anniversary cake"] },
  { name: "Corporate Experience", guests: "15–40 guests", price: "From IDR 6,000,000", features: ["Private broth room", "Presentation-ready AV setup", "Premium broth tasting", "Branded table settings", "Dedicated event coordinator"] },
  { name: "Singkawang Festival Night", guests: "30–80 guests", price: "Custom pricing", features: ["Full restaurant buyout", "Traditional Singkawang entertainment", "Grand shared sop spread", "Cultural performance", "Commemorative gift for guests"] },
];

const testimonials = [
  { quote: "The best Sop Iga I've ever tasted — and I grew up eating Mak Garang's original. This is next-level.", author: "Dewi R.", location: "Pontianak" },
  { quote: "We held our anniversary dinner here. The private pavilion, the broths, the warmth — absolutely unforgettable.", author: "James & Linda T.", location: "Jakarta" },
  { quote: "As a food critic, I rarely give perfect scores. Sop Connective deserves every star.", author: "Marco H.", location: "Singapore" },
];

const Events = () => (
  <div>
    <HeroSection image={heroEvents} title="Events & Celebrations" subtitle="Create memories around steaming pots of heritage" />

    {/* Packages */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <h2 className="font-display text-4xl md:text-5xl text-center text-foreground mb-4">Celebration Packages</h2>
          <p className="text-center text-muted-foreground font-body text-sm max-w-2xl mx-auto mb-16">
            From intimate family gatherings to grand corporate events, we craft bespoke warm experiences tailored to your occasion.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg) => (
            <SectionReveal key={pkg.name}>
              <div className="p-8 border border-border hover:border-primary/40 transition-all bg-card h-full flex flex-col">
                <h3 className="font-display text-2xl text-foreground mb-1">{pkg.name}</h3>
                <p className="font-body text-xs text-primary tracking-widest uppercase mb-1">{pkg.guests}</p>
                <p className="font-display text-xl text-foreground mb-6">{pkg.price}</p>
                <ul className="space-y-2 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="font-body text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-0.5">✦</span> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/reserve" className="mt-8 inline-block font-body text-xs tracking-widest uppercase px-6 py-2.5 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all text-center">
                  Inquire
                </Link>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <h2 className="font-display text-4xl text-center text-foreground mb-16">Guest Voices</h2>
        </SectionReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <SectionReveal key={t.author}>
              <div className="p-8 border border-border">
                <p className="font-display text-lg text-foreground italic leading-relaxed mb-6">"{t.quote}"</p>
                <p className="font-body text-sm text-primary">{t.author}</p>
                <p className="font-body text-xs text-muted-foreground">{t.location}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Video Placeholder */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <SectionReveal>
          <h2 className="font-display text-4xl text-foreground mb-8">Watch Our Story</h2>
          <div className="aspect-video bg-card border border-border flex items-center justify-center">
            <div className="text-center">
              <p className="font-display text-2xl text-muted-foreground mb-2">🎬</p>
              <p className="font-body text-sm text-muted-foreground">
                <a href="https://youtube.com/@sopconnective" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  Visit our YouTube channel
                </a>
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  </div>
);

export default Events;
