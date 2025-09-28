'use client';
import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Info Section */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="text-gray-300 mb-8 text-lg">
              Ready to streamline your transportation needs? Contact us today for a custom quote or to learn more about our services.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center">
                <MapPin className="w-6 h-6 text-blue-400 mr-4" />
                <div>
                  <div className="font-semibold">Address</div>
                  <div className="text-gray-300">
                    Nain Sikh Phoolon Wala Chowk, Sagghian Bay Pass Road, Lahore
                  </div>
                </div>
              </div>
              
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-blue-400 mr-4" />
                <div>
                  <div className="font-semibold">WhatsApp</div>
                  <div className="text-gray-300">+92 303 411 14735</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-blue-400 mr-4" />
                <div>
                  <div className="font-semibold">Operation Manager - Raja Zahid</div>
                  <div className="text-gray-300">0333-4463227</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <Phone className="w-6 h-6 text-blue-400 mr-4" />
                <div>
                  <div className="font-semibold">Gull Khan</div>
                  <div className="text-gray-300">0310-4846155</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <Mail className="w-6 h-6 text-blue-400 mr-4" />
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-gray-300">info@parasgoods.com</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Map Section */}
          <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13605.501116205467!2d74.258356!3d31.614977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191a6dfb2d2f6f%3A0x3a2e176dbf3e2c45!2sSagghian%20Bypass%20Rd%2C%20Lahore!5e0!3m2!1sen!2s!4v1695891112345!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
