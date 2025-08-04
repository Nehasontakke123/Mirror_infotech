// import React, { useState } from 'react';
// import { NavLink } from 'react-router-dom';
// import '../assets/css/Nav.css';
// import logo from '../assets/images/logo.png';

// const Navbar = () => {
//   const [open, setOpen] = useState(false);
//   const [dropdown, setDropdown] = useState(null);

//   const handleDropdown = (name) => setDropdown(name);
//   const closeDropdown = () => setDropdown(null);

//   return (
//     <nav className="navbar">
//       <div className="navbar-logo">
//         <img src={logo} alt="logo" />
//         <span>Silveor</span>
//       </div>

//       <div className={`navbar-links ${open ? 'active' : ''}`}>
//         <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-active' : ''} onClick={() => setOpen(false)}>Home</NavLink>

//         {/* B2B Marketing Dropdown */}
//         <div className="nav-dropdown" onMouseEnter={() => handleDropdown('marketing')} onMouseLeave={closeDropdown}>
//           <NavLink to="/b2b-marketing" className={({ isActive }) => isActive ? 'nav-active' : ''}>B2B Marketing Services</NavLink>
//           {dropdown === 'marketing' && (
//             <div className="dropdown-menu">
//               <NavLink to="/marketing-qualified-leads">Marketing Qualified Leads</NavLink>
//               <NavLink to="/content-syndication">Content Syndication</NavLink>
//               <NavLink to="/email-marketing">Email Marketing Services</NavLink>
//               <NavLink to="/account-based-marketing">Account Based Marketing</NavLink>
//             </div>
//           )}
//         </div>

//         {/* B2B Sales Dropdown */}
//         <div className="nav-dropdown" onMouseEnter={() => handleDropdown('sales')} onMouseLeave={closeDropdown}>
//           <NavLink to="/b2b-sales" className={({ isActive }) => isActive ? 'nav-active' : ''}>B2B Sales Services</NavLink>
//           {dropdown === 'sales' && (
//             <div className="dropdown-menu">
//               <NavLink to="/inside-sales">Appointment Setting</NavLink>
//               <NavLink to="/lead-conversion">B2B Live Transfer's</NavLink>
//               <NavLink to="/lead-conversion">Sales Qualified Leads</NavLink>
//             </div>
//           )}
//         </div>

//         {/* B2B Data Dropdown */}
//         <div className="nav-dropdown" onMouseEnter={() => handleDropdown('data')} onMouseLeave={closeDropdown}>
//           <NavLink to="/b2b-data" className={({ isActive }) => isActive ? 'nav-active' : ''}>B2B Data Solution's</NavLink>
//           {dropdown === 'data' && (
//             <div className="dropdown-menu">
//               <NavLink to="/custom-database">Custom Discovery</NavLink>
//               <NavLink to="/data-cleaning">Data Appending</NavLink>
//               <NavLink to="/data-cleaning">Data Cleansing & Verification</NavLink>
//             </div>
//           )}
//         </div>

//         {/* B2C Dropdown */}
//         <div className="nav-dropdown" onMouseEnter={() => handleDropdown('b2c')} onMouseLeave={closeDropdown}>
//           <NavLink to="/b2c" className={({ isActive }) => isActive ? 'nav-active' : ''}>B2C Services</NavLink>
//           {dropdown === 'b2c' && (
//             <div className="dropdown-menu">
//               <NavLink to="/consumer-leads">Consumer Leads</NavLink>
//               <NavLink to="/survey-calls">Survey Calls</NavLink>
//             </div>
//           )}
//         </div>

//         {/* Mass Torts Dropdown */}
//         <div className="nav-dropdown" onMouseEnter={() => handleDropdown('mass')} onMouseLeave={closeDropdown}>
//           <NavLink to="/mass-torts" className={({ isActive }) => isActive ? 'nav-active' : ''}>Mass Tort's</NavLink>
//           {dropdown === 'mass' && (
//             <div className="dropdown-menu">
//               <NavLink to="/tort-leads">Tort Leads</NavLink>
//               <NavLink to="/case-verification">Case Verification</NavLink>
//             </div>
//           )}
//         </div>

//         {/* Contact Us – No dropdown */}
//         <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-active' : ''} onClick={() => setOpen(false)}>Contact Us</NavLink>
//       </div>

//       <div className="navbar-toggle" onClick={() => setOpen(!open)}>
//         ☰
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../assets/css/Nav.css';
import logo from '../assets/images/logo.png';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);

  const handleDropdown = (name) => setDropdown(name);
  const closeDropdown = () => setDropdown(null);

  return (
    <nav className="navbar">
      <div className="navbar-center">
        <div className="navbar-logo">
          <img src={logo} alt="logo" />
          <span>Silveor</span>
        </div>

        <div className={`navbar-links ${open ? 'active' : ''}`}>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-active' : ''} onClick={() => setOpen(false)}>Home</NavLink>

          {/* B2B Marketing Dropdown */}
          <div className="nav-dropdown" onMouseEnter={() => handleDropdown('marketing')} onMouseLeave={closeDropdown}>
            <NavLink to="/b2b-marketing" className={({ isActive }) => isActive ? 'nav-active' : ''}>B2B Marketing Services</NavLink>
            {dropdown === 'marketing' && (
              <div className="dropdown-menu">
                <NavLink to="/marketing-qualified-leads">Marketing Qualified Leads</NavLink>
                <NavLink to="/content-syndication">Content Syndication</NavLink>
                <NavLink to="/email-marketing">Email Marketing Services</NavLink>
                <NavLink to="/account-based-marketing">Account Based Marketing</NavLink>
              </div>
            )}
          </div>

          {/* B2B Sales Dropdown */}
          <div className="nav-dropdown" onMouseEnter={() => handleDropdown('sales')} onMouseLeave={closeDropdown}>
            <NavLink to="/b2b-sales" className={({ isActive }) => isActive ? 'nav-active' : ''}>B2B Sales Services</NavLink>
            {dropdown === 'sales' && (
              <div className="dropdown-menu">
                <NavLink to="/inside-sales">Appointment Setting</NavLink>
                <NavLink to="/lead-conversion">B2B Live Transfer's</NavLink>
                <NavLink to="/lead-conversion">Sales Qualified Leads</NavLink>
              </div>
            )}
          </div>

          {/* B2B Data Dropdown */}
          <div className="nav-dropdown" onMouseEnter={() => handleDropdown('data')} onMouseLeave={closeDropdown}>
            <NavLink to="/b2b-data" className={({ isActive }) => isActive ? 'nav-active' : ''}>B2B Data Solution's</NavLink>
            {dropdown === 'data' && (
              <div className="dropdown-menu">
                <NavLink to="/custom-database">Custom Discovery</NavLink>
                <NavLink to="/data-cleaning">Data Appending</NavLink>
                <NavLink to="/data-cleaning">Data Cleansing & Verification</NavLink>
              </div>
            )}
          </div>

          {/* B2C Dropdown */}
          <div className="nav-dropdown" onMouseEnter={() => handleDropdown('b2c')} onMouseLeave={closeDropdown}>
            <NavLink to="/b2c" className={({ isActive }) => isActive ? 'nav-active' : ''}>B2C Services</NavLink>
            {dropdown === 'b2c' && (
              <div className="dropdown-menu">
                <NavLink to="/consumer-leads">Consumer Leads</NavLink>
                <NavLink to="/survey-calls">Survey Calls</NavLink>
              </div>
            )}
          </div>

          {/* Mass Torts Dropdown */}
          <div className="nav-dropdown" onMouseEnter={() => handleDropdown('mass')} onMouseLeave={closeDropdown}>
            <NavLink to="/mass-torts" className={({ isActive }) => isActive ? 'nav-active' : ''}>Mass Tort's</NavLink>
            {dropdown === 'mass' && (
              <div className="dropdown-menu">
                <NavLink to="/tort-leads">Tort Leads</NavLink>
                <NavLink to="/case-verification">Case Verification</NavLink>
              </div>
            )}
          </div>

          {/* Contact Us */}
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-active' : ''} onClick={() => setOpen(false)}>Contact Us</NavLink>
        </div>
      </div>

      <div className="navbar-toggle" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </nav>
  );
};

export default Navbar;
