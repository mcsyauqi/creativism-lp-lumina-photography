import { testimonials, stats } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Testimonials() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);

  return (
    <section className="py-24 lg:py-32 bg-primary text-white">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light tracking-wide mb-6">
            Client Love
          </h2>
          <div className="w-16 h-px bg-accent mx-auto" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white/5 backdrop-blur-sm p-8"
            >
              {/* Client Image */}
              <div className="w-20 h-20 rounded-full overflow-hidden mb-6 mx-auto">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Quote */}
              <blockquote className="text-white/90 text-center leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Attribution */}
              <div className="text-center">
                <p className="font-heading text-lg text-accent">
                  {testimonial.name}
                </p>
                {testimonial.role && (
                  <p className="text-white/60 text-sm mt-1">
                    {testimonial.role}
                  </p>
                )}
                <p className="text-white/40 text-xs tracking-widest uppercase mt-2">
                  {testimonial.session}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="font-heading text-4xl md:text-5xl lg:text-6xl text-accent mb-2">
                {stat.value}
              </p>
              <p className="text-white/60 text-sm tracking-widest uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
