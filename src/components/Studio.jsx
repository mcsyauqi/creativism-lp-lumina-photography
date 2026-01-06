import { studioFeatures, studioImages } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Studio() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);

  return (
    <section id="studio" className="py-24 lg:py-32 bg-white">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary font-light tracking-wide mb-6">
            The Space
          </h2>
          <div className="w-16 h-px bg-accent mx-auto" />
        </div>

        {/* Studio Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-16">
          {/* Main Large Image */}
          <div className="lg:row-span-2 aspect-[4/5] lg:aspect-auto overflow-hidden">
            <img
              src={studioImages[0].src}
              alt={studioImages[0].alt}
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Smaller Images */}
          <div className="grid grid-cols-2 gap-4">
            {studioImages.slice(1).map((image, index) => (
              <div key={index} className="aspect-square overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="bg-primary p-8 lg:p-12 text-white">
            <h3 className="font-heading text-2xl mb-8">Main Studio</h3>
            <div className="grid grid-cols-2 gap-6">
              {studioFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-accent text-lg">◆</span>
                  <span className="text-sm text-white/90">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Location Info */}
        <div className="text-center">
          <div className="inline-block p-8 lg:p-12 border border-secondary">
            <p className="text-xs tracking-widest uppercase text-text-muted mb-4">
              Location
            </p>
            <p className="font-heading text-2xl text-primary mb-2">
              Kemang, Jakarta Selatan
            </p>
            <p className="text-text-light">
              Easy parking available
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 text-sm text-accent hover:text-primary transition-colors duration-300"
            >
              <span>View on Map</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
