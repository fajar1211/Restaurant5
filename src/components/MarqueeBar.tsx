const text = "Legendary Sop Beremah & Iga Bakar Since Singkawang • Rich Spiced Broths • Generous Heritage Portions • Exclusive Private Dining • Now Elevating Timeless Comfort in Pontianak & Beyond • Book Your Warm Experience Today • ";

const MarqueeBar = () => (
  <div className="bg-card border-y border-border overflow-hidden py-3">
    <div className="animate-marquee whitespace-nowrap flex">
      <span className="font-body text-sm tracking-[0.2em] uppercase text-primary">
        {text}{text}
      </span>
    </div>
  </div>
);

export default MarqueeBar;
