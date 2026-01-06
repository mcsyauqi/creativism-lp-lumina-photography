import { useState, useMemo } from 'react';
import { portfolioImages } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Lightbox from './Lightbox';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [sectionRef, isVisible] = useScrollReveal(0.1);

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'portraits', label: 'Portraits' },
    { id: 'family', label: 'Family' },
    { id: 'corporate', label: 'Corporate' },
  ];

  const allImages = useMemo(() => {
    return [
      ...portfolioImages.portraits,
      ...portfolioImages.family,
      ...portfolioImages.corporate,
    ];
  }, []);

  const filteredImages = useMemo(() => {
    if (activeFilter === 'all') return allImages;
    return portfolioImages[activeFilter] || [];
  }, [activeFilter, allImages]);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-white">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary font-light tracking-wide mb-6">
            Selected Work
          </h2>
          <div className="w-16 h-px bg-accent mx-auto" />
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-6 md:gap-8 mb-12 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`text-sm tracking-widest uppercase transition-all duration-300 pb-2 border-b-2 ${
                activeFilter === filter.id
                  ? 'text-primary border-accent'
                  : 'text-text-muted border-transparent hover:text-primary'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative aspect-[4/5] overflow-hidden cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover gallery-image"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-end">
                <div className="p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white text-sm tracking-widest uppercase">
                    {image.title}
                  </p>
                  <p className="text-white/70 text-xs tracking-wider capitalize mt-1">
                    {image.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#booking"
            className="inline-flex items-center gap-3 text-primary text-sm tracking-widest uppercase hover:text-accent transition-colors duration-300 group"
          >
            <span>See Full Portfolio</span>
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        images={filteredImages}
        currentIndex={currentImageIndex}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length)}
        onPrev={() => setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length)}
      />
    </section>
  );
}
