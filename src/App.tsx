import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Gallery from './components/Gallery';
import YouTube from './components/YouTube';
import Membership from './components/Membership';
import ContactForm from './components/ContactForm';
import SocialMedia from './components/SocialMedia';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Programs />
      <Gallery />
      <YouTube />
      <Membership />
      <ContactForm />
      <SocialMedia />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
