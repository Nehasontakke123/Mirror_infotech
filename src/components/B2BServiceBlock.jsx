import React from "react";
import "../assets/css/B2BServiceBlock.css";

const B2BServiceBlock = () => {
  return (
    <section className="b2b-section">
      <div className="b2b-container">
        <div className="b2b-left">
          <h3>Appointment Setting</h3>
          <div className="green-underline" />
          <p>
            Sales teams spend an average of 70% of their time setting up the time to talk.
          </p>
          <p>
            Effective B2B appointment-setting services are required to schedule sales opportunities
            and generate qualified leads.
          </p>
          <p>
            Why should you Outsource appointment-setting services to Silveor Optimist?
          </p>
          <a href="#">Know More...</a>
        </div>

        <div className="b2b-right">
          <h3>Live Transfer's</h3>
          <div className="green-underline" />
          <p>
            We coordinate and manage communication between your sales team and decision-makers who
            are in the market and in the process of evaluating products and services offered by your
            company.
          </p>
          <p>
            How is this different from any other marketing strategy?
          </p>
          <a href="#">Know More...</a>
        </div>
      </div>
    </section>
  );
};

export default B2BServiceBlock;
