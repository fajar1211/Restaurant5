import { useState } from "react";
import heroMenu from "@/assets/hero-menu.jpg";
import foodIga from "@/assets/food-iga-bakar.jpg";
import foodSate from "@/assets/food-sate.jpg";
import foodGulai from "@/assets/food-gulai.jpg";
import foodLadaHitam from "@/assets/food-lada-hitam.jpg";
import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";

const categories = ["Signature Broths", "Grilled Treasures", "Sate Garang Series", "Accompaniments", "Desserts & Warm Drinks"];

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  img: string;
  category: string;
}

const menuItems: MenuItem[] = [
  { name: "Sop Beremah Pedas", desc: "Our legendary rich spiced broth with tender beef ribs, fiery chili, and aromatic herbs. Slow-simmered 12 hours.", price: "IDR 85,000", img: heroMenu, category: "Signature Broths" },
  { name: "Sop Beremah Tidak Pedas", desc: "The same soul-warming broth, gentle and fragrant. Perfect for those who savor depth without heat.", price: "IDR 80,000", img: heroMenu, category: "Signature Broths" },
  { name: "Gulai Mak Garang", desc: "Mak Garang's secret golden curry — rich coconut, turmeric, and lemongrass embrace tender slow-cooked meat.", price: "IDR 90,000", img: foodGulai, category: "Signature Broths" },
  { name: "Iga Bakar Garang", desc: "Charcoal-grilled beef ribs glazed with sweet soy and secret spices. Falling-off-the-bone perfection.", price: "IDR 95,000", img: foodIga, category: "Grilled Treasures" },
  { name: "Tulang Iga Lada Hitam", desc: "Premium beef ribs in a bold cracked black pepper sauce. Intense, aromatic, unforgettable.", price: "IDR 92,000", img: foodLadaHitam, category: "Grilled Treasures" },
  { name: "Sate Garang Ayam", desc: "Heritage-recipe chicken satay skewers with our signature spiced peanut sauce.", price: "IDR 55,000", img: foodSate, category: "Sate Garang Series" },
  { name: "Sate Garang Sapi", desc: "Premium beef satay, charcoal-grilled to smoky perfection with aromatic spice rub.", price: "IDR 65,000", img: foodSate, category: "Sate Garang Series" },
  { name: "Paket Nasi Garang", desc: "Fragrant steamed rice served with choice of broth, grilled meat, sambal trio, and fresh vegetables.", price: "IDR 75,000", img: heroMenu, category: "Accompaniments" },
  { name: "Sambal Trio", desc: "Our house-made sambal collection: Sambal Terasi, Sambal Matah, and Sambal Kecap.", price: "IDR 25,000", img: foodSate, category: "Accompaniments" },
  { name: "Teh Tarik Heritage", desc: "Pulled tea with condensed milk, served warm with a hint of pandan.", price: "IDR 30,000", img: heroMenu, category: "Desserts & Warm Drinks" },
  { name: "Kolak Pisang Premium", desc: "Warm banana in coconut palm sugar broth with sago pearls and a touch of vanilla.", price: "IDR 35,000", img: foodGulai, category: "Desserts & Warm Drinks" },
];

const MenuPage = () => {
  const [active, setActive] = useState("Signature Broths");
  const filtered = menuItems.filter((m) => m.category === active);

  return (
    <div>
      <HeroSection image={heroMenu} title="Signature Menu" subtitle="Heritage flavors, elevated presentation" />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`font-body text-xs tracking-widest uppercase px-6 py-2.5 border transition-all duration-300 ${
                    active === cat
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {filtered.map((item) => (
              <SectionReveal key={item.name}>
                <div className="group flex gap-5 p-4 border border-border hover:border-primary/30 transition-all duration-300 bg-card">
                  <div className="w-28 h-28 shrink-0 overflow-hidden">
                    <img src={item.img} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <h3 className="font-display text-lg text-foreground">{item.name}</h3>
                      <span className="font-body text-sm text-primary whitespace-nowrap">{item.price}</span>
                    </div>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chef's Tasting */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <SectionReveal>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Exclusive</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6">Chef's Tasting Broth Menu</h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              A curated 7-course journey through our finest broths, grilled treasures, and heritage desserts — paired with artisanal teas and select wines. Available by reservation only for parties of 2 or more.
            </p>
            <p className="font-display text-3xl text-primary mb-8">IDR 450,000 / person</p>
            <a href="/reserve" className="inline-block font-body text-sm tracking-widest uppercase px-10 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              Reserve the Experience
            </a>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default MenuPage;
