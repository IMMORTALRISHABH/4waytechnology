import React from "react";
import "./Sidebar.css";
import { FaHome, FaComments, FaLayerGroup, FaSignInAlt, FaPlus } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h1 className="logo">FamousGPT.ai</h1>
      <button className="create-btn">
        <FaPlus /> Create
      </button>

      <ul className="nav">
        <li><FaHome /> Home</li>
        <li><FaComments /> All Chats</li>
        <li><FaLayerGroup /> My Creations</li>
      </ul>

      <button className="signin-btn">
        <FaSignInAlt /> Sign in
      </button>
    </div>
  );
};

export default Sidebar;
