import React from "react";
import "../assets/css/OurApproach.css";
import woman from "../assets/images/Business.png";
import meeting from "../assets/images/BusinessMeeting.png";

const OurApproach = () => (
  <section className="approach-section">
    <div className="approach-content">
      <img src={woman} alt="Team discussion" className="approach-image left" />
      <div className="approach-text-container">
        <h2 className="approach-heading">OUR APPROACH</h2>
        <p className="approach-lead">
          At Silveor Optimist Pvt Ltd, our mission is to provide our clients with honesty,
          integrity, and high-quality services. As a lead-generation company based in India,
          we prioritize quality over quantity and strive to be one of the best in our industry.
        </p>
        <p className="approach-text">
          We are dedicated to delivering value to a diverse range of clients including Media
          Agencies, Marketing Companies, Publishers, and Technology Companies worldwide.
          Our expertise spans various segments such as software services and products,
          automation, web development, and business intelligence. Our services are tailored
          to meet and exceed our client's expectations while optimizing cost-savings and
          accelerating ROI, resulting in high client satisfaction.
        </p>
      </div>
      <img src={meeting} alt="Business meeting" className="approach-image right" />
    </div>
    <blockquote className="approach-quote">
      "WE DON'T GENERATE LEADS, WE IDENTIFY PROSPECTS THAT ARE IN NEED OF YOUR SOLUTIONS."
    </blockquote>
  </section>
);

export default OurApproach;
