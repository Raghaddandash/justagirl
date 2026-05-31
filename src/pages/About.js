import { Link } from "react-router-dom";
import aboutImg from "../assets/about.webp";
import "../styles/About.css";

function About() {
  return (
    <div className="about-page">
      <div className="about-header">
        <p className="subtitle">our little story</p>
        <h1>About Us</h1>
      </div>

      <div className="about-content">
        <div className="about-text-box">
          <h2>Just A Girl Boutique is a small online shop made with love.</h2>
          <p>
            We started justagirl because we believe the little things deserve to
            be beautiful, your morning cup, your desk corner, the shelf you
            glance at a hundred times a day. We offer cute and aesthetic products
            for girls who love a soft, curated life.
          </p>
          <p>
            Each item is chosen by hand, checked for quality, and wrapped to feel
            like a little present. From Beirut, with love, to all over Lebanon.
          </p>
          <Link to="/shop" className="btn-pink">
            Explore the shop
          </Link>
        </div>

        <div className="about-image">
          <div className="blob"></div>
          <img src={aboutImg} alt="aesthetic flatlay" />
        </div>
      </div>

      <div className="values">
        <div className="value-card">
          <div className="value-icon">🎀</div>
          <h3>Made with love</h3>
          <p>Every piece is hand-picked and packed like a gift.</p>
        </div>
        <div className="value-card">
          <div className="value-icon">🌸</div>
          <h3>Aesthetic first</h3>
          <p>Soft, coquette, and curated for your cozy space.</p>
        </div>
        <div className="value-card">
          <div className="value-icon">🚚</div>
          <h3>All over Lebanon</h3>
          <p>Fast delivery to your door, wherever you are.</p>
        </div>
      </div>
    </div>
  );
}

export default About;