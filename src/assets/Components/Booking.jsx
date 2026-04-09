import React, { useState } from 'react'
import BannerImg from '../Images/pexels-chris-schippers-139261-427679.jpg'
import Details from './Details'
import { Link } from 'react-router-dom'
import Footer from './Footer'

export default function Booking() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="w-full">
      <div className="w-full">
        <nav className="h-16 w-full px-4 sm:px-6 md:px-10 flex items-center justify-between relative z-50">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
            Travel
          </h2>
          <ul className="hidden md:flex text-lg space-x-6">
            <Link to="/"><li>Home</li></Link>
            <Link to="/booking"><li>Booking</li></Link>
            <li>Contact</li>
            <li>Destinations</li>
          </ul>
          <div
            className="md:hidden text-2xl cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✖" : "☰"}
          </div>
        </nav>
        <div
          className={`md:hidden fixed top-16 left-0 w-full bg-black text-white flex flex-col items-center space-y-6 py-6 transition-all duration-300 ${menuOpen ? "opacity-100 visible z-50" : "opacity-0 invisible"
            }`}
        >
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <p>Home</p>
          </Link>
          <Link to="/booking" onClick={() => setMenuOpen(false)}>
            <p>Booking</p>
          </Link>
          <p>Contact</p>
          <p>Destinations</p>
        </div>
      </div>
      <div className="relative flex items-center justify-center h-[40vh] sm:h-[50vh] md:h-[60vh] w-full">
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src={BannerImg}
          alt=""
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-white font-bold text-center px-4">
          Booking Details
        </h1>
      </div>
      <Details />
      <Footer />
    </div>
  );
}
