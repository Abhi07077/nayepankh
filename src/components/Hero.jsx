import React from "react";
import banner from '../assets/gallery/gallery4.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative h-[70vh] min-h-[450px] md:h-[90vh] md:min-h-[600px] flex items-center justify-center">
      {/* Background Image with Fallback */}
      <div className="absolute inset-0 z-0">
        <img
          src={banner}
          alt="Children smiling - NayePankh Foundation"
          className="w-full h-full object-cover object-[center_40%]"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop";
          }}
        />
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
          It's that easy to bring a Smile on Their Faces
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 md:mb-10 max-w-2xl">
          We don't ask for much, just help us with what you can- Be it Money, Skill or Your Time.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
          <button className="bg-brand-primary text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-md font-semibold hover:bg-brand-primary/90 transition-colors shadow-lg text-base sm:text-lg transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
            Donate
          </button>
          <a href="#volunteer" className="inline-block text-center bg-transparent border-2 border-white text-white px-6 py-2.5 sm:px-8 sm:py-3 rounded-md font-semibold hover:bg-white/10 transition-colors shadow-lg text-base sm:text-lg transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
            Join Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
