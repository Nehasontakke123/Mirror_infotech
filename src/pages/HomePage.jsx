// import React from "react";
// import "../assets/css/HomePage.css";
// import globe from "../assets/images/meeting.png"; // background image
// import gif from "../assets/images/gif.png";       // gif on 'CONNECTIONS'
// import OurApproach from "../components/OurApproach";
// import OurFocus from "../components/OurFocus";
// import B2BServices from "../components/B2BServices";
// import B2BCardSection from "../components/B2BCardSection";
// const HomePage = () => {
//   return (
//     <div className="hero-container">
//       <img src={globe} alt="Connected World" className="hero-background-image" />
//       <div className="hero-overlay">
//         <div className="hero-text">
//           <h1>
//             <span className="green">MAKING</span>{" "}
//             <span className="green gif-word">CONNECTIONS
//               <img src={gif} alt="Gif Animation" className="text-gif" />
//             </span>
//           </h1>
//           <h2>DELIVERING RESULTS</h2>
//           <p>One-Stop Solution For All Your B2B Demand Generation Needs</p>
//         </div>
//       </div>
//       <OurApproach/>
//       <OurFocus/>
//       <B2BServices/>
//       <B2BCardSection/>
//     </div>
    
//   );
// };

// export default HomePage;



import React from "react";
import "../assets/css/HomePage.css";
import globe from "../assets/images/meeting.png"; // background image
import gif from "../assets/images/gif.png";       // gif on 'CONNECTIONS'
import OurApproach from "../components/OurApproach";
import OurFocus from "../components/OurFocus";
import B2BServices from "../components/B2BServices";
import B2BCardSection from "../components/B2BCardSection";
import B2BServices4 from "../components/B2BServices4";
import TestimonialsStats from "../components/TestimonialsStats";

const HomePage = () => {
  return (
    <>
      <div className="hero-container">
        <img src={globe} alt="Connected World" className="hero-background-image" />
        <div className="hero-overlay">
          <div className="hero-text">
            <h1>
              <span className="green">MAKING</span>{" "}
              <span className="green gif-word">
                CONNECTIONS
                <img src={gif} alt="Gif Animation" className="text-gif" />
              </span>
            </h1>
            <h2>DELIVERING RESULTS</h2>
            <p>One-Stop Solution For All Your B2B Demand Generation Needs</p>
          </div>
        </div>
      </div>

      {/* 🟢 Move these components outside the full-screen hero */}
      <OurApproach />
      <OurFocus />
      <B2BServices />
      <B2BCardSection />
      <B2BServices4/>
      <B2BCardSection />
      <TestimonialsStats/>
    </>
  );
};

export default HomePage;
