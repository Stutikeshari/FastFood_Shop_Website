"use client";
import React from "react";

const ShopCards = () => {
  const shops = [
    {
      name: "Keshari Chaat ",
      address: "123 Main Street, Lucknow",
      image: "/images/tamatar.jpg",
    },
    {
      name: "Keshari Rolls",
      address: "45 Gomti Nagar, Lucknow",
      image: "/images/chicken_wrap.jpg",
    },
  ];

  return (
   <section className="py-16 bg-gray-50">
  <div className="max-w-6xl mx-auto px-6">
    {/* Section Heading */}
    <h2 className="text-3xl md:text-6xl font-bold text-center mb-12 noto-serif">
      Our Shops
    </h2>

    {/* Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 justify-items-center">
      {shops.map((shop, index) => (
        <div
          key={index}
          className="bg-gray-200 rounded-lg shadow-lg overflow-hidden w-full max-w-sm cursor-pointer hover:shadow-2xl transition-shadow duration-300"
        >
          {/* Image (full width top) */}
          <img
            src={shop.image}
            alt={shop.name}
            className="w-full h-48 object-cover"
          />

          {/* Shop Info */}
          <div className="p-6 text-center">
            <h3 className="text-xl font-bold mb-3">{shop.name}</h3>
            <p className="text-gray-600 mb-6">{shop.address}</p>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-4 py-2 rounded">
              View Details
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

  );
};

export default ShopCards;
