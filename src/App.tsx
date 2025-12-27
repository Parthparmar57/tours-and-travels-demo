import Header from './components/Header';
import Hero from './components/Hero';
import TourPackages from './components/TourPackages';
import Vehicles from './components/Vehicles';
import Destinations from './components/Destinations';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <Hero />
      <TourPackages />
      <Vehicles />
      <Destinations />
      <Testimonials />
      <Gallery />
      <Booking />
      <Footer />
    </div>
  );
}

export default App;
