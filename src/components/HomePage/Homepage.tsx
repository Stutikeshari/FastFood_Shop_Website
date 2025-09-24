"use client";
import React, { useState, useEffect } from "react";


const Homepage = () => {
  // Right side images for carousel
  const rightImages = ["/images/chatt2.png", "/images/rolls-side.png"];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto change image every 4 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === rightImages.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [rightImages.length]);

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
            Book for Event
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        className="relative h-screen bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('/images/dark-gary.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-24"
          >
            <path
              d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19
                 c-82.26-17.34-168.06-16.33-250.45.39
                 -57.84,11.73-114,31.07-172,41.86
                 A600.21,600.21,0,0,1,0,27.35V120H1200V95.8
                 C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
              className="fill-white"
            ></path>
          </svg>
        </div>

        {/* Content Wrapper */}
        <div className="relative z-10 h-full w-full flex flex-col md:flex-row items-center justify-between px-10">
          {/* Left Side - Text */}
          <div className="text-white md:w-1/2 lg:w-1/2 pr-6">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-widest tangerine-bold leading-tight">
              KESHARI CHAAT &
            </h2>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-widest mb-8 tangerine-bold leading-tight">
              ROLLS
            </h2>
            <p className="text-xl md:text-2xl font-bold tracking-widest mb-8 tangerine-bold leading-tight">
              Our Taste Your Craving.
            </p>
            <div className="flex gap-4">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 font-semibold rounded">
                Order Now
              </button>
              <button className="border border-white px-6 py-3 font-semibold rounded hover:bg-white hover:text-black">
                View Menu
              </button>
            </div>
          </div>

          {/* Right Side - Image Carousel */}
          <div className="relative md:w-1/2 lg:w-1/2 flex justify-end items-center h-full">
            {rightImages.map((src, index) => (
              <img
                key={index}
                src={src}
                alt="Food"
                className={`absolute transition-opacity duration-1000 ease-in-out w-[100%] h-[100%] max-w-[1000px] object-contain drop-shadow-2xl -bottom-20 -right-20 ${
                  index === currentIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

       
    </div>
  );
};

export default Homepage;
