import { experienceSteps } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Experience() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary font-light tracking-wide mb-4">
            The Session Experience
          </h2>
          <p className="text-text-light text-lg">
            What to expect when you book with us
          </p>
          <div className="w-16 h-px bg-accent mx-auto mt-6" />
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {experienceSteps.map((phase, phaseIndex) => (
            <div key={phaseIndex} className="mb-16 last:mb-0">
              {/* Phase Title */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-px bg-accent" />
                <h3 className="font-heading text-xl text-accent uppercase tracking-widest">
                  {phase.phase}
                </h3>
                <div className="flex-1 h-px bg-secondary" />
              </div>

              {/* Steps */}
              <div className="space-y-8 pl-4 md:pl-8">
                {phase.steps.map((step) => (
                  <div key={step.number} className="relative flex gap-6">
                    {/* Step Number */}
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-heading text-lg">
                      {step.number}
                    </div>

                    {/* Step Content */}
                    <div className="pt-2">
                      <h4 className="font-heading text-xl text-primary mb-2">
                        {step.title}
                      </h4>
                      <p className="text-text-light leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Connecting Line */}
                    {step.number < 7 && (
                      <div className="absolute left-6 top-14 w-px h-full bg-secondary -translate-x-1/2" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
