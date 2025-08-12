import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 shadow-sm mt-auto">
      <div className="container">
        <div className="row text-center text-md-start">

         
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold text-uppercase">About Us</h5>
            <p className="small">
              Daily Mood Tracker helps you reflect, grow emotionally, and build a better mental routine through simple mood logging.
            </p>
            <p className="small fst-italic text-muted">"Track your feelings. Understand your journey."</p>
          </div>

        
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold text-uppercase">Features</h5>
            <ul className="list-unstyled small">
              <li>✅ Easy Mood Logging</li>
              <li>📊 Mood Trends</li>
              <li>📅 Daily Reflections</li>
              <li>🧾 PDF Exports</li>
              <li>🔒 Private & Secure</li>
            </ul>
          </div>

        
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold text-uppercase">Quick Links</h5>
            <ul className="list-unstyled small">
              <li><a href="/" className="text-light text-decoration-none">🏠 Home</a></li>
              <li><a href="/add" className="text-light text-decoration-none">😊 Log Mood</a></li>
              <li><a href="/history" className="text-light text-decoration-none">📅 View History</a></li>
              <li><a href="/get-started" className="text-light text-decoration-none">🚀 Get Started</a></li>
            </ul>
          </div>

        
          <div className="col-md-3">
            <h5 className="fw-bold text-uppercase">Connect</h5>
            <p className="small mb-1">📧 <a href="mailto:support@moodtracker.com" className="text-light">support@moodtracker.com</a></p>
            <p className="small mb-3">📞 +91 98765 43210</p>
            <div className="d-flex gap-3 justify-content-center justify-content-md-start">
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-light fs-5">
                <i className="bi bi-github"></i>
              </a>
              <a href="mailto:support@moodtracker.com" className="text-light fs-5">
                <i className="bi bi-envelope-fill"></i>
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="text-light fs-5">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="text-light fs-5">
                <i className="bi bi-twitter"></i>
              </a>
            </div>
          </div>
        </div>

       
        <hr className="border-secondary opacity-50" />
        <div className="text-center ">
         2025 Daily Mood Tracker • Designed with ❤️ for your well-being
        </div>
      </div>
    </footer>
  );
};

export default Footer;
