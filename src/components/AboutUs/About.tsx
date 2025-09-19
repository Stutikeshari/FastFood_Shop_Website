import React from 'react'

const services = [
    {
      icon: "/images/birthday.png", // replace with your icon
      title: "Birthday Party",
      description:
        "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic.",
    },
    {
      icon: "/images/birthday.png",
      title: "Business Meetings",
      description:
        "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic.",
    },
    {
      icon: "/images/birthday.png",
      title: "Wedding Party",
      description:
        "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic.",
    },
  ];


const About = () => {
  return (
    <div>
    <section className="bg-[#1a1f29] py-12 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-2 border-1 border-yelloew-500">
        
        {/* Left Side - Image */}
        <div className="flex justify-center border-1 border-blue-500">
          <img 
            src="./images/shop.jpg" // replace with your image path
            alt="Burger"
            className="w-[350px] md:w-[450px] object-cover"
          />
        </div>

        {/* Right Side - Text */}
        <div className="text-white border-1 border-yelloew-500">
          <h2 className="text-3xl font-bold mb-4 font-cursive">Who We Are </h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            There are many variations of passages of Lorem Ipsum available, but 
            the majority have suffered alteration in some form, by injected humour, 
            or randomised words which don’t look even slightly believable. If you 
            are going to use a passage of Lorem Ipsum, you need to be sure there 
            isn’t anything embarrassing hidden in the middle of text.
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-full transition">
            Read More
          </button>
        </div>
      </div>
    </section>

    {/* service section */}
    <section className="bg-white py-16 px-6">
      <div className="container mx-auto text-center">
        

        {/* Main Heading */}
         {/* Section Heading */}
    <h2 className="text-3xl md:text-6xl font-bold text-center mb-12 noto-serif">
      Our Catering Services
    </h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div key={index} className="text-center">
              {/* Icon Circle */}
              <div className="w-24 h-24 mx-auto flex items-center justify-center bg-black rounded-full mb-6">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-12 h-12 invert"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  )
}

export default About