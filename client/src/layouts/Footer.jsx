import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
// Importing social media icons
import { FaPhone, FaEnvelope, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    // Styling: Dark background (bg-dark) and white text (text-white)
    // Fixed positioning at the bottom is usually handled by the main layout wrapper/container,
    // but here we ensure it sticks to the bottom of the content area.
    <footer className=" text-white pt-4 pb-4 mt-auto" style={{backgroundColor:"#465C88"}}> {/* mt-auto helps push content down in a flex layout */}
      <Container>
        <Row className="mb-4">
          
          {/* 1. About Us Section */}
          <Col md={4} className="mb-3">
            <h5 className="text-warning1 mb-3" style={{color: "#FF7A30"}}>About Us</h5>
            <p style={{fontSize: '0.9rem'}}>
              We provide comprehensive and diverse navigation services, including shipment tracking, analysis of sea and air routes, and efficient supply chain management. Our mission is to facilitate international transport and trade.
            </p>
          </Col>

          {/* 2. Contact Us Section */}
          <Col md={4} className="mb-3">
            <h5 className="text-warning1 mb-3"  style={{color: "#FF7A30"}}>Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <FaPhone className="me-2 text-info" /> 
                <a href="tel:+966500000000" className="text-white text-decoration-none">
                  +966 500 000 000
                </a>
              </li>
              <li className="mb-2">
                <FaEnvelope className="me-2 text-info" /> 
                <a href="mailto:info@yourdomain.com" className="text-white text-decoration-none">
                  info@yourdomain.com
                </a>
              </li>
            </ul>

            {/* Social Media Icons */}
            <div className="mt-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white me-3 fs-4">
                <FaFacebook />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white me-3 fs-4">
                <FaTwitter />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white me-3 fs-4">
                <FaInstagram />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white fs-4">
                <FaLinkedin />
              </a>
            </div>
          </Col>
   
          {/* 3. Map Section */}
          <Col md={4} className="mb-3">
            <h5 className="text-warning1 mb-3" style={{color: "#FF7A30"}}>Our Location</h5>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52364.9885009197!2d35.92389065754117!3d34.88607240815553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15217e77890fb9a3%3A0xa072a491096e24b!2z2LfYsdi32YjYs9iMINiz2YjYsdmK2Kc!5e0!3m2!1sar!2sro!4v1765441508766!5m2!1sar!2sro"
              width="100%" 
              height="200" 
              style={{border: 0, borderRadius: '5px'}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </Col>
        </Row>

        {/* Separator Line */}
        <hr className="bg-secondary" />

        {/* Copyright */}
        <Row>
          <Col className="text-center">
            <p className="m-0 py-2" style={{fontSize: '0.8rem'}}>
              &copy; {new Date().getFullYear()} All rights reserved to MARINE-CO.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;