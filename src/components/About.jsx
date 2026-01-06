import { photographer } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);

  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary/30">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary font-light tracking-wide mb-6">
            The Artist Behind the Lens
          </h2>
          <div className="w-16 h-px bg-accent mx-auto" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={photographer.image}
                alt={photographer.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-accent -z-10" />
          </div>

          {/* Bio */}
          <div>
            <div className="mb-8">
              <p className="text-xs tracking-widest uppercase text-text-muted mb-2">
                {photographer.title}
              </p>
              <h3 className="font-heading text-3xl md:text-4xl text-primary">
                {photographer.name}
              </h3>
            </div>

            <div className="space-y-6 mb-10">
              {photographer.bio.map((paragraph, index) => (
                <p key={index} className="text-text-light leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Credentials */}
            <div className="pt-8 border-t border-secondary">
              <p className="text-xs tracking-widest uppercase text-text-muted mb-4">
                Credentials
              </p>
              <ul className="space-y-3">
                {photographer.credentials.map((credential, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-text-light">
                    <span className="text-accent">◆</span>
                    {credential}
                  </li>
                ))}
              </ul>
            </div>

            {/* Team Note */}
            <div className="mt-8 p-6 bg-white">
              <p className="text-sm text-text-light italic">
                "{photographer.teamNote}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
