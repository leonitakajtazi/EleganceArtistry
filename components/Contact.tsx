
import React, { useState } from 'react';
import { InstagramIcon, WhatsAppIcon } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here (e.g., API call)
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-stone-800 mb-4">Get In Touch</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Ready to book your appointment or have a question? Fill out the form below or reach out via social media.
            </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-rose-50/30 p-8 rounded-lg">
                <h3 className="font-serif text-3xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-4 text-stone-700">
                    <p><strong>Email:</strong> contact@eleganceartistry.com</p>
                    <p><strong>Phone:</strong> (123) 456-7890</p>
                    <p><strong>Location:</strong> New York, NY</p>
                </div>
                <div className="mt-8">
                    <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
                    <div className="flex space-x-4">
                        <a href="#" className="text-stone-600 hover:text-amber-600 transition-colors"><InstagramIcon className="w-8 h-8"/></a>
                        <a href="#" className="text-stone-600 hover:text-amber-600 transition-colors"><WhatsAppIcon className="w-8 h-8"/></a>
                    </div>
                </div>
            </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-stone-700">Full Name</label>
              <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-700">Email Address</label>
              <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500" />
            </div>
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-stone-700">Service of Interest</label>
              <select name="service" id="service" required value={formData.service} onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 bg-white">
                <option value="">Select a service...</option>
                <option value="Bridal Makeup">Bridal Makeup</option>
                <option value="Event Hair Styling">Event Hair Styling</option>
                <option value="Photoshoot Glam">Photoshoot Glam</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-stone-700">Message</label>
              <textarea name="message" id="message" rows={4} required value={formData.message} onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"></textarea>
            </div>
            <div>
              <button type="submit" className="w-full bg-stone-800 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-amber-600 transition-all duration-300 transform hover:scale-105">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
