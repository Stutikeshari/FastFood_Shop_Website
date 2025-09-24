"use client";
import React from "react";

const ShopCards = () => {
  const shops = [
    {
      name: "Keshari Chaat",
      address:
        "Downwards of raj gharana, near ghanta ghar, Eriquee Mohalla, Nehru Nagar, Pipra Khurd, Garhwa, Jharkhand 822114",
      image: "/images/chat-shop.png",
      phone: "+91 12345 67890",
      mapLink:
        "https://www.google.com/maps?q=Main+Road,+Near+Bus+Stand,+Garhwa,+Jharkhand",
      menuLink: "https://kesharichaatandrolls.com/menu",
    },
    {
      name: "Keshari Rolls",
      address:
        "Near G.P Plaza, Chinia More, Nehru Nagar, Pipra Khurd, Garhwa, Jharkhand 822114",
      image: "/images/rolls-bg.png",
      phone: "+91 12345 67890",
      mapLink:
        "https://www.google.com/maps?q=Main+Road,+Near+Bus+Stand,+Garhwa,+Jharkhand",
      menuLink: "https://kesharichaatandrolls.com/menu",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      {/* ================= About Us Section ================= */}
      <section className="bg-white py-10 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* Left Side - Text */}
          <div className="text-left" data-aos="fade-up-right">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Welcome to Keshari Chaat & Rolls, Garhwa!
            </h2>
            <p className="text-gray-700 text-lg mb-4">
              Run with passion by two brothers, Naman Keshari and Vatan Keshari,
              our eatery is a place where taste meets tradition. We take pride
              in serving a wide variety of flavorful rolls and mouth-watering
              chaats, crafted with fresh ingredients and authentic recipes.
            </p>
            <p className="text-gray-700 text-lg mb-6">
              Whether you’re craving a quick bite or a delicious treat to share,
              Keshari Chaat & Rolls promises a delightful food experience you’ll
              want to come back to again and again.
            </p>
            <button className="mt-6 px-6 py-3 bg-indigo-900 hover:bg-blue-600 text-white rounded-lg font-semibold">
              Contact us
            </button>
          </div>

          {/* Right Side - Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/family.jpeg"
              alt="Family"
              className="col-span-2 rounded-xl shadow-md w-full h-64 object-cover"
              data-aos="fade-down"
            />
            <img
              src="/images/hq720.jpg"
              alt="Chaat"
              className="rounded-xl shadow-md w-full h-48 object-cover"
              data-aos="fade-right"
            />
            <img
              src="/images/chicken_wrap.jpg"
              alt="Roll"
              className="rounded-xl shadow-md w-full h-48 object-cover"
              data-aos="fade-left"
            />
          </div>
        </div>
      </section>

      {/* ================= Shops Section ================= */}
      <div className="max-w-6xl mx-auto py-16 px-6">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-6xl font-bold text-center mb-12 noto-serif">
          Our Shops
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-12">
          {shops.map((shop, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center cursor-pointer ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image Side */}
              <div className="md:w-1/2 flex-shrink-0">
                <img
                  src={shop.image}
                  alt={shop.name}
                  className="w-full h-96 object-cover"
                />
              </div>

              {/* Shop Info Side */}
              <div className="p-8 flex flex-col justify-center md:w-1/2 text-center md:text-left bg-gray-50 shadow-xl md:mx-4 rounded-lg">
                <h3 className="text-4xl font-bold mb-3">{shop.name}</h3>
                <p className="text-gray-700 text-lg mb-2">{shop.address}</p>
                <p className="text-gray-700 text-lg mb-6">📞 {shop.phone}</p>

                {/* Buttons Row */}
                <div className="flex gap-4 justify-center md:justify-start">
                  <form action={shop.mapLink} method="get" target="_blank">
                    <button
                      type="submit"
                      className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-5 py-2 rounded shadow-md hover:shadow-lg transition"
                    >
                      Get Directions
                    </button>
                  </form>
                  <form action={shop.menuLink} method="get" target="_blank">
                    <button
                      type="submit"
                      className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded shadow-md hover:shadow-lg transition"
                    >
                      View Menu
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopCards;
