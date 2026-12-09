
import React from 'react';
import './Aboutus.css';

function Aboutus() {
  const cafeteriaImage =
    "https://kpritech.ac.in/wp-content/uploads/2025/11/Cafeteria-1-scaled.jpeg";

  return (
    <div className="about-page">

      {/* HEADER */}
      <header className="about-header">
        <h1>🍽️ KPRIT Cafeteria</h1>
        <p>Fresh Food • Healthy Life • Happy Students</p>
        <span className="established">✦ ESTABLISHED IN 2026 ✦</span>
      </header>

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-content">
          <span className="about-label">WELCOME TO KPRIT</span>

          <h1>About Our Cafeteria</h1>

          <p>
            Welcome to KPRIT Cafeteria, a place where
            students and staff can enjoy food during
            their busy college days.
          </p>

          <p>
            We focus on providing healthy, hygienic
            and delicious food in a comfortable
            campus environment.
          </p>

          <a href="#about-features" className="explore-btn">
            Explore Our Cafeteria →
          </a>
        </div>

        <div className="about-image-wrapper">
          <img
            src={cafeteriaImage}
            alt="Actual KPRIT Cafeteria"
            className="about-main-image"
          />

          <div className="image-caption">
            <span>📍</span>
            <div>
              <strong>KPRIT Cafeteria</strong>
              <small>Our Campus Dining Space</small>
            </div>
          </div>

          <div className="image-decoration"></div>
        </div>
      </section>

      {/* HIGHLIGHT STRIP */}
      <section className="about-highlights">
        <div className="highlight-item">
          <span>🥗</span>
          <h3>Fresh Food</h3>
          <p>Delicious food choices</p>
        </div>

        <div className="highlight-item">
          <span>✨</span>
          <h3>Hygienic</h3>
          <p>Clean dining environment</p>
        </div>

        <div className="highlight-item">
          <span>🍱</span>
          <h3>Food Variety</h3>
          <p>Multiple food options</p>
        </div>

        <div className="highlight-item">
          <span>❤️</span>
          <h3>Student Friendly</h3>
          <p>A place to relax and enjoy</p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="story-image">
          <img
            src={cafeteriaImage}
            alt="KPRIT cafeteria serving counter"
          />
          <div className="story-image-text">
            A Place for Every Campus Break
          </div>
        </div>

        <div className="story-content">
          <span className="about-label">OUR JOURNEY</span>
          <h2>Our Story</h2>

          <p>
            KPRIT Cafeteria is an important part of
            campus life at Kommuri Pratap Reddy
            Institute of Technology, Ghatkesar,
            Hyderabad. It provides a place for students
            and staff to take a break, enjoy meals
            and spend time with friends.
          </p>

          <div className="story-quote">
            "Good food makes every campus day better!"
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="about-features" id="about-features">
        <span className="about-label">OUR SPECIALITIES</span>
        <h2>Why Choose Our Cafeteria?</h2>

        <p className="feature-subtitle">
          Making every campus food experience special.
        </p>

        <div className="feature-container">

          <div className="feature-card">
            <div className="feature-icon">🥗</div>
            <h3>Healthy Food</h3>
            <p>Food options for everyday campus dining.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Hygiene</h3>
            <p>Focus on clean and hygienic food.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🍽️</div>
            <h3>Food Variety</h3>
            <p>Vegetarian and non-vegetarian menu options.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">😊</div>
            <h3>Student Friendly</h3>
            <p>A convenient place for campus breaks.</p>
          </div>

        </div>
      </section>

      {/* MISSION */}
      <section className="about-message">
        <div className="mission-content">
          <span>💜 OUR PURPOSE</span>
          <h2>Our Mission</h2>

          <p>
            Our mission is to make campus dining
            enjoyable by promoting healthy food,
            hygiene and student satisfaction.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="about-contact">
        <span className="about-label">COME AND VISIT US</span>
        <h2>Visit KPRIT</h2>

        <div className="contact-container">

          <div className="contact-card">
            <span>📍</span>
            <p>Ghanpur, Ghatkesar, Hyderabad, Telangana</p>
          </div>

          <div className="contact-card">
            <span>📞</span>
            <p>+91 95420 42666</p>
          </div>

          <div className="contact-card">
            <span>✉️</span>
            <p>info@kpritech.ac.in</p>
          </div>

        </div>

        <a
          href="https://kpritech.ac.in/"
          target="_blank"
          rel="noreferrer"
          className="college-btn"
        >
          Visit Official College Website →
        </a>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <h2>🍽️ KPRIT Cafeteria</h2>
        <p>Good Food, Great Taste, Happy Campus!</p>
        <p>© 2026 KPRIT Cafeteria</p>
      </footer>

    </div>
  );
}

export default Aboutus;
