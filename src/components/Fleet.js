'use client';
import React from 'react';

const Fleet = () => {
  const fleet = [
    { type: "Small Delivery Vans", count: "15+", description: "Quick and efficient urban deliveries" },
    { type: "Closed Door Trucks", count: "10+", description: "Secure cargo transportation" },
    { type: "Flat Bed Trucks", count: "8+", description: "Heavy machinery and construction materials" },
    { type: "FTL Trucks", count: "12+", description: "Full Truckload services for large shipments" },
    { type: "Half Body Trucks", count: "6+", description: "Medium-sized cargo transportation" },
    { type: "Tanker Trucks", count: "5+", description: "Liquid and bulk material transport" },
    { type: "All Type Mazda", count: "20+", description: "Complete range of Mazda commercial vehicles" }
  ];

  return (
    <section id="fleet" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Truck Solutions</h2>
          <p className="text-xl text-gray-600">Comprehensive fleet of specialized vehicles for all your transportation needs</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 text-black">
          {fleet.map((vehicle, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-2xl font-bold text-blue-600 mb-2">{vehicle.count}</div>
              <h3 className="text-lg font-semibold mb-3 text-gray-900">{vehicle.type}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{vehicle.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;