const SteamEffect = ({ className = "" }: { className?: string }) => (
  <div className={`absolute pointer-events-none ${className}`}>
    <div className="w-2 h-16 bg-gradient-to-t from-primary/20 to-transparent rounded-full animate-steam blur-sm" />
    <div className="w-1.5 h-12 bg-gradient-to-t from-primary/15 to-transparent rounded-full animate-steam-delay blur-sm ml-3 -mt-8" />
    <div className="w-2 h-14 bg-gradient-to-t from-primary/10 to-transparent rounded-full animate-steam-slow blur-sm -ml-2 -mt-6" />
  </div>
);

export default SteamEffect;
