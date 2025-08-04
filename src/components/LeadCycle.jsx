import React from "react";
import "../assets/css/LeadCycle.css";

// Import React Icons
import { FiGlobe } from "react-icons/fi";
import { MdOutlineArticle, MdOutlineEventAvailable } from "react-icons/md";
import { RiAdvertisementLine } from "react-icons/ri";
import { FaHandshake } from "react-icons/fa";
import { GiCheckMark } from "react-icons/gi";
import { AiOutlineCheckCircle } from "react-icons/ai";

const items = [
  { icon: <FiGlobe />, label: "Global Reach" },
  { icon: <MdOutlineArticle />, label: "Content Syndication" },
  { icon: <RiAdvertisementLine />, label: "Marketing Qualified" },
  { icon: <FaHandshake />, label: "Sales Qualified" },
  { icon: <MdOutlineEventAvailable />, label: "Appointment Setting" },
  { icon: <GiCheckMark />, label: "Quality Control" },
  { icon: <AiOutlineCheckCircle />, label: "Success" },
];

const LeadCycle = () => {
  return (
    <section className="lead-cycle-section">
      <div className="lead-cycle-header">
        <span className="green-bar" />
        <h2>Lead Cycle</h2>
        <p>
          With Our Global Reach And vast database, we have you covered from the Top to the
          Bottom of your funnel boosting it daily with qualified prospects interested in your
          product. We use the BANT metrics to qualify each lead, and it's delivered only after
          it's passed lead scoring and quality control checks.
        </p>
      </div>

      <div className="lead-cycle-icons">
        {items.map((item, index) => (
          <div className="lead-cycle-item" key={index}>
            <div className="icon-style">{item.icon}</div>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LeadCycle;
