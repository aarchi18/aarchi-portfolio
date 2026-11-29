
import { Link } from "react-router-dom";
import profilePhoto from "../assets/aarchi.jpg";

function About() {
  return (
    <main className="page-container inner-page">
      <p className="eyebrow">GET TO KNOW ME / 01</p>
      <h1 className="section-heading">
        A little about <span>my journey.</span>
      </h1>

      <div className="about-layout">
       <div className="about-card">
       <div className="about-photo">
       <img src={profilePhoto} alt="Aarchi Vivek Surve" />
     </div>
     <p>CURIOUS MIND. CREATIVE SOUL.</p>
     </div>

        <div className="about-text">
          <h2>Hello there! I'm Aarchi.</h2>

          <p>
            I'm a Bachelor of Computer Applications graduate
            currently pursuing my Master of Computer
            Applications at Late Bhausaheb Hiray.
          </p>

          <p>
            I'm interested in technology, web design and
            creating user-friendly digital experiences.
            I enjoy learning new tools, exploring ideas
            and working on projects that solve real problems.
          </p>

          <p>
            My journey is all about continuous learning,
            discovering my strengths and building a career
            in the IT industry.
          </p>

          <Link to="/contact" className="btn-primary">
            Let's Connect ↗
          </Link>
        </div>
      </div>

      <div className="education-grid">
        <div className="info-card">
          <span>01 / EDUCATION</span>
          <h3>Bachelor of Computer Applications</h3>
          <p>Graduated</p>
        </div>

        <div className="info-card">
          <span>02 / CURRENTLY PURSUING</span>
          <h3>Master of Computer Applications</h3>
          <p>Late Bhausaheb Hiray</p>
        </div>
      </div>
    </main>
  );
}

export default About;
