import { pricingCategories, addOns } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Pricing() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-secondary/30">
      <div
        ref={sectionRef}
        className={`max-w-7xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary font-light tracking-wide mb-4">
            Investment
          </h2>
          <p className="text-text-light text-lg">
            Quality photography adalah investasi, bukan expense
          </p>
          <div className="w-16 h-px bg-accent mx-auto mt-6" />
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pricingCategories.map((category, index) => (
            <div key={index} className="bg-white p-8">
              <h3 className="font-heading text-2xl text-primary mb-6 pb-4 border-b border-secondary">
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex}>
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-text font-medium">{item.name}</p>
                      <p className="font-heading text-lg text-accent whitespace-nowrap ml-4">
                        {item.price}
                      </p>
                    </div>
                    <ul className="space-y-1">
                      {item.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="text-sm text-text-light flex items-center gap-2">
                          <span className="text-accent text-xs">—</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="max-w-2xl mx-auto bg-white p-8">
          <h3 className="font-heading text-xl text-primary mb-6 pb-4 border-b border-secondary text-center">
            Add-Ons
          </h3>
          <div className="space-y-4">
            {addOns.map((addon, index) => (
              <div key={index} className="flex justify-between items-center">
                <p className="text-text-light">{addon.name}</p>
                <p className="font-heading text-accent">{addon.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Note */}
        <div className="text-center mt-12">
          <p className="text-text-muted text-sm max-w-2xl mx-auto">
            Semua harga include photographer fee, studio use (jika applicable), basic retouching, dan online gallery.
          </p>
          <a
            href="#booking"
            className="inline-block mt-8 px-10 py-4 bg-primary text-white text-sm tracking-widest uppercase hover:bg-accent hover:text-primary transition-all duration-300"
          >
            Request Detailed Quote
          </a>
        </div>
      </div>
    </section>
  );
}
