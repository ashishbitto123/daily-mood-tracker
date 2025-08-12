import React from "react";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const Home = () => {
  return (
    <>
      <Header />

      <div className="position-relative w-100">

        <img
          src="https://cdn.pixabay.com/photo/2025/04/24/04/58/flowers-9554400_1280.jpg"
          alt="Mood Tracker Banner"
          className="img-fluid w-100"
          style={{ maxHeight: "650px", objectFit: "cover" }}
        />

        <div
          className="position-absolute top-50 start-50 translate-middle text-center text-white px-4"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", padding: "3rem", borderRadius: "1rem", maxWidth: "95%" }}
        >
          <h1 className="display-4 fw-bold mb-3">Welcome to Daily Mood Tracker</h1>
          <p className="lead mb-4">
            Capture your emotions. Understand yourself better. Grow every day with awareness and intention.
          </p>

          <div className="row text-start justify-content-center mb-4">
            <div className="col-md-3 col-sm-6">
              <p className="mb-2">✅ Daily mood check-ins</p>
            </div>
            <div className="col-md-3 col-sm-6">
              <p className="mb-2">📈 View patterns over time</p>
            </div>
            <div className="col-md-3 col-sm-6">
              <p className="mb-2">🔐 Private & secure journaling</p>
            </div>
          </div>


          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link to="/get-started" className="btn btn-light btn-lg fw-semibold shadow-sm">
              🚀 Get Started Now
            </Link>
            <Link to="/add" className="btn btn-outline-light btn-lg fw-bold px-4">
              😊 Log Mood
            </Link>


          </div>
        </div>
      </div>


      <div className="bg-light py-5 min-vh-100 d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center text-center text-md-start">

            <div className="col-md-6 mb-4 mb-md-0">
              <h1 className="display-5 fw-bold text-primary">
                Welcome to <br /> Daily Mood Tracker
              </h1>
              <p className="lead text-secondary mt-3">
                Track your emotional journey every day. Discover patterns,
                express your feelings, and stay mindful.
              </p>
              <ul className="list-unstyled text-secondary mt-3">
                <li>✅ Easy daily mood logging</li>
                <li>📈 Visualize your mood history</li>
                <li>🔐 Private & secure</li>
              </ul>
              <div className="d-flex gap-3 mt-4 justify-content-md-start justify-content-center flex-wrap">
                <Link to="/add" className="btn btn-primary btn-lg">
                  😊 Log Mood
                </Link>
                <Link to="/history" className="btn btn-outline-secondary btn-lg">
                  📅 View History
                </Link>


              </div>
            </div>

            <div className="col-md-6">
              <div className="row g-3">
                <div className="col-12">
                  <img
                    src="https://cdn.pixabay.com/photo/2022/05/10/20/52/calligraphy-7188024_1280.jpg"
                    alt="Mood Diary"
                    className="img-fluid rounded shadow"
                  />
                </div>
                <div className="col-6">
                  <img
                    src="https://cdn.pixabay.com/photo/2014/05/26/14/01/beauty-354565_1280.jpg"
                    alt="Feeling Happy"
                    className="img-fluid rounded shadow"
                  />
                </div>
                <div className="col-6">
                  <img
                    src="https://cdn.pixabay.com/photo/2017/12/10/17/00/robot-3010309_1280.jpg"
                    alt="Feeling Sad"
                    className="img-fluid rounded shadow"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-5">
        <div className="container text-center">
          <h2 className="fw-bold text-primary mb-4">Why Use Daily Mood Tracker?</h2>
          <div className="row g-4">

            <div className="col-md-4 w-10">
              <div className="card h-100 shadow border-0">
                <img
                  src="https://cdn.pixabay.com/photo/2018/01/19/13/38/woman-3092412_1280.jpg"
                  className="card-img-top"
                  alt="Mindfulness"
                />
                <div className="card-body">
                  <h5 className="card-title">Stay Mindful</h5>
                  <p className="card-text">
                    Regular mood tracking helps you be more aware of your emotions and triggers.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow border-0">
                <img
                  src="https://cdn.pixabay.com/photo/2020/03/19/18/20/motocross-4948269_1280.jpg"
                  className="card-img-top"
                  alt="Track Progress"
                />
                <div className="card-body">
                  <h5 className="card-title">Track Your Progress</h5>
                  <p className="card-text">
                    View patterns and trends in your moods to better understand your mental health.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow border-0">
                <img
                  src="https://cdn.pixabay.com/photo/2018/06/27/17/48/fantasy-3502188_1280.jpg"
                  className="card-img-top"
                  alt="Journaling"
                />
                <div className="card-body">
                  <h5 className="card-title">Private Journaling</h5>
                  <p className="card-text">
                    Express your thoughts safely and privately. Your data is secure and yours alone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-light py-5">
        <div className="container">
          <h2 className="text-center text-primary fw-bold mb-5">What Our Users Say</h2>
          <div className="row g-4">

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <p className="card-text fst-italic">
                    "This app helped me stay in tune with my emotions during a tough semester. It's so simple and effective!"
                  </p>
                  <div className="d-flex align-items-center mt-4">
                    <img
                      src="https://randomuser.me/api/portraits/women/44.jpg"
                      alt="User"
                      className="rounded-circle me-3"
                      width="50"
                      height="50"
                    />
                    <div>
                      <h6 className="mb-0 fw-bold">Priya R.</h6>
                      <small className="text-muted">Student</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <p className="card-text fst-italic">
                    "I never realized how my mood fluctuated until I started tracking. This app made it easy to see trends."
                  </p>
                  <div className="d-flex align-items-center mt-4">
                    <img
                      src="https://randomuser.me/api/portraits/men/32.jpg"
                      alt="User"
                      className="rounded-circle me-3"
                      width="50"
                      height="50"
                    />
                    <div>
                      <h6 className="mb-0 fw-bold">Anil K.</h6>
                      <small className="text-muted">Software Engineer</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>


            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <p className="card-text fst-italic">
                    "Beautiful interface and really helpful for self-reflection. I journal more regularly now!"
                  </p>
                  <div className="d-flex align-items-center mt-4">
                    <img
                      src="https://randomuser.me/api/portraits/women/65.jpg"
                      alt="User"
                      className="rounded-circle me-3"
                      width="50"
                      height="50"
                    />
                    <div>
                      <h6 className="mb-0 fw-bold">Sneha D.</h6>
                      <small className="text-muted">Graphic Designer</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="bg-white py-5">
        <div className="container text-center">
          <h2 className="text-primary fw-bold mb-5">How It Works</h2>
          <div className="row g-4">

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <img
                  src="https://cdn.pixabay.com/photo/2015/06/28/07/18/i-beg-your-pardon-824194_1280.jpg"
                  alt="Step 1"
                  className="img-fluid mb-3 rounded"
                />
                <h5 className="fw-bold">1. Log Your Mood</h5>
                <p className="text-secondary">
                  Choose your mood and optionally write a short note about how you're feeling today.
                </p>
              </div>
            </div>


            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <img
                  src="https://cdn.pixabay.com/photo/2020/09/27/03/38/woman-5605529_1280.jpg"
                  alt="Step 2"
                  className="img-fluid mb-3 rounded"
                />
                <h5 className="fw-bold">2. Reflect & Track</h5>
                <p className="text-secondary">
                  Review your emotional patterns over time with simple and clear visuals.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 border rounded shadow-sm h-100">
                <img
                  src="https://cdn.pixabay.com/photo/2020/05/04/18/09/street-5130030_1280.jpg"
                  alt="Step 3"
                  className="img-fluid mb-3 rounded"
                />
                <h5 className="fw-bold">3. Grow Daily</h5>
                <p className="text-secondary">
                  Build emotional awareness, mindfulness, and mental strength—day by day.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="bg-secondary text-white py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Start Your Journey Today</h2>
          <p className="lead mb-4">
            Your moods matter. Track them, understand them, and grow into the best version of yourself.
          </p>

          <div className="row mb-4 text-start text-md-center">
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="fw-bold">🧘 Mental Wellness</h5>
              <p className="mb-0">Boost mindfulness by staying connected with your emotions every day.</p>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <h5 className="fw-bold">📊 Mood Insights</h5>
              <p className="mb-0">Discover patterns and trends in how you feel over time.</p>
            </div>
            <div className="col-md-4">
              <h5 className="fw-bold">🔒 100% Privacy</h5>
              <p className="mb-0">Your entries are safe, secure, and only visible to you.</p>
            </div>
          </div>

          <Link to="/get-started" className="btn btn-light btn-lg fw-semibold shadow-sm">
            🚀 Get Started Now
          </Link>
        </div>
      </div>

      <Footer />


    </>

  );
};

export default Home;
