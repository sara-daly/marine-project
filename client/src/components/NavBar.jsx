import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/imgs/logo.png";

const Navbar = () => {
  return (
    <nav style={navStyle}>

      <div>
        <h1 style={{ margin: 0 }}>CRAFTOUS</h1>
      </div>

      <div style={links}>
        <Link to="/my-profile" style={linkStyle}>My Profile</Link>
        <Link to="/all-orders" style={linkStyle}>Orders</Link>
        <Link to="/my-products" style={linkStyle}>My Products</Link>
      </div>

      <div>
        <img src={logo} alt="Logo" style={{ height: "70px", marginTop: "10px" }} />
      </div>
    </nav>
  );
};

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0px 20px 10px",
  backgroundColor: "white",
  color: "#e95a61"
};

const linkStyle = {
  textDecoration: "none",
  color: "#e95a61",
  fontWeight: "bold",
  fontSize: "20px",
  margin: "0 1px"
};

const links = {
  display: "flex",
  gap: "30px"
}

export default Navbar;
