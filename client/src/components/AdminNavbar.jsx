// AdminNavbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import './AdminNavbar.css'; // Optional CSS file
import logo from "../assets/imgs/logo.png"

const AdminNavbar = () => {
  return (
    <nav className="admin-navbar">
      <div className="logo">
      <img src={logo} className='imglogo'></img>
      </div>

       <div className="word2">
            <span>C</span>
            <span>R</span>
            <span>A</span>
            <span>F</span>
            <span>T</span>
            <span>O</span>
            <span>U</span>
            <span>S</span>
          </div>
          <div className="link">
      <Link to="/verify-artisans" className="nav-link">Verify Artisans</Link>
      <Link to="/orders-dashboard" className="nav-link">Orders Dashboard</Link>
      <Link to="/ratings-dashboard" className="nav-link">Ratings Dashboard</Link>
      {/* Add more admin links as needed */}
      </div>
    </nav>
  );
};

export default AdminNavbar;