import React, { useEffect, useState } from 'react'
import SlideImage1 from '../Images/pexels-chris-schippers-139261-427679.jpg'
import SlideImage2 from '../Images/pexels-nilsr-34324166.jpg'
import SlideImage3 from '../Images/pexels-pixabay-460672.jpg'

import { Carousel } from 'antd';
import { Link } from 'react-router-dom';
const contentStyle = {
    margin: 0,
    height: '100vh',
    color: '#fff',
    lineHeight: '160px',
    textAlign: 'center',
    background: '#364d79',

};

export default function Hero() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const slides = [SlideImage1, SlideImage2, SlideImage3];

    return (
        <div className="h-screen w-full relative">
            <nav
                className={`h-16 w-full flex items-center justify-between px-4 md:px-8 fixed top-0 left-0 transition-all duration-500 z-50 
        ${isScrolled ? "bg-white shadow-lg text-black" : "bg-transparent text-white"}`}
            >
                <h2 className="text-2xl md:text-4xl font-semibold">Travel</h2>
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
            <Carousel arrows infinite autoplay>
                {slides.map((img, i) => (
                    <div key={i} className="relative h-screen w-full">
                        <img
                            src={img}
                            className="absolute inset-0 w-full h-full object-cover"
                            alt=""
                        />
                        <div className="absolute inset-0 bg-black/40"></div>
                        <div className="absolute inset-0 flex flex-col justify-center items-center md:items-start px-6 md:px-16 text-center md:text-left">
                            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-bold text-white leading-tight">
                                Let's Explore <br />
                                <span className="font-mono uppercase">
                                    Together...
                                </span>
                            </h2>
                            <Link to="/booking">
                                <button className="mt-6 px-6 py-3 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-400 transition">
                                    Book Now
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
            </Carousel>
        </div>
    );
}
