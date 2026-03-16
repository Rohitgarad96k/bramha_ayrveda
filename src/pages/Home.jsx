import React from 'react';
import { Link } from 'react-router-dom'; // Import Link Component

const Home = () => {
  const brandGreen = '#348E38'; 

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <header className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          background: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '600px'
        }}>
        <div className="container">
          <h1 className="display-3 fw-bold mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Welcome to Brahmi Ayurveda
          </h1>
          <p className="lead mb-4 fs-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            Authentic Ayurvedic Treatments & Panchkarma Therapy
          </p>
          
          {/* FUNCTION ENABLED: Links to Appointment Page */}
          <Link to="/appointment" className="btn btn-warning btn-lg fw-bold px-5 rounded-pill shadow">
            Book Appointment
          </Link>

        </div>
      </header>

      {/* ================= DEPARTMENTS ================= */}
      <section className="container my-5 py-5">
        <div className="text-center mb-5">
          <h2 style={{ color: brandGreen, fontWeight: 'bold' }}>Our Departments</h2>
          <div style={{ height: '3px', width: '80px', backgroundColor: brandGreen, margin: '15px auto' }}></div>
        </div>
        
        <div className="row g-4">
          {/* Service Cards Config */}
          {[
            { title: 'Swasth Ayurveda', icon: '🌿', desc: 'Preventive healthcare and lifestyle management.', link: '/swasth-ayurveda' },
            { title: 'Panchkarma', icon: '💧', desc: 'Deep detoxification and rejuvenation therapies.', link: '/panchkarma' },
            { title: 'Expert Doctors', icon: '👨‍⚕️', desc: 'Consult with our experienced Vaidyas.', link: '/doctors' }
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 shadow-sm border-0 hover-effect text-center p-4">
                <div className="mb-3 display-4">{item.icon}</div>
                <h4 className="card-title fw-bold" style={{ color: brandGreen }}>{item.title}</h4>
                <p className="card-text text-muted">{item.desc}</p>
                
                {/* FUNCTION ENABLED: Dynamic links based on the item.link property */}
                <Link to={item.link} className="btn btn-outline-success btn-sm mt-3 rounded-pill px-4">
                  View Details
                </Link>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ABOUT PREVIEW SECTION ================= */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            
            <div className="col-md-6 mb-4 mb-md-0">
              <h2 style={{ color: brandGreen, fontWeight: 'bold' }}>About Brahmi Ayurveda</h2>
              <p className="lead text-dark">Reviving the ancient wisdom of nature.</p>
              <p className="text-secondary">
                At Brahmi Ayurveda, we provide a holistic environment where nature meets cure. 
                Our center specializes in authentic Panchkarma treatments...
              </p>
              
              {/* FUNCTION ENABLED: Links to About Page */}
              <Link to="/about" className="btn btn-success text-white px-4 py-2 rounded-pill shadow-sm" style={{ backgroundColor: brandGreen }}>
                Read More
              </Link>

            </div>

            <div className="col-md-6">
              <img 
                src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Ayurveda Medicine" 
                className="img-fluid rounded-4 shadow" 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;