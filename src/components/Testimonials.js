'use client';
import React from 'react';
import { Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Muhammad Ali",
      company: "Aftab",
      text: "Paras Goods has been a reliable partner for us. Their timely deliveries and professional handling make our supply chain stress-free.",
      rating: 5
    },
    {
      name: "Sarah Imran",
      company: "Associate Technologies",
      text: "Working with Paras Goods has simplified our logistics. The team is responsive and ensures our shipments reach without delays.",
      rating: 5
    },
    {
      name: "Hamza Khan",
      company: "Alyo",
      text: "We trust Paras Goods with our nationwide distribution. Their service quality and consistency are commendable.",
      rating: 4
    },
    {
      name: "Ayesha Malik",
      company: "Bonjour",
      text: "Paras Goods always delivers on time. Their professionalism has strengthened our business relationship.",
      rating: 5
    },
    {
      name: "Bilal Ahmed",
      company: "Brite Foods",
      text: "Paras Goods has played a big role in getting our products to market efficiently. Highly reliable partner!",
      rating: 5
    },
    {
      name: "Sana Fatima",
      company: "Frutaz",
      text: "Our juices stay fresh thanks to Paras Goods' excellent cold-chain logistics. Truly dependable service.",
      rating: 5
    },
    {
      name: "Zeeshan Akhtar",
      company: "Khilafat Cola",
      text: "Paras Goods ensures our beverages are always delivered in perfect condition. Great value and trustworthy team.",
      rating: 4
    },
    {
      name: "Nadia Hussain",
      company: "Shezan",
      text: "Paras Goods has been one of our most trusted distribution partners. Their commitment to quality is outstanding.",
      rating: 5
    },
    {
      name: "Omar Siddiqui",
      company: "Maza",
      text: "Paras Goods makes sure our drinks reach retailers on time, every time. Excellent coordination.",
      rating: 5
    },
    {
      name: "Farhan Iqbal",
      company: "Hammad Engineering",
      text: "We rely on Paras Goods for transporting our equipment safely. Their team is highly professional.",
      rating: 5
    },
    {
      name: "Rabia Khalid",
      company: "Beverage Hub",
      text: "Paras Goods has been instrumental in managing our logistics smoothly. Highly recommended for businesses.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600">Trusted by businesses across the region</p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Navigation]}
          navigation
          slidesPerView={1}
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 }, // show 4 on desktop
          }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-xl shadow-lg p-8 h-full">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">{testimonial.text}</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-blue-600">{testimonial.company}</div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
