import React from 'react'; // Used to import the React library.
import './Aboutus.css'; // Used to import CSS styles for the Aboutus component.

function Aboutus() { // Used to create an Aboutus functional component.

  const cafeteriaImage =
    "https://kpritech.ac.in/wp-content/uploads/2025/11/Cafeteria-1-scaled.jpeg"; // Used to store the cafeteria image URL in a variable.

  return ( // Used to return JSX content to display on the webpage.
    <div className="about-page"> {/* Used to create the main About page container. */}

      {/* HEADER */}
      <header className="about-header"> {/* Used to create the header section of the cafeteria page. */}
        <h1>🍽️ KPRIT Cafeteria</h1> {/* Used to display the cafeteria name as the main heading. */}
        <p>Fresh Food • Healthy Life • Happy Students</p> {/* Used to display the cafeteria slogan. */}
        <span className="established">✦ ESTABLISHED IN 2026 ✦</span> {/* Used to display the cafeteria establishment year. */}
      </header>

      {/* HERO SECTION */}
      <section className="about-hero"> {/* Used to create the main introduction section. */}
        <div className="about-content"> {/* Used to create a container for the introduction content. */}
          <span className="about-label">WELCOME TO KPRIT</span> {/* Used to display a welcome label. */}

          <h1>About Our Cafeteria</h1> {/* Used to display the main cafeteria heading. */}

          <p> {/* Used to display introductory information about the cafeteria. */}
            Welcome to KPRIT Cafeteria, a place where
            students and staff can enjoy food during
            their busy college days.
          </p>

          <p> {/* Used to display information about food quality and the dining environment. */}
            We focus on providing healthy, hygienic
            and delicious food in a comfortable
            campus environment.
          </p>

          <a href="#about-features" className="explore-btn"> {/* Used to navigate to the cafeteria features section when clicked. */}
            Explore Our Cafeteria →
          </a>
        </div>

        <div className="about-image-wrapper"> {/* Used to create a container for the cafeteria image and its decorations. */}
          <img
            src={cafeteriaImage} // Used to display the cafeteria image stored in the cafeteriaImage variable.
            alt="Actual KPRIT Cafeteria" // Used to provide alternative text for the cafeteria image.
            className="about-main-image" // Used to apply CSS styles to the main cafeteria image.
          />

          <div className="image-caption"> {/* Used to create a caption section below the image. */}
            <span>📍</span> {/* Used to display a location symbol. */}
            <div> {/* Used to group the cafeteria name and description. */}
              <strong>KPRIT Cafeteria</strong> {/* Used to display the cafeteria name in bold. */}
              <small>Our Campus Dining Space</small> {/* Used to display a small description below the cafeteria name. */}
            </div>
          </div>

          <div className="image-decoration"></div> {/* Used to create a decorative element around the cafeteria image. */}
        </div>
      </section>

      {/* HIGHLIGHT STRIP */}
      <section className="about-highlights"> {/* Used to create a section highlighting cafeteria facilities. */}
        <div className="highlight-item"> {/* Used to create an individual highlight item. */}
          <span>🥗</span> {/* Used to display a food-related icon. */}
          <h3>Fresh Food</h3> {/* Used to display the Fresh Food heading. */}
          <p>Delicious food choices</p> {/* Used to display information about food choices. */}
        </div>

        <div className="highlight-item"> {/* Used to create another highlight item. */}
          <span>✨</span> {/* Used to display a cleanliness-related icon. */}
          <h3>Hygienic</h3> {/* Used to display the Hygiene heading. */}
          <p>Clean dining environment</p> {/* Used to describe the clean dining environment. */}
        </div>

        <div className="highlight-item"> {/* Used to create another highlight item. */}
          <span>🍱</span> {/* Used to display a food variety icon. */}
          <h3>Food Variety</h3> {/* Used to display the Food Variety heading. */}
          <p>Multiple food options</p> {/* Used to describe the available food options. */}
        </div>

        <div className="highlight-item"> {/* Used to create another highlight item. */}
          <span>❤️</span> {/* Used to display a heart icon. */}
          <h3>Student Friendly</h3> {/* Used to display the Student Friendly heading. */}
          <p>A place to relax and enjoy</p> {/* Used to describe the comfortable environment for students. */}
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story"> {/* Used to create a section describing the cafeteria story. */}
        <div className="story-image"> {/* Used to create a container for the cafeteria story image. */}
          <img
            src={cafeteriaImage} // Used to display the cafeteria image from the cafeteriaImage variable.
            alt="KPRIT cafeteria serving counter" // Used to provide alternative text for the image.
          />
          <div className="story-image-text"> {/* Used to display text over the cafeteria image. */}
            A Place for Every Campus Break
          </div>
        </div>

        <div className="story-content"> {/* Used to create a container for the cafeteria story content. */}
          <span className="about-label">OUR JOURNEY</span> {/* Used to display the Our Journey label. */}
          <h2>Our Story</h2> {/* Used to display the Our Story heading. */}

          <p> {/* Used to display the history and purpose of the cafeteria. */}
            KPRIT Cafeteria is an important part of
            campus life at Kommuri Pratap Reddy
            Institute of Technology, Ghatkesar,
            Hyderabad. It provides a place for students
            and staff to take a break, enjoy meals
            and spend time with friends.
          </p>

          <div className="story-quote"> {/* Used to create a section for displaying a cafeteria quote. */}
            "Good food makes every campus day better!"
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="about-features" id="about-features"> {/* Used to create the cafeteria features section with an ID for navigation. */}
        <span className="about-label">OUR SPECIALITIES</span> {/* Used to display the Our Specialities label. */}
        <h2>Why Choose Our Cafeteria?</h2> {/* Used to display the cafeteria features heading. */}

        <p className="feature-subtitle"> {/* Used to display a subtitle about the cafeteria features. */}
          Making every campus food experience special.
        </p>

        <div className="feature-container"> {/* Used to arrange all feature cards. */}

          <div className="feature-card"> {/* Used to create an individual feature card. */}
            <div className="feature-icon">🥗</div> {/* Used to display the healthy food icon. */}
            <h3>Healthy Food</h3> {/* Used to display the Healthy Food heading. */}
            <p>Food options for everyday campus dining.</p> {/* Used to describe the available healthy food options. */}
          </div>

          <div className="feature-card"> {/* Used to create another feature card. */}
            <div className="feature-icon">✨</div> {/* Used to display the hygiene icon. */}
            <h3>Hygiene</h3> {/* Used to display the Hygiene heading. */}
            <p>Focus on clean and hygienic food.</p> {/* Used to describe the importance of cleanliness. */}
          </div>

          <div className="feature-card"> {/* Used to create another feature card. */}
            <div className="feature-icon">🍽️</div> {/* Used to display the food variety icon. */}
            <h3>Food Variety</h3> {/* Used to display the Food Variety heading. */}
            <p>Vegetarian and non-vegetarian menu options.</p> {/* Used to describe the available vegetarian and non-vegetarian foods. */}
          </div>

          <div className="feature-card"> {/* Used to create another feature card. */}
            <div className="feature-icon">😊</div> {/* Used to display the student-friendly icon. */}
            <h3>Student Friendly</h3> {/* Used to display the Student Friendly heading. */}
            <p>A convenient place for campus breaks.</p> {/* Used to describe the convenient dining environment for students. */}
          </div>

        </div>
      </section>

      {/* MISSION */}
      <section className="about-message"> {/* Used to create the mission section of the cafeteria. */}
        <div className="mission-content"> {/* Used to create a container for mission information. */}
          <span>💜 OUR PURPOSE</span> {/* Used to display the Our Purpose label. */}
          <h2>Our Mission</h2> {/* Used to display the mission heading. */}

          <p> {/* Used to display the cafeteria mission statement. */}
            Our mission is to make campus dining
            enjoyable by promoting healthy food,
            hygiene and student satisfaction.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="about-contact"> {/* Used to create the cafeteria contact section. */}
        <span className="about-label">COME AND VISIT US</span> {/* Used to display an invitation to visit the cafeteria. */}
        <h2>Visit KPRIT</h2> {/* Used to display the Visit KPRIT heading. */}

        <div className="contact-container"> {/* Used to arrange all contact information cards. */}

          <div className="contact-card"> {/* Used to create a card for the college address. */}
            <span>📍</span> {/* Used to display the location icon. */}
            <p>Ghanpur, Ghatkesar, Hyderabad, Telangana</p> {/* Used to display the college address. */}
          </div>

          <div className="contact-card"> {/* Used to create a card for the contact number. */}
            <span>📞</span> {/* Used to display the phone icon. */}
            <p>+91 95420 42666</p> {/* Used to display the college contact number. */}
          </div>

          <div className="contact-card"> {/* Used to create a card for the email address. */}
            <span>✉️</span> {/* Used to display the email icon. */}
            <p>info@kpritech.ac.in</p> {/* Used to display the college email address. */}
          </div>

        </div>

        <a
          href="https://kpritech.ac.in/" // Used to provide the official college website URL.
          target="_blank" // Used to open the college website in a new browser tab.
          rel="noreferrer" // Used to prevent the new page from accessing referrer information.
          className="college-btn" // Used to apply CSS styles to the college website button.
        >
          Visit Official College Website →
        </a>
      </section>

      {/* FOOTER */}
      <footer className="about-footer"> {/* Used to create the footer section at the bottom of the page. */}
        <h2>🍽️ KPRIT Cafeteria</h2> {/* Used to display the cafeteria name. */}
        <p>Good Food, Great Taste, Happy Campus!</p> {/* Used to display the cafeteria slogan. */}
        <p>© 2026 KPRIT Cafeteria</p> {/* Used to display the copyright information. */}
      </footer>

    </div>
  );
}

export default Aboutus; // Used to export the Aboutus component so it can be imported into other files.