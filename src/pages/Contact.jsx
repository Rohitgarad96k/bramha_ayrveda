import React from 'react';

const Contact = () => {
  const brandGreen = '#348E38'; 

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <header className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          // Clean, bright image with subtle dark overlay (No Green Tint)
          background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1596524430615-b46475ddff6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '400px'
        }}>
        <div className="container">
          <h1 className="display-3 fw-bold mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Contact Us
          </h1>
          <p className="lead fs-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            We are here to help you on your path to wellness.
          </p>
        </div>
      </header>

      {/* ================= CONTACT INFO & FORM ================= */}
      <section className="container my-5">
        <div className="row g-5">
          
          {/* Left Column: Contact Details */}
          <div className="col-lg-5">
            <h2 className="fw-bold mb-4" style={{ color: brandGreen }}>Get in Touch</h2>
            <p className="text-secondary mb-4">
              Have questions about Panchkarma or want to book a consultation? Reach out to us directly or visit our center.
            </p>
            
            <div className="d-flex align-items-start mb-4">
              <div className="me-3 fs-3" style={{ color: brandGreen }}>📍</div>
              <div>
                <h5 className="fw-bold mb-1">Our Location</h5>
                <p className="text-muted mb-0">
                  123 Ayurveda Marg, Near City Center,<br />
                  Pune, Maharashtra, India - 411001
                </p>
              </div>
            </div>

            <div className="d-flex align-items-start mb-4">
              <div className="me-3 fs-3" style={{ color: brandGreen }}>📞</div>
              <div>
                <h5 className="fw-bold mb-1">Phone Number</h5>
                <p className="text-muted mb-0">+91 98765 43210</p>
                <p className="text-muted mb-0">+91 11223 34455</p>
              </div>
            </div>

            <div className="d-flex align-items-start mb-4">
              <div className="me-3 fs-3" style={{ color: brandGreen }}>✉️</div>
              <div>
                <h5 className="fw-bold mb-1">Email Address</h5>
                <p className="text-muted mb-0">info@brahmiayurveda.com</p>
                <p className="text-muted mb-0">support@brahmiayurveda.com</p>
              </div>
            </div>

            <div className="d-flex align-items-start">
              <div className="me-3 fs-3" style={{ color: brandGreen }}>⏰</div>
              <div>
                <h5 className="fw-bold mb-1">Opening Hours</h5>
                <p className="text-muted mb-0">Mon - Sat: 9:00 AM - 7:00 PM</p>
                <p className="text-muted mb-0">Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="col-lg-7">
            <div className="p-4 bg-light rounded-4 shadow-sm h-100">
              <h3 className="fw-bold mb-4" style={{ color: brandGreen }}>Send a Message</h3>
              <form>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Your Name</label>
                    <input type="text" className="form-control" placeholder="John Doe" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Phone Number</label>
                    <input type="tel" className="form-control" placeholder="+91 99999 99999" />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Email Address</label>
                    <input type="email" className="form-control" placeholder="john@example.com" />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Service Interested In</label>
                    <select className="form-select">
                      <option>General Consultation</option>
                      <option>Panchkarma Treatment</option>
                      <option>Swasth Ayurveda</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Message</label>
                    <textarea className="form-control" rows="4" placeholder="How can we help you?"></textarea>
                  </div>
                  <div className="col-12 mt-4">
                    <button type="button" className="btn btn-lg w-100 fw-bold text-white shadow-sm" 
                      style={{ backgroundColor: brandGreen }}>
                      Submit Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GOOGLE MAP ================= */}
      <section className="container-fluid p-0">
        {/* This is a placeholder embedded map of Pune. You can replace the 'src' later with your exact location */}
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121059.0436043254!2d73.79292672580716!3d18.52461645391269!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1706607000000!5m2!1sen!2sin" 
          width="100%" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Hospital Location"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;