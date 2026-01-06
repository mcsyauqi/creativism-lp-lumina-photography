import { useState } from 'react';
import { sessionTypes, locationOptions, hearAboutOptions } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Booking() {
  const [sectionRef, isVisible] = useScrollReveal(0.1);
  const [formData, setFormData] = useState({
    sessionType: '',
    tentativeDate: '',
    locationPreference: '',
    name: '',
    email: '',
    phone: '',
    hearAbout: '',
    vision: '',
    referenceLink: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="booking" className="py-24 lg:py-32 bg-white">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="w-20 h-20 mx-auto bg-accent/20 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl text-primary mb-4">
              Inquiry Received!
            </h2>
            <p className="text-text-light">
              Terima kasih sudah menghubungi kami. Kami akan respond dalam 24 jam dengan availability dan next steps.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-24 lg:py-32 bg-white">
      <div
        ref={sectionRef}
        className={`max-w-4xl mx-auto px-6 lg:px-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary font-light tracking-wide mb-6">
            Book Your Session
          </h2>
          <div className="w-16 h-px bg-accent mx-auto" />
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Section 1: Session Type */}
          <div>
            <h3 className="font-heading text-xl text-primary mb-6 pb-2 border-b border-secondary">
              Session Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm text-text-muted mb-2">Session Type *</label>
                <select
                  name="sessionType"
                  value={formData.sessionType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-secondary bg-white text-text focus:border-accent focus:outline-none transition-colors duration-300"
                >
                  <option value="">Select type</option>
                  {sessionTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-2">Tentative Date</label>
                <input
                  type="date"
                  name="tentativeDate"
                  value={formData.tentativeDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-secondary bg-white text-text focus:border-accent focus:outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-2">Location Preference</label>
                <select
                  name="locationPreference"
                  value={formData.locationPreference}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-secondary bg-white text-text focus:border-accent focus:outline-none transition-colors duration-300"
                >
                  <option value="">Select location</option>
                  {locationOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: About You */}
          <div>
            <h3 className="font-heading text-xl text-primary mb-6 pb-2 border-b border-secondary">
              About You
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-text-muted mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="w-full px-4 py-3 border border-secondary bg-white text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-secondary bg-white text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="0812-XXXX-XXXX"
                  className="w-full px-4 py-3 border border-secondary bg-white text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-2">How did you hear about us?</label>
                <select
                  name="hearAbout"
                  value={formData.hearAbout}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-secondary bg-white text-text focus:border-accent focus:outline-none transition-colors duration-300"
                >
                  <option value="">Select option</option>
                  {hearAboutOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Vision */}
          <div>
            <h3 className="font-heading text-xl text-primary mb-6 pb-2 border-b border-secondary">
              Your Vision
            </h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-text-muted mb-2">
                  Tell us about yourself and what you're looking for
                </label>
                <textarea
                  name="vision"
                  value={formData.vision}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Share your vision, goals, or any specific requests for the session..."
                  className="w-full px-4 py-3 border border-secondary bg-white text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors duration-300 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-2">
                  Reference images or Pinterest board (optional)
                </label>
                <input
                  type="url"
                  name="referenceLink"
                  value={formData.referenceLink}
                  onChange={handleChange}
                  placeholder="Paste link to Pinterest board or reference images"
                  className="w-full px-4 py-3 border border-secondary bg-white text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors duration-300"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-12 py-4 bg-primary text-white text-sm tracking-widest uppercase hover:bg-accent hover:text-primary transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
            </button>
            <p className="text-text-muted text-sm mt-4">
              Kami akan respond dalam 24 jam dengan availability dan next steps.
            </p>
          </div>
        </form>

        {/* Alternative Contact */}
        <div className="mt-16 text-center pt-8 border-t border-secondary">
          <p className="text-text-light mb-4">Prefer to chat?</p>
          <a
            href="https://wa.me/62812LUMINA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:text-primary transition-colors duration-300"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span className="text-sm tracking-widest uppercase">WhatsApp us at 0812-LUMINA</span>
          </a>
        </div>
      </div>
    </section>
  );
}
