import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom'; // <--- 1. IMPORT LINK FROM ROUTER

// Import your logo
import logo from '../assets/bramha_ayurveda_logo.jpeg';

const Header = () => {
    const brandGreen = '#348E38';

    return (
        <nav className="navbar navbar-expand-lg py-2 sticky-top shadow-sm" style={{ backgroundColor: brandGreen }}>
            <div className="container-fluid px-4">

                {/* LOGO SECTION - Link back to Home */}
                <Link className="navbar-brand d-flex align-items-center text-white fw-bold" to="/">
                    <img
                        src={logo}
                        alt="Brahmi Ayurveda Logo"
                        width="50"
                        height="50"
                        className="d-inline-block align-top me-3 bg-white rounded p-1"
                    />
                    <span style={{ fontSize: '1.5rem', letterSpacing: '1px' }}>BRAHMI AYURVEDA</span>
                </Link>

                <button className="navbar-toggler border-white" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon" style={{ filter: 'invert(1)' }}></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center gap-3">

                        {/* 2. UPDATED LINKS FOR NAVIGATION */}
                        <li className="nav-item">
                            <Link className="nav-link text-white text-uppercase fw-semibold" to="/" style={{ fontSize: '14px' }}>
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white text-uppercase fw-semibold" to="/swasth-ayurveda" style={{ fontSize: '14px' }}>
                                Swasth Ayurveda
                            </Link>
                        </li>

                        <li className="nav-item">
                            {/* We haven't built this page yet, but the link is ready */}
                            <Link className="nav-link text-white text-uppercase fw-semibold" to="/panchkarma" style={{ fontSize: '14px' }}>
                                Panchkarma Ayurveda
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white text-uppercase fw-semibold" to="/hospitals" style={{ fontSize: '14px' }}>
                                Hospitals
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white text-uppercase fw-semibold" to="/doctors" style={{ fontSize: '14px' }}>
                                Doctors
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white text-uppercase fw-semibold" to="/about" style={{ fontSize: '14px' }}>
                                About Us
                            </Link>
                        </li>

                        {/* PHARMACY (Coming Soon - Stays as anchor for now or disabled) */}
                        <li className="nav-item">
                            <Link className="nav-link text-white text-uppercase fw-semibold" to="/pharmacy" style={{ fontSize: '14px' }}>
                                Pharmacy
                            </Link>
                        </li>

                        {/* CONTACT US (Scrolls to footer, so we keep it as 'a' tag) */}
                        <li className="nav-item">
                            <a className="nav-link text-white text-uppercase fw-semibold" href="/contact" style={{ fontSize: '14px' }}>
                                Contact us
                            </a>
                        </li>

                        {/* ONLINE BUTTON */}
                        <li className="nav-item ms-2">
                            <Link className="btn btn-warning fw-bold text-dark px-4 rounded-pill" to="/appointment">
                                Online
                            </Link>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Header;