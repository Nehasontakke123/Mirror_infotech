import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import Footer from './components/Footer';
import B2BMarketingServices from './pages/B2BMarketingServices';
import B2BSales from './pages/B2BSales';
import B2BData from './pages/B2BData'
import B2C from './pages/B2C'
import MassTorts from './pages/MassTorts'
import Contact from './pages/Contact';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/b2b-marketing" element={<B2BMarketingServices />} />
        <Route path="/b2b-sales" element={<B2BSales />} />
        <Route path="/b2b-data" element={<B2BData />} />
        <Route path="/b2c" element={<B2C />} />
        <Route path="/mass-torts" element={<MassTorts />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
