// // src/components/OurFocus.jsx
// import React from "react";
// import "../assets/css/OurFocus.css";

// const focusData = [
//   {
//     icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0...", // 🛑 Example only, replace with full base64 later
//     label: "Legal Firms",
//   },
//   {
//     icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAA...==",
//     label: "Marketing Agencies",
//   },
//   {
//     icon: "data:image/png;base64,...", // Repeat for other icons
//     label: "Media Agencies",
//   },
//   {
//     icon: "data:image/png;base64,...",
//     label: "Database Companies",
//   },
//   {
//     icon: "data:image/png;base64,...",
//     label: "Mortgage Refinance",
//   },
//   {
//     icon: "data:image/png;base64,...",
//     label: "Energy & Gas",
//   },
//   {
//     icon: "data:image/png;base64,...",
//     label: "Telecommunications",
//   },
//   {
//     icon: "data:image/png;base64,...",
//     label: "Home Improvement",
//   },
// ];

// const OurFocus = () => {
//   return (
//     <section className="focus-section">
//       <h2 className="focus-heading">
//         OUR <span>FOCUS</span>
//       </h2>
//       <div className="focus-grid">
//         {focusData.map((item, index) => (
//           <div className="focus-item" key={index}>
//             <img src={item.icon} alt={item.label} />
//             <p>{item.label}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default OurFocus;


import React from "react";
import "../assets/css/OurFocus.css";

// 🟢 Import icons from react-icons
import { FaBalanceScale, FaBullhorn, FaNewspaper, FaDatabase, FaHome } from "react-icons/fa";
import { MdOutlineRealEstateAgent, MdPower, MdPhoneAndroid } from "react-icons/md";

const focusData = [
  {
    icon: <FaBalanceScale size={40} color="#274472" />,
    label: "Legal Firms",
  },
  {
    icon: <FaBullhorn size={40} color="#274472" />,
    label: "Marketing Agencies",
  },
  {
    icon: <FaNewspaper size={40} color="#274472" />,
    label: "Media Agencies",
  },
  {
    icon: <FaDatabase size={40} color="#274472" />,
    label: "Database Companies",
  },
  {
    icon: <MdOutlineRealEstateAgent size={40} color="#274472" />,
    label: "Mortgage Refinance",
  },
  {
    icon: <MdPower size={40} color="#274472" />,
    label: "Energy & Gas",
  },
  {
    icon: <MdPhoneAndroid size={40} color="#274472" />,
    label: "Telecommunications",
  },
  {
    icon: <FaHome size={40} color="#274472" />,
    label: "Home Improvement",
  },
];

const OurFocus = () => {
  return (
    <section className="focus-section">
      <h2 className="focus-heading">
        OUR <span>FOCUS</span>
      </h2>
      <div className="focus-grid">
        {focusData.map((item, index) => (
          <div className="focus-item" key={index}>
            {item.icon}
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurFocus;
