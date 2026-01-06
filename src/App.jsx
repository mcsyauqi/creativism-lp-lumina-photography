import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Studio from './components/Studio';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Experience from './components/Experience';
import Pricing from './components/Pricing';
import Booking from './components/Booking';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <Studio />
        <About />
        <Testimonials />
        <Experience />
        <Pricing />
        <Booking />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
