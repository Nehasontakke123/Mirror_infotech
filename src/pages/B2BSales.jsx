import React, { useEffect, useState } from "react";
import "../assets/css/B2BMarketingServices.css";
import LeadCycle from "../components/LeadCycle";
import B2BServiceBlock from "../components/B2BServiceBlock";

// Correct way to import images for Vite/React
import img1 from "../assets/images/sale1.png";
import img2 from "../assets/images/sale2.png";
import img3 from "../assets/images/sale3.png";

const sliderImages = [img1, img2, img3];

const B2BSales = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000); // Slide changes every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section
        className="b2b-hero"
        style={{
          backgroundImage: `url(${sliderImages[currentSlide]})`,
        }}
      >
        <div className="b2b-overlay" />
        <div className="b2b-hero-content">
          <div className="b2b-left-text">
            <span className="b2b-green-bar" />
            <h1>
              B2B <br /> SERVICES
            </h1>
          </div>
          <div className="b2b-right-box">
            <h2>"We Deliver Quality Leads"</h2>
            <p>
              We start demand generation by identifying audiences and addressing
              every Funnel of the conversion process.
            </p>
            <button>Know More</button>
          </div>
        </div>
      </section>

      {/* ✅ LeadCycle moved outside the section - will display below */}
      <LeadCycle />
      <B2BServiceBlock/>
    </>
  );
};

export default B2BSales;
