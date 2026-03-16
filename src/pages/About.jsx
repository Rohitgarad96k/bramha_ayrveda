import React from 'react';

const About = () => {
  const brandGreen = '#348E38'; 

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <header className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          // Natural image with subtle dark overlay
          background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1544367563-12123d8965cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '400px'
        }}>
        <div className="container">
          <h1 className="display-3 fw-bold mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            About Brahmi Ayurveda
          </h1>
          <p className="lead fs-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            Reviving the Ancient Wisdom of Nature since 2010
          </p>
        </div>
      </header>

      {/* ================= OUR STORY ================= */}
      <section className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
             {/* Placeholder for Hospital Building or Interior Shot */}
            <img 
              src="https://images.unsplash.com/photo-1519824145371-296894a0daa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Ayurveda Center Interior" 
              className="img-fluid rounded-4 shadow" 
            />
          </div>
          <div className="col-md-6 ps-md-5">
            <h2 style={{ color: brandGreen, fontWeight: 'bold' }} className="mb-3">Our Philosophy</h2>
            <p className="lead text-dark">
              We believe that health is not just the absence of disease, but a state of complete physical, mental, and spiritual well-being.
            </p>
            <p className="text-secondary">
              At Brahmi Ayurveda, we follow the authentic texts of Charaka and Sushruta Samhita. 
              In a world full of chemical-based treatments, we offer a sanctuary where nature heals. 
              Our treatments are 100% natural, customized to your body type (Prakriti), and delivered with care.
            </p>
            <div className="row mt-4">
              <div className="col-6">
                 <h2 className="fw-bold" style={{ color: brandGreen }}>15+</h2>
                 <p className="small text-muted">Years of Experience</p>
              </div>
              <div className="col-6">
                 <h2 className="fw-bold" style={{ color: brandGreen }}>5000+</h2>
                 <p className="small text-muted">Happy Patients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row g-4 text-center">
            
            {/* Vision Card */}
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm p-4">
                <div className="mb-3 display-5">👁️</div>
                <h3 className="fw-bold" style={{ color: brandGreen }}>Our Vision</h3>
                <p className="text-muted">
                  To be a global leader in authentic Ayurvedic healthcare, making the ancient science of life accessible to the modern world for a disease-free society.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm p-4">
                <div className="mb-3 display-5">🎯</div>
                <h3 className="fw-bold" style={{ color: brandGreen }}>Our Mission</h3>
                <p className="text-muted">
                  To provide holistic healing through Panchkarma, Yoga, and Diet. We strive to treat the root cause of ailments rather than just suppressing symptoms.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= OUR FACILITIES ================= */}
      <section className="container my-5">
        <div className="text-center mb-5">
          <h2 style={{ color: brandGreen, fontWeight: 'bold' }}>Our Facilities</h2>
          <p className="text-muted">Designed for your comfort and recovery.</p>
        </div>
        
        <div className="row g-4">
          {[
            { title: 'Residential Treatment', desc: 'Comfortable stay options for patients undergoing long-term Panchkarma therapies.', icon: '🏨' },
            { title: 'Organic Pharmacy', desc: 'Authentic medicines prepared in-house using fresh herbs and traditional methods.', icon: '💊' },
            { title: 'Yoga & Meditation Hall', desc: 'Daily sessions to support mental health and speed up physical recovery.', icon: '🧘' },
            { title: 'Sattvic Diet Canteen', desc: 'Fresh, organic, vegetarian meals cooked according to Ayurvedic dietary principles.', icon: '🍲' }
          ].map((item, index) => (
            <div className="col-md-3 col-sm-6" key={index}>
               <div className="text-center p-3 border rounded h-100 hover-effect">
                  <div className="display-6 mb-2">{item.icon}</div>
                  <h5 className="fw-bold" style={{ color: brandGreen }}>{item.title}</h5>
                  <p className="small text-muted">{item.desc}</p>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FOUNDER / DOCTOR SECTION ================= */}
      {/* You can update this later with the real doctor's photo and name */}
      <section className="py-5" style={{ backgroundColor: '#f9f9f9' }}>
        <div className="container">
           <div className="row align-items-center">
              <div className="col-md-4 text-center">
                 <img 
                   src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                   alt="Doctor Profile" 
                   className="rounded-circle shadow mb-3"
                   style={{ width: '250px', height: '250px', objectFit: 'cover' }}
                 />
              </div>
              <div className="col-md-8">
                 <h5 className="text-uppercase text-muted letter-spacing-2">Meet the Founder</h5>
                 <h2 className="fw-bold mb-3" style={{ color: brandGreen }}>Dr. [Name Here]</h2>
                 <h5 className="fw-bold text-dark">B.A.M.S, M.D. (Ayurveda)</h5>
                 <p className="mt-3 text-secondary">
                    With over 15 years of clinical experience, our chief physician specializes in Nadi Pariksha (Pulse Diagnosis) and Panchkarma. 
                    Dedicated to patient care, [He/She] has successfully treated thousands of chronic cases including Arthritis, Skin disorders, and Lifestyle diseases.
                 </p>
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Signature_sample.svg/1200px-Signature_sample.svg.png" alt="Signature" width="150" style={{ opacity: 0.6 }} />
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;