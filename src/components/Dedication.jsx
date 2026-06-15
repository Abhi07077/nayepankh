import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import banner1 from '../assets/banner-bg.avif'
import banner2 from '../assets/banner-bg-2.avif'
import banner3 from '../assets/banner-bg-3.webp'


const dedications = [
  {
    id: 1,
    image: banner1,
    quote: "Welcome to NayePankh Foundation. We believe that every small effort counts in making a big difference in someone's life. Join us in our journey of compassion.",
  },
  {
    id: 2,
    image: banner2,
    quote: "It's incredibly rewarding to see the smiles on the faces of the children we help. That's what keeps us going every single day.",

  },
  {
    id: 3,
    image: banner3,
    quote: "Being part of NayePankh isn't just about charity; it's about building a compassionate community where everyone thrives and grows together.",
  }
];

const Dedication = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === dedications.length - 1 ? 0 : prevIndex + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === dedications.length - 1 ? 0 : prevIndex + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? dedications.length - 1 : prevIndex - 1));
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <h3 className="text-3xl md:text-5xl font-bold text-brand-secondary mb-4">
            Welcome to NayePankh Foundation
          </h3>
          <div className="w-24 h-1 bg-brand-primary mx-auto rounded-full"></div>
        </div>

        {/* Slider Container */}
        <div className="relative bg-brand-sand rounded-3xl shadow-xl overflow-hidden border border-gray-100">

          <div
            className="flex transition-transform duration-700 ease-in-out h-[500px] md:h-[600px]"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {dedications.map((item) => (
              <div
                key={item.id}
                className="w-full flex-shrink-0 relative group"
              >
                {/* Image Background */}
                <div className="absolute inset-0 w-full h-full">
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent z-10"></div>
                  <img
                    src={item.image}
                    alt={item.author}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-16 lg:p-20 text-white">
                  <Quote size={48} className="text-blue-400 opacity-50 mb-6" />
                  <p className="text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed mb-8 max-w-4xl text-blue-50">
                    "{item.quote}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/30 backdrop-blur-md flex items-center justify-center text-white transition-all hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/30 backdrop-blur-md flex items-center justify-center text-white transition-all hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
            {dedications.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-blue-400 w-8' : 'bg-white/50 hover:bg-white'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Dedication;
