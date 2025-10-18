
import React from 'react';
import { SERVICES_DATA } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 lg:py-32 bg-rose-50/30">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl lg:text-5xl font-bold text-stone-800 mb-4">Our Services</h2>
        <p className="text-stone-600 mb-12 max-w-2xl mx-auto">
          We offer a range of professional makeup and hair styling services tailored to your needs.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {SERVICES_DATA.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
              <h3 className="font-serif text-2xl font-semibold text-stone-800 mb-3">{service.title}</h3>
              <p className="text-stone-600 mb-4 h-20">{service.description}</p>
              <div className="border-t border-stone-200 pt-4 flex justify-between items-center">
                <span className="text-amber-600 font-bold text-lg">{service.price}</span>
                <a href="#contact" className="text-stone-600 font-semibold hover:text-amber-600 transition-colors duration-300">Learn More</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
