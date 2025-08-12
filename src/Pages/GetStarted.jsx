import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";
import { FaRegSmileBeam, FaHistory, FaHome } from "react-icons/fa";

const GetStarted = () => {
  return (
    <>
      <Header />

      
      <div className="bg-light py-5 min-vh-100">
        <div className="container text-center">
          <h1 className="text-primary fw-bold mb-4" data-aos="fade-down">
            🚀 Let's Get Started!
          </h1>
          <p className="lead text-secondary mb-3" data-aos="fade-up">
            Begin your emotional wellness journey today. Track your mood, explore patterns, and reflect for growth.
          </p>

          <blockquote className="blockquote text-muted fst-italic my-4" data-aos="zoom-in">
            <p>"The first step towards getting somewhere is to decide that you are not going to stay where you are."</p>
            <footer className="blockquote-footer">J.P. Morgan</footer>
          </blockquote>

          
          <div className="d-flex justify-content-center gap-3 flex-wrap mt-4 mb-5" data-aos="zoom-in-up">
            <Link to="/add" className="btn btn-primary btn-lg shadow-sm">
              <FaRegSmileBeam className="me-2" /> Log First Mood
            </Link>
            <Link to="/history" className="btn btn-outline-secondary btn-lg shadow-sm">
              <FaHistory className="me-2" /> View Mood History
            </Link>
            <Link to="/" className="btn btn-success btn-lg shadow-sm">
              <FaHome className="me-2" /> Back to Home
            </Link>
          </div>

         
          <div className="mb-5" data-aos="fade-up">
            <h5 className="text-primary fw-semibold mb-2">Progress: Getting Started</h5>
            <div className="progress" style={{ height: "20px" }}>
              <div
                className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                role="progressbar"
                style={{ width: "33%" }}
              >
                33%
              </div>
            </div>
            <small className="text-muted">You've taken the first step!</small>
          </div>

         
          <div className="row align-items-center mt-5">
            <div className="col-md-12" data-aos="fade-right">
              <img
                src="https://cdn.pixabay.com/photo/2016/12/27/21/03/lone-tree-1934897_1280.jpg"
                alt="Success Journey"
                className="img-fluid rounded shadow"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>

   
      <div className="bg-white py-5 mt-5 border-top" data-aos="fade-up">
        <div className="container">
          <h2 className="text-center text-primary fw-bold mb-4">✨ How It Works</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm p-3">
                <h3 className="text-success">Step 1</h3>
                <p className="fw-semibold">Log Your Mood</p>
                <p className="text-muted">Take a few seconds daily to select how you're feeling.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm p-3">
                <h3 className="text-warning">Step 2</h3>
                <p className="fw-semibold">Add a Note (Optional)</p>
                <p className="text-muted">Reflect on what’s happening, privately or publicly.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm p-3">
                <h3 className="text-danger">Step 3</h3>
                <p className="fw-semibold">Track Your Progress</p>
                <p className="text-muted">See how your emotional state evolves and improves.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="bg-light py-5 border-top" data-aos="fade-up">
        <div className="container text-center">
          <h2 className="text-primary fw-bold mb-4">💬 What Users Say</h2>
          <div className="row justify-content-center">
            <div className="col-md-4">
              <div className="bg-white p-4 rounded shadow-sm">
                <p className="fst-italic">"This app made me realize patterns in my emotions I never noticed before."</p>
                <h6 className="text-muted">– Aditi, Student</h6>
              </div>
            </div>
            <div className="col-md-4">
              <div className="bg-white p-4 rounded shadow-sm mt-4 mt-md-0">
                <p className="fst-italic">"Daily tracking helped me find calm during a stressful time."</p>
                <h6 className="text-muted">– Rahul, Designer</h6>
              </div>
            </div>
          </div>
        </div>
      </div>

     
      <div className="bg-white py-5 border-top" data-aos="zoom-in-up">
        <div className="container">
          <h2 className="text-center text-primary fw-bold mb-4">🌟 Why Use This App?</h2>
          <div className="row text-center">
            <div className="col-md-3 mb-4">
              <div className="p-3 bg-light rounded shadow-sm h-100">
                <h5>🧘 Mindfulness</h5>
                <p className="text-muted small">Stay grounded with regular check-ins.</p>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="p-3 bg-light rounded shadow-sm h-100">
                <h5>📊 Insights</h5>
                <p className="text-muted small">View trends and patterns over time.</p>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="p-3 bg-light rounded shadow-sm h-100">
                <h5>🔒 Privacy</h5>
                <p className="text-muted small">Your data is yours, always private and secure.</p>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="p-3 bg-light rounded shadow-sm h-100">
                <h5>💡 Clarity</h5>
                <p className="text-muted small">Find meaning in your emotional journey.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

     
      <div className="bg-success text-white py-4 text-center" data-aos="fade-in">
        <h4>📅 Don’t forget to check in tomorrow!</h4>
        <p className="mb-0">A daily habit takes just seconds to build and a lifetime to benefit from.</p>
      </div>

      
      <div className="bg-white py-5 text-center border-top" data-aos="fade-up">
        <h3 className="text-primary fw-bold">You're One Step Closer 💖</h3>
        <p className="text-muted mb-3">
          Every mood you log is a note in your personal symphony. Keep showing up, and soon you'll see the music.
        </p>
        <img
          src="https://cdn.pixabay.com/photo/2019/10/20/14/58/portrait-4563909_1280.jpg"
          className="img-fluid rounded shadow"
          alt="Encouragement"
          style={{ maxHeight: "250px", objectFit: "cover" }}
        />
      </div>

      <Footer />
    </>
  );
};

export default GetStarted;
