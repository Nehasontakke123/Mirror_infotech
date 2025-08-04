// src/components/B2BServices.jsx
import React from "react";
import "../assets/css/B2BServices.css";
import backgroundImg from "../assets/images/imagesb2.png"; // Replace with your actual image

const B2BServices = () => {
  return (
    <section
      className="b2b-hero"
      style={{ backgroundImage: `url(${backgroundImg})` }}
    >
      <div className="b2b-overlay">
        <div className="b2b-content">
          <h2 className="b2b-title">
            B2B <br />
            SERVICES
          </h2>
          <h3 className="b2b-subtitle">B2B Demand Generation Services</h3>
          <p className="b2b-text">
            We start B2B Lead generation services by identifying audiences and
            addressing every funnel of the conversion process.
          </p>
          <p className="b2b-text">
            We work as a long-term partner and act as an extension of our
            client’s in-house team.
          </p>
        </div>
      </div>
    </section>
  );
};

export default B2BServices;
