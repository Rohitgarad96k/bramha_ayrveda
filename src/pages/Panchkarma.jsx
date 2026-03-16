import React from 'react';
import { Link } from 'react-router-dom';
const Panchkarma = () => {
    const brandGreen = '#348E38';

    return (
        <div>
            {/* ================= HERO SECTION ================= */}
            <header className="text-white text-center d-flex align-items-center justify-content-center"
                style={{
                    // Natural image with subtle dark overlay
                    background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '450px'
                }}>
                <div className="container">
                    <h1 className="display-3 fw-bold mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                        Panchkarma Therapy
                    </h1>
                    <p className="lead mb-4 fs-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
                        The Ultimate Detoxification & Rejuvenation for Mind & Body
                    </p>
                </div>
            </header>

            {/* ================= WHAT IS PANCHKARMA ================= */}
            <section className="container my-5">
                <div className="row align-items-center">
                    <div className="col-md-6 mb-4 mb-md-0">
                        <img
                            src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Shirodhara Treatment"
                            className="img-fluid rounded-4 shadow"
                        />
                    </div>
                    <div className="col-md-6 ps-md-5">
                        <h2 style={{ color: brandGreen, fontWeight: 'bold' }} className="mb-4">Why Choose Panchkarma?</h2>
                        <p className="lead text-secondary">
                            "Panch" means Five and "Karma" means Actions.
                        </p>
                        <p className="text-muted">
                            Panchkarma is a set of five therapeutic treatments designed to eliminate deep-seated toxins (Ama)
                            from the body. It restores the balance of the three Doshas (Vata, Pitta, Kapha), boosts immunity,
                            and reverses the aging process.
                        </p>
                        <div className="p-3 rounded bg-light border-start border-4 border-success mt-4">
                            <p className="mb-0 fst-italic">
                                "Just as a cloth needs to be washed before dyeing, the body needs Shodhana (purification) before medication."
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= THE 5 THERAPIES (THE CORE) ================= */}
            <section className="bg-light py-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 style={{ color: brandGreen, fontWeight: 'bold' }}>The Five Pradhan Karmas</h2>
                        <p className="text-muted">We offer authentic therapies customized to your body type.</p>
                    </div>

                    <div className="row g-4">
                        {/* 1. Vamana */}
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm">
                                <div className="card-header text-white text-center py-3" style={{ backgroundColor: brandGreen }}>
                                    <h5 className="mb-0 fw-bold">1. Vamana</h5>
                                    <small>(Therapeutic Emesis)</small>
                                </div>
                                <div className="card-body">
                                    <p className="card-text text-muted small">
                                        <strong>Best for:</strong> Kapha Disorders (Asthma, Bronchitis, Skin diseases).
                                    </p>
                                    <p className="card-text">
                                        A controlled vomiting process to eliminate excess Kapha mucus from the respiratory and gastrointestinal tract.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* 2. Virechana */}
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm">
                                <div className="card-header text-white text-center py-3" style={{ backgroundColor: brandGreen }}>
                                    <h5 className="mb-0 fw-bold">2. Virechana</h5>
                                    <small>(Therapeutic Purgation)</small>
                                </div>
                                <div className="card-body">
                                    <p className="card-text text-muted small">
                                        <strong>Best for:</strong> Pitta Disorders (Acidity, Jaundice, Liver issues).
                                    </p>
                                    <p className="card-text">
                                        Removal of toxins through the anal route. It completely cleanses the digestive system and blood.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* 3. Basti */}
                        <div className="col-md-4">
                            <div className="card h-100 border-0 shadow-sm">
                                <div className="card-header text-white text-center py-3" style={{ backgroundColor: brandGreen }}>
                                    <h5 className="mb-0 fw-bold">3. Basti</h5>
                                    <small>(Medicated Enema)</small>
                                </div>
                                <div className="card-body">
                                    <p className="card-text text-muted small">
                                        <strong>Best for:</strong> Vata Disorders (Arthritis, Paralysis, Constipation).
                                    </p>
                                    <p className="card-text">
                                        Considered the "Half Treatment" of Ayurveda. Herbal oils or decoctions are administered to cleanse the colon.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* 4. Nasya */}
                        <div className="col-md-6">
                            <div className="card h-100 border-0 shadow-sm">
                                <div className="card-body d-flex align-items-center">
                                    <div className="me-3 display-4 text-success">👃</div>
                                    <div>
                                        <h5 className="fw-bold" style={{ color: brandGreen }}>4. Nasya (Nasal Administration)</h5>
                                        <p className="card-text text-muted">
                                            Instillation of herbal oils into the nostrils. Highly effective for migraines, sinus, stress, and neck pain.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 5. Raktamokshana */}
                        <div className="col-md-6">
                            <div className="card h-100 border-0 shadow-sm">
                                <div className="card-body d-flex align-items-center">
                                    <div className="me-3 display-4 text-danger">🩸</div>
                                    <div>
                                        <h5 className="fw-bold" style={{ color: brandGreen }}>5. Raktamokshana (Blood Cleaning)</h5>
                                        <p className="card-text text-muted">
                                            Purification of the blood to treat skin disorders like Eczema, Psoriasis, and abscesses.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= PURVA KARMA (PRE-PROCEDURES) ================= */}
            <section className="container my-5 py-4">
                <div className="text-center mb-5">
                    <h2 style={{ color: brandGreen, fontWeight: 'bold' }}>The Preparation Phase</h2>
                    <p>Before the main detox, the body must be prepared (Purva Karma).</p>
                </div>
                <div className="row text-center">
                    <div className="col-md-6 mb-4">
                        <div className="p-4 border rounded shadow-sm hover-effect">
                            <h4 style={{ color: brandGreen }}>Snehana (Oleation)</h4>
                            <p className="text-muted mt-2">
                                Internal and external application of medicated ghee and oils to loosen toxins.
                            </p>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="p-4 border rounded shadow-sm hover-effect">
                            <h4 style={{ color: brandGreen }}>Swedana (Sudation)</h4>
                            <p className="text-muted mt-2">
                                Herbal steam bath that opens pores and liquefies toxins so they can be expelled easily.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CALL TO ACTION ================= */}
            <section className="py-5 text-center text-white" style={{ backgroundColor: brandGreen }}>
                <div className="container">
                    <h2 className="fw-bold">Cleanse Your Body, Revitalize Your Soul</h2>
                    <p className="lead mb-4">Book a consultation to determine which Panchkarma therapy suits you best.</p>
                    <Link to="/appointment" className="btn btn-warning btn-lg fw-bold text-dark rounded-pill px-5">
                        Book Appointment
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Panchkarma;