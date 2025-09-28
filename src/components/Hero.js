
'use client';
import React, { useState, useEffect } from "react";
import Image from "next/image";

const sliderImages = [
	"/images/truck1.jpeg",
	"/images/truck2.jpg",
    "/images/truck3.jpg",
    "/images/truck4.jpg",
        "/images/truck5.webp",
];

const Hero = () => {
	const [current, setCurrent] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrent((prev) => (prev + 1) % sliderImages.length);
		}, 4000);
		return () => clearInterval(interval);
	}, []);

	const handleWhatsAppClick = () => {
		const phoneNumber = '+9230341114735';
		const message = 'Hello! I would like to get a quote for transport services.';
		const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
		window.open(whatsappUrl, '_blank');
	};

	return (
		<section className="relative w-full h-screen overflow-hidden">
			{/* Background Image Slider */}
			<div className="absolute inset-0">
				{sliderImages.map((src, idx) => (
					<Image
						key={src}
						src={src}
						alt="Professional transport services"
						fill
						className={`object-cover transition-opacity duration-1000 ease-in-out ${
							idx === current ? 'opacity-100' : 'opacity-0'
						}`}
						priority={idx === current}
					/>
				))}
				
				{/* Dark Overlay */}
				<div className="absolute inset-0 bg-black/60" />
			</div>

			{/* Hero Content */}
			<div className="relative z-10 h-full flex items-center justify-center">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
					{/* Heading */}
					<h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
						<span className="text-white">Paras </span>
						<span className="text-blue-400">Goods</span>
					</h1>

					{/* Description */}
					<p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
						Your trusted partner in reliable, safe, and efficient logistics solutions across Pakistan. 
						We provide professional transport services with our modern fleet of vehicles.
					</p>

					{/* CTA Buttons */}
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<button
							onClick={handleWhatsAppClick}
							className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
						>
							Get Quote on WhatsApp
						</button>
						
						<button 
							onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
							className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
						>
							View Our Services
						</button>

						<button 
							onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
							className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
						>
							Contact Us
						</button>
					</div>
				</div>
			</div>

			{/* Slider Indicators */}
			<div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex space-x-3">
				{sliderImages.map((_, idx) => (
					<button
						key={idx}
						onClick={() => setCurrent(idx)}
						className={`w-3 h-3 rounded-full transition-all duration-300 ${
							idx === current ? 'bg-white' : 'bg-white/40 hover:bg-white/60'
						}`}
					/>
				))}
			</div>
		</section>
	);
};

export default Hero;

