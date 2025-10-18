
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white">
      <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://cdn1.treatwell.net/images/view/v2.i9161705.w720.h480.xC8BF68C0/')" }}></div>
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40"></div>
      <div className="relative z-10 p-6">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-4 drop-shadow-lg">
          Elegance Artistry
        </h1>
        <p className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto font-light drop-shadow-md">
          Crafting timeless beauty for your most memorable moments.
        </p>
        <a href="#contact" className="bg-white text-stone-800 px-8 py-3 rounded-full text-lg font-semibold hover:bg-rose-100 hover:text-amber-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
          Book an Appointment
        </a>
      </div>
    </section>
  );
};

export default Hero;
