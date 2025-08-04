import React from "react";
import "../assets/css/TestimonialsStats.css"; // make sure path is correct
import {
  FaUserFriends,
  FaBullseye,
  FaChartLine,
  FaGem,
  FaCalendarCheck,
  FaPoll,
  FaUniversity,
} from "react-icons/fa";

// ✅ Rename the testimonials array
const testimonials = [
  {
    name: "Matt F",
    quote:
      "Sales feedback on the SQL leads has been really positive and there are high chances of conversions. Keep up the good work!",
  },
  {
    name: "Denver H",
    quote:
      "Your team is doing exceptional work out there with 4500 qualified leads over the course of a year that's impressive, we don't want this to stop here keep them coming.",
  },
  {
    name: "Joson M",
    quote:
      "The team at Silveor Optimist performed lead generation services for us. They were outstanding, polite, and had a take-charge attitude. We continue to use their services.",
  },
];

const stats = [
  { icon: <FaUserFriends />, count: "5", label: "Delightful Clients", color: "#3fc06d", height: "30%" },
  { icon: <FaBullseye />, count: "25,082", label: "MQLs Delivered", color: "#ff7b00", height: "80%" },
  { icon: <FaChartLine />, count: "8,500", label: "SQLs Delivered", color: "#ffd100", height: "50%" },
  { icon: <FaGem />, count: "10,500", label: "HQLs Delivered", color: "#007bff", height: "65%" },
  { icon: <FaCalendarCheck />, count: "4,500", label: "Appointments", color: "#9b59b6", height: "40%" },
  { icon: <FaPoll />, count: "15,000", label: "Surveys Submitted", color: "#e74c3c", height: "70%" },
  { icon: <FaUniversity />, count: "6,852", label: "Refinance Leads", color: "#00bcd4", height: "55%" },
];

// ✅ Component name must be unique
const TestimonialsStats = () => {
  return (
    <div className="testimonial-section">
      <div className="overlay">
        <div className="testimonial-grid">
          {testimonials.map((t, index) => (
            <div className="testimonial" key={index}>
              <h3>{t.name}</h3>
              <p>"{t.quote}"</p>
            </div>
          ))}
        </div>

        <div className="stats-grid">
          {stats.map((s, index) => (
            <div className="stat" key={index}>
              <div className="bar-wrapper">
                <div className="bar" style={{ height: s.height, backgroundColor: s.color }}></div>
                <div className="icon" style={{ color: s.color }}>
                  {s.icon}
                </div>
              </div>
              <h4>{s.count}</h4>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ✅ Correct export
export default TestimonialsStats;
