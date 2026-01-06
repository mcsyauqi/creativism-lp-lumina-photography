import { services } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Services() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);

  return (
    <section id="services" className="py-24 lg:py-32 bg-secondary/30">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary font-light tracking-wide mb-4">
            Services
          </h2>
          <p className="text-text-light text-lg">
            Tailored sessions untuk setiap kebutuhan
          </p>
          <div className="w-16 h-px bg-accent mx-auto mt-6" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="bg-white group hover:shadow-xl transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 className="font-heading text-2xl text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-text-light text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Includes */}
                <div className="mb-6">
                  <p className="text-xs tracking-widest uppercase text-text-muted mb-3">
                    Includes:
                  </p>
                  <ul className="space-y-2">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-light">
                        <span className="text-accent mt-1">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price */}
                <div className="pt-4 border-t border-secondary">
                  <p className="text-xs tracking-widest uppercase text-text-muted mb-1">
                    Starting from
                  </p>
                  <p className="font-heading text-xl text-primary">
                    {service.price}
                  </p>
                  <p className="text-xs text-text-muted mt-2">
                    Best for: {service.bestFor}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Quote */}
        <div className="text-center mt-16 p-8 bg-primary text-white">
          <p className="font-heading text-2xl mb-2">Kebutuhan khusus?</p>
          <p className="text-white/70 mb-6">Let's discuss your specific requirements</p>
          <a
            href="#booking"
            className="inline-block px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-primary transition-all duration-300 text-sm tracking-widest uppercase"
          >
            Request Custom Quote
          </a>
        </div>
      </div>
    </section>
  );
}
