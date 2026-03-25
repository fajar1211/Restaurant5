import heroHeritage from "@/assets/hero-heritage.jpg";
import heroHome from "@/assets/hero-home.jpg";
import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";

const timeline = [
  { year: "1985", title: "The Beginning", desc: "Mak Garang starts selling her legendary Sop Iga from a humble street cart in Singkawang, blending Peranakan spice traditions with bold Indonesian flavors." },
  { year: "1998", title: "Local Legend", desc: "Word spreads across West Kalimantan. Queues stretch around the block. The rich, soul-warming broth becomes the heart of Singkawang's street-food identity." },
  { year: "2012", title: "Next Generation", desc: "The family's next generation takes the helm, honoring Mak Garang's original recipes while studying modern culinary techniques abroad." },
  { year: "2024", title: "Sop Connective is Born", desc: "The vision crystallizes: transform the beloved street-food legend into an ultra-premium fine-dining experience without losing its soul." },
  { year: "2026", title: "A New Chapter", desc: "Sop Connective opens its doors — a luxurious destination where heritage broths meet world-class hospitality, connecting past and present at every table." },
];

const Heritage = () => (
  <div>
    <HeroSection image={heroHeritage} title="Our Heritage" subtitle="Where every bowl tells a story" />

    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionReveal>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-8 text-center">The Story of Sop Connective</h2>
          <p className="font-body text-muted-foreground leading-relaxed text-center mb-6">
            Born from the legendary streets of Singkawang, Sop Connective is more than a restaurant — it is a bridge between generations. Our story begins with Mak Garang, a fearless matriarch whose rich, spiced broths captivated an entire city and became synonymous with warmth, generosity, and unapologetic flavor.
          </p>
          <p className="font-body text-muted-foreground leading-relaxed text-center mb-16">
            Today, we honor her legacy by elevating every element — from the slow-simmered 12-hour bone broth to the hand-selected herbs imported from the spice islands. Every bowl at Sop Connective carries the soul of Singkawang's Peranakan-Indonesian heritage, presented in a setting worthy of its extraordinary taste.
          </p>
        </SectionReveal>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />
          {timeline.map((item, i) => (
            <SectionReveal key={item.year}>
              <div className={`flex flex-col md:flex-row items-center gap-8 mb-16 ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                <div className="md:w-1/2 text-center md:text-right">
                  {i % 2 === 0 && (
                    <>
                      <span className="font-display text-5xl text-primary/40">{item.year}</span>
                      <h3 className="font-display text-2xl text-foreground mt-2 mb-3">{item.title}</h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </>
                  )}
                </div>
                <div className="hidden md:flex w-4 h-4 rounded-full bg-primary border-2 border-background shrink-0 relative z-10" />
                <div className="md:w-1/2 text-center md:text-left">
                  {i % 2 !== 0 && (
                    <>
                      <span className="font-display text-5xl text-primary/40">{item.year}</span>
                      <h3 className="font-display text-2xl text-foreground mt-2 mb-3">{item.title}</h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </>
                  )}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Founder Note */}
    <section className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <SectionReveal>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">A Note from the Founder</p>
          <blockquote className="font-display text-2xl md:text-3xl text-foreground italic leading-relaxed mb-8">
            "Every spoonful carries the warmth of my grandmother's kitchen, the soul of Singkawang's streets, and the ambition of a new generation. Sop Connective is our love letter to heritage — served at the highest level."
          </blockquote>
          <p className="font-body text-sm text-primary tracking-widest uppercase">— The Sop Connective Family</p>
        </SectionReveal>
      </div>
    </section>

    {/* Team */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <h2 className="font-display text-4xl text-center text-foreground mb-16">The Guardians of Flavor</h2>
        </SectionReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { name: "Chef Adi Pratama", role: "Head Chef & Recipe Custodian", img: heroHeritage },
            { name: "Lina Tan", role: "Creative Director & Heritage Curator", img: heroHome },
            { name: "Marco Wijaya", role: "Head of Hospitality", img: heroHeritage },
          ].map((member) => (
            <SectionReveal key={member.name}>
              <div className="text-center group">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-4 border-2 border-border group-hover:border-primary transition-colors">
                  <img src={member.img} alt={member.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-display text-xl text-foreground">{member.name}</h3>
                <p className="font-body text-sm text-muted-foreground">{member.role}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Heritage;
