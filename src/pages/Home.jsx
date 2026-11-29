import profilePhoto from "../assets/aarchi.jpg";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home page-container">
      <div className="home-content">
        <div className="availability">
          <span className="green-dot"></span>
          MCA STUDENT · OPEN TO OPPORTUNITIES
        </div>

        <p className="eyebrow">HELLO, I'M AARCHI VIVEK SURVE</p>

        <h1>
          Designing my
          <br />
          <span>own digital</span>
          <br />
          journey<span className="accent-dot">.</span>
        </h1>

        <p className="home-description">
          A curious mind, a creative thinker and an aspiring
          IT professional. I love exploring technology and
          turning ideas into meaningful digital experiences.
        </p>

        <div className="home-buttons">
          <Link to="/projects" className="btn-primary">
            Explore My Work <span>↗</span>
          </Link>

          <Link to="/about" className="btn-outline">
            More About Me
          </Link>
        </div>

        <div className="home-social">
          <span>BASED IN INDIA</span>
          <span className="social-line"></span>
          <span>CREATIVE · CURIOUS · CONSTANTLY LEARNING</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-card">
          <div className="hero-card-top">
            <span>PORTFOLIO / 2026</span>
            <span>✳</span>
          </div>

          <div className="hero-photo">
         <img src={profilePhoto} alt="Aarchi Vivek Surve" />
          </div>

          <div className="hero-card-bottom">
            <div>
              <h3>Aarchi Surve</h3>
              <p>Learning. Creating. Growing.</p>
            </div>
            <span className="hero-arrow">↗</span>
          </div>
        </div>

        <div className="floating-note">
          <span>✦</span> Always evolving
        </div>

        <div className="hero-number">01 / 05</div>
      </div>
    </main>
  );
}

export default Home;
