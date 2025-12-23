// fileName: Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getUserRole } from '../utils/auth';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logo from '../assets/imgs/LOGOO.png';
import './nav.css';
import { FaPowerOff} from "react-icons/fa";




const navbar = () => {
  const userRole = getUserRole();
  const location = useLocation();


  let navItems = [];

  if (userRole === 'admin') {
    navItems = [
      { path: "/add-posts", label: "Add post" },
      { path: "/verify-company", label: "verify Company" },

    ];
  } else if (userRole === 'company') {
    navItems = [
      { path: "/my-services", label: "MyServices" },
      { path: "/my-profile", label: "Profile" },
      // { path: "/requests", label: "Request Service" },
      { path: "/Myproducts", label: "My product" },
      { path: "/my-orders", label: "My Orders" },
    ];
  } else if (userRole === 'buyer') {
    navItems = [
      { path: "/equipments", label: "Equipments" },
      { path: "/maintainance", label: "Maintainance" },
      { path: "/transportation", label: "Transportation" },
      { path: "/all-companies", label: "All Companies" },
    ];
  }



  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = '/';
  };

  if (navItems.length === 0 && !userRole) {
    return null;
  }

  const activeLinkColor = '#FF7A30';
  const defaultLinkColor = 'white';


  return (
    <Navbar expand="lg" className=" header navbar-dark" style={{ padding: '10px 20px' }}>
      <Container fluid>
        {/* اللوغو  */}
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-5">
          <img
            src={logo}
            alt="Logo"
            style={{ height: '60px', width: 'auto' }}
          />
        </Navbar.Brand>


        <Navbar.Brand as={Link} to="/" className="fw-bold fs-5">

        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="ms-auto ">

            {navItems.map((item) => (
              <Nav.Link
                key={item.path}
                as={Link}
                to={item.path}
                active={location.pathname === item.path}
                style={{
                  color: location.pathname === item.path ? activeLinkColor : defaultLinkColor,
                  backgroundColor: 'transparent',
                }}
              >
                {item.label}
              </Nav.Link>
            ))}


            {userRole && (
              <NavDropdown
                title={<FaPowerOff />} 
                id="user-nav-dropdown"
                align="end"
                className="text-white"
                menuVariant="blue"
              >

                <NavDropdown.Item
                  onClick={handleLogout}
                  className="text-danger"
                >
                  LOG OUT
                </NavDropdown.Item>
              </NavDropdown>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default navbar;