import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Components
import Header from './components/Header';
import Footer from './components/Footer';

// Import Pages
import Home from './pages/Home';
import SwasthAyurveda from './pages/SwasthAyurveda';
import Panchkarma from './pages/Panchkarma';
import About from './pages/About';
import Contact from './pages/Contact';
import Doctors from './pages/Doctors';
import Hospitals from './pages/Hospitals';
import Appointment from './pages/Appointment';
import Pharmacy from './pages/Pharmacy';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/swasth-ayurveda" element={<SwasthAyurveda />} />
            <Route path="/panchkarma" element={<Panchkarma />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
           <Route path="/hospitals" element={<Hospitals />} /> {/* <--- NEW */}
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/pharmacy" element={<Pharmacy />} />

          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;