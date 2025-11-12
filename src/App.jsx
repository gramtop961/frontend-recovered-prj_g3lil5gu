import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Destinations from './components/Destinations.jsx';
import TripPlanner from './components/TripPlanner.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-inter">
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <TripPlanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
