"use client";
import React, { useState, useEffect } from "react";

const Homepage = () => {
  const images = [
    "/images/tamatar.jpg",
    "/images/chickroll.jpg",
    "/images/tamatar.jpg",
    "/images/chickroll.jpg",
     "/images/tamatar.jpg",
    "/images/chickroll.jpg",
    "/images/tamatar.jpg",
    "/images/chickroll.jpg",
    
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Auto-slide every 4 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Reset to first image after last image
  useEffect(() => {
    if (currentIndex === images.length) {
      
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(0);
      }, 1000);

      return () => clearTimeout(timeout);
    } else {
      setIsTransitioning(true);
    }
  }, [currentIndex, images.length]);

  return (
    <div>
      {/* Navbar */}
      <header className="absolute top-0 left-0 w-full bg-transparent z-50">
        <nav className="flex justify-between items-center px-6 py-4 text-white bg-black/50">
          <h1 className="text-xl font-bold">Keshari</h1>
          <ul className="hidden md:flex gap-8 text-lg">
            <li><a href="#" className="hover:text-yellow-400">Home</a></li>
            <li><a href="#" className="hover:text-yellow-400">About</a></li>
            <li><a href="#" className="hover:text-yellow-400">Menu</a></li>
            <li><a href="#" className="hover:text-yellow-400">Blog</a></li>
            <li><a href="#" className="hover:text-yellow-400">Contact</a></li>
          </ul>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-4 py-2 rounded">
            Book a Table
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Sliding Images */}
        <div
          className={`flex h-full w-full ${isTransitioning ? "transition-transform duration-1000 ease-in-out" : ""}`}
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {[...images, images[0]].map((img, index) => ( // clone last me
            <div
              key={index}
              className="relative min-w-full h-screen bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
            >
              <div className="absolute inset-0 bg-black/50"></div>
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white z-10">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-widest noto-serif">
            KESHARI CHAAT &
          </h2>
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-widest mb-8 noto-serif">
            ROLLS
          </h2>
          <div className="flex gap-4 justify-center">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 font-semibold rounded">
              Order Now
            </button>
            <button className="border border-white px-6 py-3 font-semibold rounded hover:bg-white hover:text-black">
              View Menu
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
