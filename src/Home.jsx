import React from 'react'; // Used to import the React library.
import './Home.css'; // Used to import CSS styles for the Home component.

function Home() { // Used to create a Home functional component.
  return ( // Used to return JSX content to display on the webpage.
    <div className="home"> {/* Used to create the main home page container. */}

      <section className="hero" id="home"> {/* Used to create the main welcome section of the home page. */}
        <h1>Welcome to KPRIT</h1> {/* Used to display the main heading. */}
        <h2>Kommuri Pratap Reddy Institute of Technology</h2> {/* Used to display the full name of the college. */}
        <p>Imagine. Innovate. Inspire.</p> {/* Used to display the college slogan. */}
        <a href="#about" className="btn">Explore College</a> {/* Used to navigate to the About Our College section when clicked. */}
      </section>

      <section className="college-image"> {/* Used to create a section for displaying the college image. */}
        <img
          src="https://images.openai.com/static-rsc-4/b6oU6-xFpEbWmO22-BI8XqRLypRi_9u867E8itBahBIjMR4ATzjo77QN9IZeLgQHlx0mEA51HrqoFOLjfyH-sVXPJZTIkj_q3D00N8N35WcM9Y-eeXuyHBqJm74X7xrNMphtWznK4Zu_GusapcT4GHl0dz1ae0VtJyJpbbwUYQQRk7mol4ChKLYGXthy5NZF?purpose=fullsize" // Used to provide the URL of the college image.
          alt="KPRIT College Campus" // Used to provide alternative text for the college image.
        />
      </section>

      <section className="about" id="about"> {/* Used to create the About Our College section with an ID for navigation. */}
        <h2>About Our College</h2> {/* Used to display the About section heading. */}
        <p> {/* Used to display information about the college in paragraph format. */}
          Kommuri Pratap Reddy Institute of Technology (KPRIT)
          was established in 2008 at Ghanpur, Ghatkesar,
          Hyderabad, Telangana. It is an autonomous institution
          affiliated with JNTU Hyderabad and approved by AICTE.
          The college focuses on quality education, innovation,
          technical skills and overall student development.
        </p>
      </section>

      <section id="courses"> {/* Used to create a section for displaying available courses. */}
        <h2>Our Courses</h2> {/* Used to display the courses heading. */}
        <div className="cards"> {/* Used to arrange all course cards. */}
          <div className="card">Computer Science Engineering</div> {/* Used to display the Computer Science Engineering course. */}
          <div className="card">CSE - AI & ML</div> {/* Used to display the CSE AI and ML course. */}
          <div className="card">Electronics & Communication</div> {/* Used to display the Electronics and Communication course. */}
          <div className="card">Civil Engineering</div> {/* Used to display the Civil Engineering course. */}
        </div>
      </section>

      <section id="facilities"> {/* Used to create a section for displaying college facilities. */}
        <h2>Our Facilities</h2> {/* Used to display the facilities heading. */}
        <div className="cards"> {/* Used to arrange all facility cards. */}
          <div className="card">📚 Digital Library</div> {/* Used to display the Digital Library facility. */}
          <div className="card">💻 Computer Labs</div> {/* Used to display the Computer Labs facility. */}
          <div className="card">🏏 Sports Facilities</div> {/* Used to display the Sports Facilities. */}
          <div className="card">🏠 Hostel Facilities</div> {/* Used to display the Hostel Facilities. */}
          <div className="card">🚌 Transportation</div> {/* Used to display the Transportation facility. */}
          <div className="card">🎓 Placement Support</div> {/* Used to display the Placement Support facility. */}
        </div>
      </section>

      <section className="why"> {/* Used to create a section explaining why students should choose KPRIT. */}
        <h2>Why Choose KPRIT?</h2> {/* Used to display the Why Choose KPRIT heading. */}
        <p> {/* Used to display the advantages of studying at KPRIT. */}
          KPRIT provides a green campus, modern laboratories,
          experienced faculty, technical activities and
          opportunities for students to develop their careers.
        </p>
      </section>

      <section id="contact" className="contact"> {/* Used to create the Contact Us section. */}
        <h2>Contact Us</h2> {/* Used to display the contact heading. */}
        <p>📍 Ghanpur, Ghatkesar, Hyderabad, Telangana</p> {/* Used to display the college address. */}
        <p>📞 +91 95420 42666</p> {/* Used to display the college contact number. */}
        <p>✉ info@kpritech.ac.in</p> {/* Used to display the college email address. */}
        <p>🌐 www.kpritech.ac.in</p> {/* Used to display the college website. */}
      </section>

      <footer> {/* Used to create the footer section at the bottom of the page. */}
        <h3>KPRIT</h3> {/* Used to display the college name. */}
        <p>Imagine. Innovate. Inspire.</p> {/* Used to display the college slogan. */}
        <p>© 2008 KPRIT. All Rights Reserved.</p> {/* Used to display the copyright information. */}
      </footer>

    </div>
  );
}

export default Home; // Used to export the Home component so it can be imported into other files.