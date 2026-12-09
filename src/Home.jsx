
import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">

      <section className="hero" id="home">
        <h1>Welcome to KPRIT</h1>
        <h2>Kommuri Pratap Reddy Institute of Technology</h2>
        <p>Imagine. Innovate. Inspire.</p>
        <a href="#about" className="btn">Explore College</a>
      </section>

      <section className="college-image">
        <img
          src="https://images.openai.com/static-rsc-4/b6oU6-xFpEbWmO22-BI8XqRLypRi_9u867E8itBahBIjMR4ATzjo77QN9IZeLgQHlx0mEA51HrqoFOLjfyH-sVXPJZTIkj_q3D00N8N35WcM9Y-eeXuyHBqJm74X7xrNMphtWznK4Zu_GusapcT4GHl0dz1ae0VtJyJpbbwUYQQRk7mol4ChKLYGXthy5NZF?purpose=fullsize"
          alt="KPRIT College Campus"
        />
      </section>

      <section className="about" id="about">
        <h2>About Our College</h2>
        <p>
          Kommuri Pratap Reddy Institute of Technology (KPRIT)
          was established in 2008 at Ghanpur, Ghatkesar,
          Hyderabad, Telangana. It is an autonomous institution
          affiliated with JNTU Hyderabad and approved by AICTE.
          The college focuses on quality education, innovation,
          technical skills and overall student development.
        </p>
      </section>

      <section id="courses">
        <h2>Our Courses</h2>
        <div className="cards">
          <div className="card">Computer Science Engineering</div>
          <div className="card">CSE - AI & ML</div>
          <div className="card">Electronics & Communication</div>
          <div className="card">Civil Engineering</div>
        </div>
      </section>

      <section id="facilities">
        <h2>Our Facilities</h2>
        <div className="cards">
          <div className="card">📚 Digital Library</div>
          <div className="card">💻 Computer Labs</div>
          <div className="card">🏏 Sports Facilities</div>
          <div className="card">🏠 Hostel Facilities</div>
          <div className="card">🚌 Transportation</div>
          <div className="card">🎓 Placement Support</div>
        </div>
      </section>

      <section className="why">
        <h2>Why Choose KPRIT?</h2>
        <p>
          KPRIT provides a green campus, modern laboratories,
          experienced faculty, technical activities and
          opportunities for students to develop their careers.
        </p>
      </section>

      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p>📍 Ghanpur, Ghatkesar, Hyderabad, Telangana</p>
        <p>📞 +91 95420 42666</p>
        <p>✉ info@kpritech.ac.in</p>
        <p>🌐 www.kpritech.ac.in</p>
      </section>

      <footer>
        <h3>KPRIT</h3>
        <p>Imagine. Innovate. Inspire.</p>
        <p>© 2008 KPRIT. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
