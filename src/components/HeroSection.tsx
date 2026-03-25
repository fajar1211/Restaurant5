import { motion } from "framer-motion";
import SteamEffect from "./SteamEffect";

interface HeroSectionProps {
  image: string;
  title: string;
  subtitle?: string;
  cta?: { label: string; to: string };
  overlay?: boolean;
}

const HeroSection = ({ image, title, subtitle, cta, overlay = true }: HeroSectionProps) => (
  <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
    <img
      src={image}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    {overlay && (
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
    )}
    <SteamEffect className="bottom-1/3 right-1/4 opacity-40" />
    <SteamEffect className="bottom-1/4 left-1/3 opacity-30" />

    <div className="relative z-10 text-center px-6 max-w-4xl">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="font-display text-5xl md:text-7xl lg:text-8xl font-light tracking-wider text-foreground mb-4"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="font-body text-sm md:text-base tracking-[0.3em] uppercase text-primary mb-10"
        >
          {subtitle}
        </motion.p>
      )}
      {cta && (
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          href={cta.to}
          className="inline-block font-body text-sm tracking-widest uppercase px-10 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500"
        >
          {cta.label}
        </motion.a>
      )}
    </div>
  </section>
);

export default HeroSection;
