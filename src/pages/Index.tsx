import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroHome from "@/assets/hero-home.jpg";
import heroMenu from "@/assets/hero-menu.jpg";
import heroHeritage from "@/assets/hero-heritage.jpg";
import heroExperience from "@/assets/hero-experience.jpg";
import HeroSection from "@/components/HeroSection";
import MarqueeBar from "@/components/MarqueeBar";
import SectionReveal from "@/components/SectionReveal";
import SteamEffect from "@/components/SteamEffect";

const teasers = [
  { title: "Our Story", desc: "From the legendary streets of Singkawang to a modern fine-dining destination.", img: heroHeritage, to: "/heritage" },
  { title: "Signature Broths", desc: "Rich, spiced, soul-warming — our broths are simmered with heritage and love.", img: heroMenu, to: "/menu" },
  { title: "The Experience", desc: "Private pavilions, VIP broth rooms, and unforgettable warm evenings.", img: heroExperience, to: "/experience" },
];

const Index = () => {
  return (
    <div>
      <HeroSection
        image={heroHome}
        title="Sop Connective"
        subtitle="Connecting Heritage, Timeless Broths, Singkawang Legends"
        cta={{ label: "Reserve Your Table", to: "/reserve" }}
      />

      <MarqueeBar />

      {/* Three-column teaser */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <h2 className="font-display text-4xl md:text-5xl text-center text-foreground mb-4">Discover the Legacy</h2>
            <p className="text-center text-muted-foreground font-body text-sm tracking-widest uppercase mb-16">A journey of flavor, heritage & warmth</p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teasers.map((t, i) => (
              <SectionReveal key={t.title}>
                <Link to={t.to} className="group block">
                  <div className="relative overflow-hidden aspect-[3/4] mb-6">
                    <img
                      src={t.img}
                      alt={t.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-background/30 group-hover:bg-background/10 transition-all duration-500" />
                    <SteamEffect className="bottom-4 left-1/2 opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                  </div>
                  <h3 className="font-display text-2xl text-foreground mb-2">{t.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{t.desc}</p>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured In */}
      <section className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-6 text-center">
          <SectionReveal>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">Featured In</p>
            <div className="flex flex-wrap items-center justify-center gap-12 text-muted-foreground/40">
              {["Michelin Guide", "CNN Travel", "Eater Asia", "Condé Nast", "The Jakarta Post"].map((pub) => (
                <span key={pub} className="font-display text-xl md:text-2xl italic">{pub}</span>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Instagram Feed Teaser */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 text-center">
          <SectionReveal>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Follow our journey</p>
            <h2 className="font-display text-4xl text-foreground mb-12">
              <a href="https://instagram.com/sopconnective" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                @sopconnective
              </a>
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[heroHome, heroMenu, heroHeritage, heroExperience].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-square overflow-hidden group"
              >
                <img src={img} alt="Instagram" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join the Legacy CTA */}
      <section className="relative py-32 bg-card overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-transparent" />
        <SteamEffect className="top-10 right-1/4 opacity-30" />
        <div className="relative container mx-auto px-6 text-center">
          <SectionReveal>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mb-6">Join the Legacy</h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              Be part of a culinary heritage that spans generations. Reserve your table and experience the warmth
              of Singkawang's finest broth traditions, elevated for the modern connoisseur.
            </p>
            <Link
              to="/reserve"
              className="inline-block font-body text-sm tracking-widest uppercase px-12 py-4 bg-primary text-primary-foreground hover:bg-gold-light transition-all duration-500"
            >
              Reserve Your Experience
            </Link>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default Index;
