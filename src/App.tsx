import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import About from '@/components/About';
import Quality from '@/components/Quality';
import Manufacturing from '@/components/Manufacturing';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-ink-950 text-neutral-200">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <About />
        <Quality />
        <Manufacturing />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
