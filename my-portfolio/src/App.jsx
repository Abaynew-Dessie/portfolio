import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import CTABand from './components/CTABand';
import About from './components/About';
import TechStack from './components/TechStack';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <CTABand />
        <About />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
