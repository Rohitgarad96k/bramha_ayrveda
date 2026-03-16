import React from 'react';
import { Link } from 'react-router-dom';

const Doctors = () => {
  const brandGreen = '#348E38'; 

  // Dummy Data for Doctors
  const doctorsList = [
    {
      name: "Dr. Rajesh Sharma",
      degree: "B.A.M.S, M.D. (Panchkarma)",
      specialty: "Chief Physician",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Dr. Anjali Verma",
      degree: "B.A.M.S, Ph.D. (Ayurveda)",
      specialty: "Women's Health Expert",
      img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Dr. Vikram Singh",
      degree: "B.A.M.S, Yoga Specialist",
      specialty: "Lifestyle & Diet Consultant",
      img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Dr. Meera Iyer",
      degree: "B.A.M.S, Child Care",
      specialty: "Pediatric Ayurveda",
      img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <header className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '400px'
        }}>
        <div className="container">
          <h1 className="display-3 fw-bold mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Our Team
          </h1>
          <p className="lead fs-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            Meet the experts dedicated to your well-being.
          </p>
        </div>
      </header>

      {/* ================= DOCTORS GRID ================= */}
      <section className="container my-5">
        <div className="text-center mb-5">
          <h2 style={{ color: brandGreen, fontWeight: 'bold' }}>Experienced Vaidyas</h2>
          <p className="text-muted">Our doctors combine traditional wisdom with modern diagnostics.</p>
        </div>

        <div className="row g-4">
          {doctorsList.map((doc, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="card h-100 border-0 shadow-sm text-center hover-effect">
                <div className="card-body p-4">
                  <img 
                    src={doc.img} 
                    alt={doc.name} 
                    className="rounded-circle mb-3 shadow-sm"
                    style={{ width: '120px', height: '120px', objectFit: 'cover' }} 
                  />
                  <h5 className="fw-bold mb-1" style={{ color: brandGreen }}>{doc.name}</h5>
                  <p className="text-dark small fw-bold mb-1">{doc.degree}</p>
                  <p className="text-muted small">{doc.specialty}</p>
                  <Link to="/appointment" className="btn btn-sm btn-outline-dark rounded-pill mt-2">Book Appointment</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Doctors;