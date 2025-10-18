
import React from 'react';
import { NAV_LINKS } from '../constants';
import { InstagramIcon, WhatsAppIcon, FacebookIcon } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Elegance Artistry</h3>
            <p className="text-stone-300">Crafting timeless beauty for your most memorable moments.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="text-stone-300 hover:text-amber-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Connect With Us</h3>
            <div className="flex justify-center md:justify-start space-x-6">
              <a href="#" aria-label="Instagram" className="text-stone-300 hover:text-amber-400 transition-colors">
                <InstagramIcon className="w-6 h-6" />
              </a>
              <a href="#" aria-label="WhatsApp" className="text-stone-300 hover:text-amber-400 transition-colors">
                <WhatsAppIcon className="w-6 h-6" />
              </a>
              <a href="#" aria-label="Facebook" className="text-stone-300 hover:text-amber-400 transition-colors">
                <FacebookIcon className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-stone-700 mt-8 pt-6 text-center text-stone-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Elegance Artistry. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
