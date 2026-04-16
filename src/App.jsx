import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PopularDishes from './components/PopularDishes';
import About from './components/About';
import Gallery from './components/Gallery';
import Delivery from './components/Delivery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PopularDishes />
        <About />
        <Gallery />
        <Delivery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
