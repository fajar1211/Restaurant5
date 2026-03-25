import heroExp from "@/assets/hero-experience.jpg";
import heroHome from "@/assets/hero-home.jpg";
import heroHeritage from "@/assets/hero-heritage.jpg";
import heroMenu from "@/assets/hero-menu.jpg";
import heroEvents from "@/assets/hero-events.jpg";
import heroReserve from "@/assets/hero-reserve.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import foodIga from "@/assets/food-iga-bakar.jpg";
import foodSate from "@/assets/food-sate.jpg";
import foodGulai from "@/assets/food-gulai.jpg";
import foodLadaHitam from "@/assets/food-lada-hitam.jpg";
import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";
import { Link } from "react-router-dom";

const galleryImages = [
  gallery1, heroHome, heroMenu, foodIga,
  gallery2, heroHeritage, foodSate, heroEvents,
  heroReserve, foodGulai, foodLadaHitam, heroExp,
];

const rooms = [
  { name: "The Heritage Pavilion", capacity: "Up to 12 guests", desc: "An intimate setting surrounded by Peranakan art and warm lantern glow." },
  { name: "The Grand Broth Room", capacity: "Up to 24 guests", desc: "Our largest private space, perfect for celebrations with shared steaming pots." },
  { name: "The Mak Garang Suite", capacity: "Up to 6 guests", desc: "An exclusive, ultra-private room for the most discerning guests." },
];

const Experience = () => (
  <div>
    <HeroSection image={heroExp} title="The Experience" subtitle="Private pavilions & unforgettable evenings" />

    {/* Masonry Gallery */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <h2 className="font-display text-4xl md:text-5xl text-center text-foreground mb-4">Gallery</h2>
          <p className="text-center text-muted-foreground font-body text-sm tracking-widest uppercase mb-16">Moments captured in warmth</p>
        </SectionReveal>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {galleryImages.map((img, i) => (
            <SectionReveal key={i}>
              <div className="break-inside-avoid overflow-hidden group">
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  loading="lazy"
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
                  }`}
                />
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Private Dining */}
    <section className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <h2 className="font-display text-4xl md:text-5xl text-center text-foreground mb-4">Private Pavilions & VIP Broth Rooms</h2>
          <p className="text-center text-muted-foreground font-body text-sm max-w-2xl mx-auto mb-16">
            Elevate your gathering in one of our exclusive private spaces, each designed to deliver an unmatched broth experience in luxurious intimacy.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {rooms.map((room) => (
            <SectionReveal key={room.name}>
              <div className="p-8 border border-border hover:border-primary/40 transition-all text-center">
                <h3 className="font-display text-xl text-foreground mb-2">{room.name}</h3>
                <p className="font-body text-xs text-primary tracking-widest uppercase mb-4">{room.capacity}</p>
                <p className="font-body text-sm text-muted-foreground">{room.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal className="text-center mt-12">
          <Link to="/reserve" className="inline-block font-body text-sm tracking-widest uppercase px-10 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all">
            Book a Private Room
          </Link>
        </SectionReveal>
      </div>
    </section>
  </div>
);

export default Experience;
