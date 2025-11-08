import React from "react";
import "./Header.css";
import { FaSearch } from "react-icons/fa";

const Header = () => {
  return (
    <header className="header">
      <div className="search-bar">
        <FaSearch className="icon" />
        <input type="text" placeholder="Search" />

        <button className="img-btn">
          <img
            src="https://cdn4.vectorstock.com/i/1000x1000/90/23/login-and-enter-simple-modern-icon-design-vector-30109023.jpg"
            alt="login"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;
