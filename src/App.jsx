import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Skills from './components/Skills';
import About from './components/About';
import Portfolio from './components/Portfolio';
import WhyMe from './components/WhyMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Skills />
        <About />
        <Portfolio />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
