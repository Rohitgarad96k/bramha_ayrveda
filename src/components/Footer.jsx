import React from 'react';

const Footer = () => {
  const brandGreen = '#348E38'; 

  return (
    <footer style={{ backgroundColor: brandGreen, color: 'white' }} className="pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold border-bottom border-light d-inline-block pb-1">About Us</h5>
            <p className="small mt-2">
              Dedicated to bringing health and wellness to society through the ancient wisdom of Ayurveda and Panchkarma therapies.
            </p>
          </div>
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold border-bottom border-light d-inline-block pb-1">Quick Links</h5>
            <ul className="list-unstyled mt-2">
              <li><a href="/swasth-ayurveda" className="text-white text-decoration-none hover-underline">Swasth Ayurveda</a></li>
              <li><a href="/Panchkarma" className="text-white text-decoration-none hover-underline">Panchkarma</a></li>
              <li><a href="/doctors" className="text-white text-decoration-none hover-underline">Doctors</a></li>
              <li><a href="/contact" className="text-white text-decoration-none hover-underline">Contact Us</a></li>
            </ul>
          </div>
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold border-bottom border-light d-inline-block pb-1">Contact Us</h5>
            <p className="small mt-2">
              📍 123 Ayurveda Marg, Pune, India<br/>
              📞 +91 98765 43210<br/>
              ✉️ info@ayurvedahospital.com
            </p>
          </div>
        </div>
        <div className="text-center pt-3 border-top border-secondary">
          <p className="small mb-0 opacity-75">&copy; 2026 Your Ayurveda Hospital. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;