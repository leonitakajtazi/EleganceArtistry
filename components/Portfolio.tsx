import React from 'react';
import { PORTFOLIO_IMAGES } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl lg:text-5xl font-bold text-stone-800 mb-4">Portfolio</h2>
        <p className="text-stone-600 mb-12 max-w-2xl mx-auto">
          A glimpse into some of the beautiful moments I've had the pleasure of being a part of.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PORTFOLIO_IMAGES.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-lg shadow-md aspect-[3/4]">
              <img src={item.imageUrl} alt={item.category} className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-500 flex items-center justify-center">
                <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;