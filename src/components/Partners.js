'use client';
import React, { useState, useEffect } from 'react';

const Partners = () => {
  const [currentPartnerSlide, setCurrentPartnerSlide] = useState(0);

  const partners = [
    { name: "Aftab", logo: "/images/aftab.png" },
    { name: "Associate Technologies", logo: "/images/associate.png" },
    { name: "Alyo", logo: "/images/aylo.jpeg" },
    { name: "Bonjour", logo: "/images/bonjour.png" },
    { name: "Brite Foods", logo: "/images/brite.jpeg" },
    { name: "Frutaz", logo: "/images/frutaz.png" },
    { name: "Khilafat Cola", logo: "/images/khilafat.jpeg" },
    { name: "Shezan", logo: "/images/shezan.png" },
    { name: "Maza", logo: "/images/maza.png" },
    { name: "Hammad Engineering", logo: "/images/hammad.jpeg" },
    { name: "Beverage Hub", logo: "/images/transpower.png" }
  ];

  // Auto-slide for partners
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPartnerSlide(prev => (prev + 1) % Math.ceil(partners.length / 3));
    }, 3000);
    return () => clearInterval(timer);
  }, [partners.length]);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted Partners</h2>
          <p className="text-xl text-gray-600">Proud to serve leading businesses in the food and beverage industry</p>
        </div>
        
        {/* Partners Slider */}
        <div className="relative">
          <div className="flex transition-transform duration-500 ease-in-out"
               style={{ transform: `translateX(-${currentPartnerSlide * 100}%)` }}>
            {Array.from({ length: Math.ceil(partners.length / 3) }).map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                  {partners.slice(slideIndex * 3, slideIndex * 3 + 3).map((partner, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:border-blue-300 group">
                      <div className="flex items-center justify-center h-20 mb-4">
                        <img 
                          src={partner.logo} 
                          alt={`${partner.name} Logo`}
                          className="max-h-16 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                        />
                      </div>
                      <div className="text-center">
                        <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                          {partner.name}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Slider Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(partners.length / 3) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPartnerSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentPartnerSlide === index 
                    ? 'bg-blue-600 w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
          
          {/* Optional: Navigation Arrows */}
          <button
            onClick={() => setCurrentPartnerSlide(prev => 
              prev === 0 ? Math.ceil(partners.length / 3) - 1 : prev - 1
            )}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors hidden md:block"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={() => setCurrentPartnerSlide(prev => 
              (prev + 1) % Math.ceil(partners.length / 3)
            )}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors hidden md:block"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Partners;