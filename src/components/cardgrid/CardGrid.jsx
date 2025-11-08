import React from "react";
import "./CardGrid.css";
import Card from "../card/Card";
import { FaFilter, FaSort } from "react-icons/fa";
import girl1 from "../../assets/images.jpeg"
import girl2 from "../../assets/actress-pictures-o83jy9l56xbeo8l0.jpg"
import girl3 from "../../assets/6584173753317c29cf4003888f7f916b.webp"
import girl4 from "../../assets/affcab241a8671145899695a576b6f31cd94b.avif"
const CardGrid = () => {
  return (
    <div className="cardgrid">
      <div className="grid-controls">
        <button><FaFilter /> Filter</button>
        <button><FaSort /> Sort</button>
      </div>

      <div className="grid">
        <Card image={girl4}/>
        <Card image={girl2}/>
        <Card image={girl3}/>
        <Card image={girl1}/>
        <Card image={girl4}/>
        <Card image={girl3}/>
        <Card image={girl1}/>
        <Card image={girl4}/>
        <Card image={girl3}/>
        <Card image={girl1}/>
     
      </div>
    </div>
  );
};

export default CardGrid;
