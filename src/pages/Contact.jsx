import React from "react";
import "../assets/css/ContactUs.css";

const ContactUs = () => {
  return (
    <div className="contact-container">
      <div className="contact-box">
        <h2 className="contact-heading">Hello.</h2>
        <p className="contact-subheading">
          Let's work together to build relationships, deliver value, and take
          your business to a whole new level.
        </p>
        <h3 className="contact-question">How Can We Help?</h3>

        <form className="contact-form">
          <div className="form-row">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>
          <input type="email" placeholder="Email" required />
          <input type="text" placeholder="B2B & B2C Services" />
          <input type="tel" placeholder="Phone Number" required />
          <textarea placeholder="Let us know more about your requirements..." rows="5" required />
          <button type="submit" className="submit-btn">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
