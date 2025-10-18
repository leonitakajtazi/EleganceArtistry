
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="w-full h-full">
            <img src="https://plugins-media.makeupar.com/smb/blog/post/2024-03-19/4041e023-9c32-4040-9f68-729eb8e153d0.png" alt="Makeup Artist" className="rounded-lg shadow-xl object-cover w-full h-full" />
          </div>
          <div>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-stone-800 mb-6">About The Artist</h2>
            <p className="text-stone-600 mb-4 leading-relaxed">
              Welcome to my world of beauty! I'm a passionate and certified makeup artist and hair stylist with over a decade of experience in the industry. My journey began with a love for transformation and the power of makeup to enhance natural beauty and boost confidence.
            </p>
            <p className="text-stone-600 mb-6 leading-relaxed">
              My philosophy is centered around creating personalized looks that reflect your unique style and personality. Whether it's for your wedding day, a special event, or a photoshoot, I am dedicated to making you look and feel absolutely radiant. Using only high-quality products and the latest techniques, I strive for a flawless, long-lasting finish.
            </p>
            <a href="#portfolio" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors duration-300 group">
              View My Work
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 ml-2">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
