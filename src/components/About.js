'use client';
import React from 'react';
import { Users, Shield, Clock } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Paras Goods Transport Services</h2>
          <p className="text-xl text-gray-600 max-w-7xl mx-auto">
            Paras Goods Transport Services is a trusted logistics partner for businesses across Pakistan. With over a decade of experience in the transportation industry, we have built our reputation on reliability, safety, and exceptional customer service.
            We specialize in providing trucks, Mazdas, and other commercial vehicles tailored to the diverse delivery needs of our clients. Whether it is food and beverages, industrial equipment, retail goods, or fragile shipments, we ensure that every delivery is handled with care and efficiency.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Experienced Team</h3>
            <p className="text-gray-600">Professional drivers and logistics experts with years of industry experience.</p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Safety First</h3>
            <p className="text-gray-600">Rigorous safety protocols and regular vehicle maintenance ensure secure transport.</p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Timely Delivery</h3>
            <p className="text-gray-600">Advanced tracking systems and efficient routes guarantee on-time deliveries.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;