'use client';
import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="/images/logo.png" 
                alt="Paras Goods Logo" 
                className="w-10 h-10 mr-3"
              />
              <span className="text-xl font-bold text-white">Paras Goods</span>
            </div>
            <p className="text-gray-400 mb-4">
              Professional transportation solutions for businesses across the region.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Food Transport</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Beverage Delivery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Commercial Goods</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Express Delivery</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#fleet" className="hover:text-white transition-colors">Our Fleet</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <span>+92 303 411 14735</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                <span>info@parasgoods.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p>&copy; 2025 Paras Goods Transport Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;