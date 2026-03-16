import React from 'react';

const Appointment = () => {
  const brandGreen = '#348E38'; 

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <header className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          // Welcoming reception image with dark overlay
          background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1516574187841-693018f33663?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '350px'
        }}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Book Your Appointment
          </h1>
          <p className="lead fs-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            Take the first step towards holistic healing.
          </p>
        </div>
      </header>

      {/* ================= BOOKING FORM SECTION ================= */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="card-header text-white text-center py-4" style={{ backgroundColor: brandGreen }}>
                <h3 className="mb-0 fw-bold">Patient Registration Form</h3>
                <p className="mb-0 opacity-75">Please fill in the details below</p>
              </div>
              
              <div className="card-body p-5 bg-light">
                <form>
                  {/* Row 1: Name & Phone */}
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Patient Name</label>
                      <input type="text" className="form-control p-3" placeholder="Enter full name" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Phone Number</label>
                      <input type="tel" className="form-control p-3" placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>

                  {/* Row 2: Email & Age */}
                  <div className="row g-3 mb-3">
                    <div className="col-md-8">
                      <label className="form-label fw-semibold">Email Address (Optional)</label>
                      <input type="email" className="form-control p-3" placeholder="name@example.com" />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Age</label>
                      <input type="number" className="form-control p-3" placeholder="Age" />
                    </div>
                  </div>

                  {/* Row 3: Service & Doctor */}
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Department</label>
                      <select className="form-select p-3">
                        <option selected disabled>Select Department</option>
                        <option>General Consultation</option>
                        <option>Panchkarma Therapy</option>
                        <option>Swasth Ayurveda (Lifestyle)</option>
                        <option>Yoga & Meditation</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Preferred Doctor</label>
                      <select className="form-select p-3">
                        <option selected>Any Available Expert</option>
                        <option>Dr. Rajesh Sharma</option>
                        <option>Dr. Anjali Verma</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Date & Time Slot */}
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Preferred Date</label>
                      <input type="date" className="form-control p-3" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Preferred Time Slot</label>
                      <select className="form-select p-3">
                        <option>Morning (9:00 AM - 12:00 PM)</option>
                        <option>Afternoon (12:00 PM - 4:00 PM)</option>
                        <option>Evening (4:00 PM - 7:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 5: Message */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Reason for Visit / Symptoms</label>
                    <textarea className="form-control" rows="4" placeholder="Briefly describe your health issue..."></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="d-grid">
                    <button type="button" className="btn btn-lg fw-bold text-white shadow" 
                      style={{ backgroundColor: brandGreen, padding: '15px' }}
                      onClick={() => alert("Thank you! Your appointment request has been submitted. We will contact you shortly.")}
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              </div>
            </div>
            
            <div className="text-center mt-4 text-muted">
              <small>🔒 Your personal information is safe with us.</small>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Appointment;