
import React from 'react';
import { TESTIMONIALS_DATA } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-rose-50/30">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl lg:text-5xl font-bold text-stone-800 mb-12">What Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center">
              <img src={testimonial.imageUrl} alt={testimonial.name} className="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-rose-100" />
              <p className="text-stone-600 italic mb-6">"{testimonial.quote}"</p>
              <h3 className="font-semibold text-stone-800 text-lg">{testimonial.name}</h3>
              <p className="text-amber-600">{testimonial.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
