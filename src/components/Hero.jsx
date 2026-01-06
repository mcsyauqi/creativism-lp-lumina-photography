import { useEffect, useState } from 'react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1920&q=90"
          alt="Lumina Studio - Portrait Photography"
          className={`w-full h-full object-cover transition-all duration-1000 ${
            isLoaded ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
          }`}
          onLoad={() => setIsLoaded(true)}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div
            className={`transition-all duration-1000 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Brand Mark */}
            <div className="mb-8">
              <span className="text-accent text-sm tracking-[0.3em] uppercase">
                Est. 2018
              </span>
            </div>

            {/* Main Title */}
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-white font-light tracking-wide mb-4">
              Lumina Studio
            </h1>

            {/* Subtitle */}
            <p className="text-white/90 text-lg md:text-xl tracking-widest uppercase mb-2">
              Portrait & Corporate Photography
            </p>

            {/* Location */}
            <p className="text-white/70 text-sm tracking-[0.2em] uppercase mb-12">
              Jakarta
            </p>

            {/* CTA */}
            <button
              onClick={scrollToPortfolio}
              className="group inline-flex items-center gap-4 text-white text-sm tracking-widest uppercase hover:text-accent transition-colors duration-300"
            >
              <span>View Portfolio</span>
              <svg
                className="w-5 h-5 transform group-hover:translate-y-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/50 to-white animate-pulse" />
      </div>
    </section>
  );
}
