import React from "react";
import "./Mainsection.css";
import girl1 from "../../assets/images.jpeg"
import girl2 from "../../assets/actress-pictures-o83jy9l56xbeo8l0.jpg"
import girl3 from "../../assets/6584173753317c29cf4003888f7f916b.webp"


const Mainsection = () => {
  return (
    <div className="hero">
      <div className="hero-text">
        <h2>Design Your Ideal Companion</h2>
        <p>
          Tailor her look, traits, and past. Connect through dates, discover her story, and build your unique bond.
        </p>
        <button>Sign in</button>
      </div>

      <div className="hero-images">
        <div className="img-box">
          <img src={girl1} alt="character 1" />
        </div>
        <div className="img-box">
          <img src={girl2} alt="character 2" />
        </div>
        <div className="img-box">
          <img src={girl3} alt="character 3" />
        </div>
      </div>
    </div>
  );
};

export default Mainsection;
