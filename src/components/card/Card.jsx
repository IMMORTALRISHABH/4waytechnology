import React from "react";
import "./Card.css";
import { FaEye, FaHeart } from "react-icons/fa";

const Card = ({ image }) => {
  return (
    <div className="card">
      <img src={image} alt="character" />
      <div className="card-info">
        <h3>Scarlett Johansson</h3>
        <p>Viking inspired Scarlett roaming in the desert...</p>
        <div className="card-stats">
          <span><FaEye /> 22k</span>
          <span><FaHeart /> 77k</span>
        </div>
      </div>
    </div>
  );
};

export default Card;
