import React from 'react';
import type { Service, PortfolioItem, Testimonial } from './types';

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
];

export const SERVICES_DATA: Service[] = [
  {
    title: 'Bridal Makeup',
    description: 'A complete bridal package including consultation, trial, and wedding day application.',
    price: '$350',
  },
  {
    title: 'Event Hair Styling',
    description: 'Elegant updos, flowing curls, or any style to make your special occasion perfect.',
    price: '$150',
  },
  {
    title: 'Photoshoot Glam',
    description: 'Camera-ready makeup and hair designed to make you shine in front of the lens.',
    price: 'Starting at $200',
  },
  {
    title: 'Makeup Lesson',
    description: 'A one-on-one session to master your daily makeup routine or learn advanced techniques.',
    price: '$180',
  },
   {
    title: 'Special Occasion Makeup',
    description: 'Perfect for proms, galas, or any event where you want to look your best.',
    price: '$120',
  },
  {
    title: 'Creative Styling',
    description: 'Editorial and creative looks for when you need something unique and artistic.',
    price: 'Inquire for rates',
  },
];

export const PORTFOLIO_IMAGES: PortfolioItem[] = [
  { id: 1, imageUrl: 'https://plugins-media.makeupar.com/smb/blog/post/2024-03-19/4041e023-9c32-4040-9f68-729eb8e153d0.png', category: 'Bridal' },
  { id: 2, imageUrl: 'https://i.pinimg.com/564x/0d/3a/37/0d3a37614da6b6450ce3d64c9369f05c.jpg', category: 'Event' },
  { id: 3, imageUrl: 'https://i.pinimg.com/474x/64/15/ab/6415abcb8d0cb8e3361dc78923e4a5bf.jpg', category: 'Photoshoot' },
  { id: 4, imageUrl: 'https://i.pinimg.com/736x/ec/97/bf/ec97bf1580a60d66ccfc98ed50e46200.jpg', category: 'Bridal' },
  { id: 5, imageUrl: 'https://i.pinimg.com/736x/78/30/d3/7830d3e932d168b95bd5b90b99e76c28.jpg', category: 'Editorial' },
  { id: 6, imageUrl: 'https://i.pinimg.com/736x/2c/35/62/2c35623e587e35bd0bb6b0402a8b95e8.jpg', category: 'Event' },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    quote: "She is a true artist! I felt like a princess on my wedding day. The makeup was flawless and lasted all night. I couldn't have asked for more.",
    name: 'Jessica L.',
    title: 'Bride',
    imageUrl: 'https://i.pinimg.com/564x/e0/54/e9/e054e9bdc98f3b52324787224b7856ee.jpg',
  },
  {
    quote: "Her professionalism and talent are unmatched. She listened to exactly what I wanted for my photoshoot and delivered beyond my expectations. Highly recommend!",
    name: 'Samantha P.',
    title: 'Model',
    imageUrl: 'https://hips.hearstapps.com/hmg-prod/images/soft-glam-makeup-inspo-1628692087.png?crop=0.498xw:0.990xh;0.502xw,0&resize=1200:*',
  },
  {
    quote: "I've never felt more beautiful. The hair and makeup for the gala were absolutely stunning. I received so many compliments!",
    name: 'Emily R.',
    title: 'Gala Attendee',
    imageUrl: 'https://ik.imagekit.io/saubldfer/hamstech-blog/wp-content/uploads/2022/03/Title-Image-3.jpg',
  },
];

export const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
    </svg>
);

export const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);

export const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
);