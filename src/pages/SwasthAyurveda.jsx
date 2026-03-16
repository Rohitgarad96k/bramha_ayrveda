import React from 'react';
import { Link } from 'react-router-dom';
const SwasthAyurveda = () => {
    const brandGreen = '#348E38';

    return (
        <div>
            {/* ================= HERO SECTION ================= */}
            <header className="text-white text-center d-flex align-items-center justify-content-center"
                style={{
                    // Natural image with subtle dark overlay
                    background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '450px'
                }}>
                <div className="container">
                    <h1 className="display-3 fw-bold mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                        Swasth Ayurveda
                    </h1>
                    <p className="lead mb-4 fs-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                        The Science of Preventive Healthcare & Lifestyle Management
                    </p>
                </div>
            </header>

            {/* ================= INTRODUCTION ================= */}
            <section className="container my-5">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <h2 style={{ color: brandGreen, fontWeight: 'bold' }} className="mb-4">What is Swasth Vritta?</h2>
                        <p className="text-muted lead">
                            "Swasthya" means Health and "Vritta" means Regimen.
                        </p>
                        <p className="text-secondary">
                            Unlike modern medicine which often focuses on curing disease, Swasth Ayurveda focuses on
                            <strong> preserving the health of the healthy person</strong>. It involves a holistic approach
                            combining diet, hygiene, yoga, and mental discipline to prevent diseases before they manifest.
                        </p>
                        <ul className="list-unstyled mt-3">
                            <li className="mb-2">✅ <strong>Dinacharya:</strong> Daily health routines</li>
                            <li className="mb-2">✅ <strong>Ritucharya:</strong> Seasonal lifestyle adaptations</li>
                            <li className="mb-2">✅ <strong>Sadvritta:</strong> Code of righteous conduct</li>
                        </ul>
                    </div>
                    <div className="col-md-6 text-center">
                        <img
                            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Healthy Lifestyle"
                            className="img-fluid rounded-4 shadow"
                        />
                    </div>
                </div>
            </section>

            {/* ================= KEY PILLARS (Cards) ================= */}
            <section className="bg-light py-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 style={{ color: brandGreen, fontWeight: 'bold' }}>Core Pillars of Health</h2>
                    </div>

                    <div className="row g-4">
                        {/* Card 1 */}
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm p-3">
                                <div className="card-body text-center">
                                    <div className="display-4 mb-3">☀️</div>
                                    <h4 style={{ color: brandGreen }}>Dinacharya</h4>
                                    <p className="small text-muted fw-bold">(Daily Regimen)</p>
                                    <p className="card-text">
                                        Personalized daily routines including waking up at Brahma Muhurta, tongue scraping, oil pulling, and self-massage (Abhyanga).
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm p-3">
                                <div className="card-body text-center">
                                    <div className="display-4 mb-3">🍂</div>
                                    <h4 style={{ color: brandGreen }}>Ritucharya</h4>
                                    <p className="small text-muted fw-bold">(Seasonal Regimen)</p>
                                    <p className="card-text">
                                        Adapting your diet and lifestyle according to the six seasons (Ritus) to maintain Dosha balance throughout the year.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm p-3">
                                <div className="card-body text-center">
                                    <div className="display-4 mb-3">🥗</div>
                                    <h4 style={{ color: brandGreen }}>Ahaar Vihar</h4>
                                    <p className="small text-muted fw-bold">(Diet & Lifestyle)</p>
                                    <p className="card-text">
                                        Guidance on Sattvic diet, proper food combinations, and mindful eating habits tailored to your body constitution (Prakriti).
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CTA SECTION ================= */}
            <section className="py-5 text-white text-center" style={{ backgroundColor: brandGreen }}>
                <div className="container">
                    <h2 className="fw-bold">Start Your Journey to Perfect Health</h2>
                    <p className="lead mb-4">Consult our experts to design your personalized Swasthya plan.</p>
                    <Link to="/appointment" className="btn btn-warning btn-lg fw-bold text-dark rounded-pill px-5">
                        Book a Consultation
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default SwasthAyurveda;