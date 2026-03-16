import React from 'react';
import { Link } from 'react-router-dom';

const Hospitals = () => {
    const brandGreen = '#348E38';

    return (
        <div>
            {/* ================= HERO SECTION ================= */}
            <header className="text-white text-center d-flex align-items-center justify-content-center"
                style={{
                    background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '400px'
                }}>
                <div className="container">
                    <h1 className="display-3 fw-bold mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                        Our Centers
                    </h1>
                    <p className="lead fs-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                        World-class Ayurvedic infrastructure designed for healing.
                    </p>
                </div>
            </header>

            {/* ================= LOCATIONS LIST ================= */}
            <section className="container my-5">

                {/* Location 1: Main Campus */}
                <div className="card mb-5 border-0 shadow overflow-hidden">
                    <div className="row g-0">
                        <div className="col-md-6">
                            <img
                                src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                className="img-fluid h-100 w-100"
                                style={{ objectFit: 'cover', minHeight: '300px' }}
                                alt="Main Campus"
                            />
                        </div>
                        <div className="col-md-6 d-flex align-items-center">
                            <div className="card-body p-5">
                                <h5 className="text-uppercase fw-bold text-muted small">Headquarters</h5>
                                <h2 className="fw-bold mb-3" style={{ color: brandGreen }}>Brahmi Main Campus</h2>
                                <p className="card-text text-secondary">
                                    Our primary facility located in the serene outskirts of Pune. Spanning 10 acres, this campus offers residential Panchkarma, large Yoga halls, and organic gardens.
                                </p>
                                <ul className="list-unstyled text-muted mt-3 mb-4">
                                    <li>✔ 50+ Bed Capacity</li>
                                    <li>✔ 24/7 Emergency Care</li>
                                    <li>✔ Organic Canteen & Pharmacy</li>
                                </ul>
                                <Link to="/contact" className="btn btn-outline-success rounded-pill px-4">Visit Location</Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Location 2: City Clinic (Image Updated) */}
                <div className="card mb-5 border-0 shadow overflow-hidden">
                    <div className="row g-0 flex-md-row-reverse">
                        <div className="col-md-6">
                            {/* NEW IMAGE LINK BELOW */}
                            <img
                                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                className="img-fluid h-100 w-100"
                                style={{ objectFit: 'cover', minHeight: '300px' }}
                                alt="City Clinic"
                            />
                        </div>
                        <div className="col-md-6 d-flex align-items-center">
                            <div className="card-body p-5">
                                <h5 className="text-uppercase fw-bold text-muted small">OPD Center</h5>
                                <h2 className="fw-bold mb-3" style={{ color: brandGreen }}>City Clinic</h2>
                                <p className="card-text text-secondary">
                                    Conveniently located in the city center for daily consultations and quick therapies. Ideal for follow-up visits and medicine collection.
                                </p>
                                <ul className="list-unstyled text-muted mt-3 mb-4">
                                    <li>✔ Daily OPD Consultations</li>
                                    <li>✔ Nadi Pariksha Experts</li>
                                    <li>✔ Medicine Store</li>
                                </ul>
                                <Link to="/contact" className="btn btn-outline-success rounded-pill px-4">Visit Location</Link>              </div>
                        </div>
                    </div>
                </div>

            </section>
        </div>
    );
};

export default Hospitals;