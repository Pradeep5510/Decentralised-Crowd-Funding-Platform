import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <div className="header">
      <div className="title">
        <h1>Decentralised Crowd-Funding Platform</h1>
      </div>
      <div className="navbar">
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/create">Create Campaign</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>
      </div>
    </div>
  );
}

export default Header;
