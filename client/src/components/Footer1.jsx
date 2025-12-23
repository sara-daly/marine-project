import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import './Footer1.css'

import FAQ from "./FAQItem"; 
function Footer1() {
    return (
        <footer>
            {/* Social Media Icons */}
            <div>  <div className="socialContainer">
                <a href="https://facebook.com" className="icon" target="_blank" rel="noopener noreferrer" >
                    <FaFacebook />
                </a>
                <a href="https://twitter.com" target="_blank" className="icon" rel="noopener noreferrer">
                    <FaTwitter />
                </a>
                <a href="https://instagram.com" target="_blank" className="icon" rel="noopener noreferrer" >
                    <FaInstagram />
                </a>
                <a href="https://linkedin.com" target="_blank" className="icon" rel="noopener noreferrer" >
                    <FaLinkedin />
                </a>
            </div>

            {/* Copyright */}
            <p>
                ©All rights reserved.
            </p>
            </div>
          

            <FAQ />
        </footer>
    );
}
export default Footer1;
