import React from "react";
import "../assets/css/HelpSection.css";

const HelpSection = () => {
  return (
    <section className="help-section">
      <div className="help-container">
        {/* Left side info */}
        <div className="help-info">
          <h2>We Are Here To Help</h2>
          <p>
            Let us know if the leads are going to be utilized for such as
            telemarketing, email marketing, postal mail or all. This encourages
            us to center around the information components that are most
            important to the campaign.
          </p>
          <p>
            When you give us your criteria or give us the account list you need
            to target, we will give you the correct count before you place the
            order.
          </p>
          <p>
            Be least worried about the quality, we utilize the main Marketing
            and Sales insight tools to fetch data.
          </p>
        </div>

        {/* Right side form */}
        <div className="help-form">
          <form>
            <div className="form-group">
              <label>First Name</label>
              <input type="text" placeholder="Enter your first name" />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input type="text" placeholder="Enter your last name" />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input type="tel" placeholder="Enter your phone number" />
            </div>

            <div className="form-group">
              <label>What can we help you with?</label>
              <textarea rows="4" placeholder="Tell us more about your data needs!"></textarea>
            </div>

            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HelpSection;
