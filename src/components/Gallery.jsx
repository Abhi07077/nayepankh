import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import g1 from '../assets/gallery/gallery1.jpg';
import g2 from '../assets/gallery/gallery2.webp';
import g3 from '../assets/gallery/gallery3.jpg';
import g4 from '../assets/gallery/gallery4.jpg';
import g5 from '../assets/gallery/gallery5.jpg';
import g6 from '../assets/gallery/gallery6.jpg';

const Gallery = () => {
  const slides = [
    { src: g1, caption: "Spreading smiles in rural areas" },
    { src: g2, caption: "Providing essential Education" },
    { src: g3, caption: "Celebrating Special Moments" },
    { src: g4, caption: "Community support programs" },
    { src: g5, caption: "Empowering children" },
    { src: g6, caption: "Together, we make a difference" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-16 md:py-24 bg-brand-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-sm font-bold text-brand-primary tracking-widest uppercase mb-2">Our Gallery</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-secondary">
            Capturing Moments of Impact
          </h3>
        </div>

        {/* Slider Container */}
        <div className="relative max-w-5xl mx-auto group">
          {/* Main Image Area */}
          <div className="relative h-[400px] md:h-[600px] w-full overflow-hidden rounded-2xl shadow-xl">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
              >
                <img
                  src={slide.src}
                  alt={`Gallery slide ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {/* Caption Gradient Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 md:p-8 pt-20">
                  <p className="text-white text-xl md:text-2xl font-semibold text-center transform translate-y-0 transition-transform duration-500">
                    {slide.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/70 text-white hover:text-brand-primary p-2 md:p-3 rounded-full backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 focus:outline-none"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/70 text-white hover:text-brand-primary p-2 md:p-3 rounded-full backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 focus:outline-none"
          >
            <ChevronRight size={28} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
                  }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Gallery;
