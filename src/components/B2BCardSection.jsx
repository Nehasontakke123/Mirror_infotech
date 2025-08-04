// src/components/B2BCardSection.jsx
import React from "react";
import "../assets/css/B2BCardSection.css";

const cardData = [
  {
    title: "B2B Marketing Services",
    content: `We have worked extensively in the field of Marketing and helped clients get boosted results.
    We help our clients achieve the much-desired numbers with a cost-per-lead plan, which helps in better selections...`,
  },
  {
    title: "B2B Sales Services",
    content: `Sales teams spend an average of 70% of their time setting up the time to talk.
    Enterprises spend millions annually on the sales team to attract and engage leads that convert to sales...`,
  },
  {
    title: "B2B Account-Based Marketing Services",
    content: `ABM is a deliberate B2B marketing approach where the marketing and sales resources are focused on specific high revenue accounts known as target accounts, instead of individuals.`,
  },
  {
    title: "B2B Data Cleansing & Appending",
    content: `B2B potential customer databases are ideal for organizations to represent considerable authority in business to a business offering.
    Adopt a proactive strategy to prospecting and offering...`,
  },
  {
    title: "B2B Lead Qualification",
    content: `We qualify and score leads based on your criteria, helping your sales team spend more time on closable leads.`,
  },
  {
    title: "B2B Appointment Setting",
    content: `Let your sales team focus on closing. We take care of booking qualified meetings with your prospects.`,
  },
  {
    title: "B2B Email Campaigns",
    content: `We build customized email workflows that speak directly to your audience and boost conversion rates.`,
  },
  {
    title: "B2B Event Marketing",
    content: `Promote your webinars, round tables, or product launches directly to targeted business decision-makers.`,
  },
];

const B2BCardSection = () => {
  return (
    <section className="b2b-card-section">
      <div className="card-grid">
        {cardData.map((card, index) => (
          <div
            className={`b2b-card ${index % 2 === 0 ? "bg-dark" : "bg-light"}`}
            key={index}
          >
            <h3>{card.title}</h3>
            <div className="green-line"></div>
            <p>{card.content}</p>
            <div className="arrow-icon">➜</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default B2BCardSection;
