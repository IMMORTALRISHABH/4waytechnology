import React from "react";
import Sidebar from "./components/sidenavbar/Sidebar";
import Header from "./components/topnavbar/Header";
import TopSection from "./components/mainsection/Mainsection";
import CardGrid from "./components/cardgrid/Cardgrid";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="content">
          <TopSection />
          <CardGrid />
        </div>
      </div>
    </div>
  );
}

export default App;
