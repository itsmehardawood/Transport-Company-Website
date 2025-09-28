'use client';
import React from 'react';
import { Truck, Shield, Clock, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Food & Beverage Transport",
      description: "Temperature-controlled delivery for fresh food and beverages",
      icon: <Truck className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Commercial Goods",
      description: "Reliable transportation for commercial products and supplies",
      icon: <Shield className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Express Delivery",
      description: "Fast and secure same-day delivery services",
      icon: <Clock className="w-8 h-8 text-blue-600" />
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">Comprehensive transportation solutions tailored to your business needs</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;