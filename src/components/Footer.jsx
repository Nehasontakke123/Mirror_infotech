import React from "react";
import "../assets/css/Footer.css";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="contact-section">
      {/* <h2 className="contact-heading">Contact Us</h2> */}
      <div className="contact-grid">
        <div className="contact-info">
          <div>
            <h3 className="section-title green">USA Office</h3>
            <p>30 N Gould St STE ST R<br />Sheridan, WY 82801</p>
            <p>+1 (279) 279-3559</p>
            <p>Info@silveorooptimist.com</p>
          </div>

          <div className="spacer" />

          <div>
            <h3 className="section-title green">India Office</h3>
            <p>
              7th Floor, Vision One, Bhumkar Chowk Rd, above Decathlon,<br />
              Wakad, Pune 411033
            </p>
            <p>+91 8390850009</p>
            <p>+91 8668207124</p>
            <p>Info@silveorooptimist.com</p>
          </div>

          <div className="social">
            <h4 className="section-title">Follow Us</h4>
            <div className="icons">
              <FaInstagram className="icon" />
              <FaFacebook className="icon" />
              <FaLinkedin className="icon" />
            </div>
          </div>
        </div>

        <div className="contact-links">
          <h3 className="section-title green">B2B</h3>
          <ul>
            <li><a href="#">Marketing Qualified Leads</a></li>
            <li><a href="#">Content Syndication</a></li>
            <li><a href="#">Email Marketing Services</a></li>
            <li><a href="#">Account Based Marketing</a></li>
            <li><a href="#">Appointment Setting</a></li>
            <li><a href="#">B2B Live Transfer's</a></li>
            <li><a href="#">Sales Qualified Leads</a></li>
            <li><a href="#">Contact Discovery</a></li>
            <li><a href="#">Data Appending</a></li>
            <li><a href="#">Data Cleansing & Verification</a></li>
          </ul>
        </div>

        <div className="contact-form">
          <h3 className="section-title green">Get in Touch</h3>
          <form>
            <div className="input-row">
              <input type="text" placeholder="First name" />
              <input type="text" placeholder="Last name" />
            </div>
            <input type="email" placeholder="Email *" />
            <textarea placeholder="Write a message" rows="4" />
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Footer;
