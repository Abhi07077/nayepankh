import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import cert1 from '../assets/certificate1.avif';
import cert2 from '../assets/certificate2.avif';
import cert3 from '../assets/certificate3.avif';

const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const nodeRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => {
      if (nodeRef.current) {
        observer.unobserve(nodeRef.current);
      }
    };
  }, [end, duration, hasAnimated]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
};

const About = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const certificates = [
    { src: cert1, alt: "12A Registration Certificate" },
    { src: cert2, alt: "80G Tax Exemption Certificate" },
    { src: cert3, alt: "CSR Registration Certificate" },
  ];

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left Side: Story, Mission, Values */}
          <div className="flex flex-col justify-center">
            <h2 className="text-sm font-bold text-brand-primary tracking-widest uppercase mb-2">About Us</h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-secondary mb-6 leading-tight">
              Our Story & Mission
            </h3>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              "NayePankh Foundation" is a non governmental organisation with a strong desire to help the society and make it a better place for all, by doing everything in our power and to make our vision successful we would require your vital support. Service to mankind is the service to god. Let’s revolutionise the society together!.
            </p>
            <p className="text-gray-600 mb-10 text-lg leading-relaxed">
              We strongly believe that a small contribution from each of us can collectively make a massive impact on the society. Together, we can build a world where everyone has the wings to fly towards a brighter future.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 pt-6 border-t border-gray-100">
              <div className="border-l-4 border-brand-primary pl-4">
                <p className="text-3xl md:text-4xl font-bold text-brand-secondary">
                  <AnimatedCounter end={10} suffix="K+" />
                </p>
                <p className="text-sm md:text-base text-gray-500 mt-1 font-medium">Lives Impacted</p>
              </div>
              <div className="border-l-4 border-brand-primary pl-4">
                <p className="text-3xl md:text-4xl font-bold text-brand-secondary">
                  <AnimatedCounter end={50} suffix="+" />
                </p>
                <p className="text-sm md:text-base text-gray-500 mt-1 font-medium">Active Campaigns</p>
              </div>
              <div className="border-l-4 border-brand-primary pl-4 col-span-2 sm:col-span-1">
                <p className="text-3xl md:text-4xl font-bold text-brand-secondary">
                  <AnimatedCounter end={100} suffix="+" />
                </p>
                <p className="text-sm md:text-base text-gray-500 mt-1 font-medium">Volunteers</p>
              </div>
            </div>
          </div>

          {/* Right Side: Accreditation & Transparency */}
          <div className="flex flex-col lg:pl-8">
            <h2 className="text-sm font-bold text-brand-primary tracking-widest uppercase mb-2">Accreditation & Transparency</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-brand-secondary mb-6">
              Recognized & Trusted
            </h3>
            <p className="text-gray-600 mb-10 text-lg">
              We are fully transparent and compliant. Registered under section 80G and 12A, ensuring your contributions are secure and tax-exempt.
            </p>

            {/* Manual Slider for Certificates */}
            <div className="relative w-full max-w-sm mx-auto lg:mx-0 group bg-brand-sand rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="relative h-[400px] w-full overflow-hidden rounded-xl bg-white">
                {certificates.map((cert, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-500 ease-in-out flex items-center justify-center p-2 ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                      }`}
                  >
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      className="max-w-full max-h-full object-contain"
                    />
                    {/* Caption Overlay */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/90 to-transparent p-4 text-center">
                      <p className="text-brand-primary font-bold text-sm md:text-base drop-shadow-sm">
                        {cert.alt}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Left Arrow */}
              <button
                onClick={prevSlide}
                className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-20 bg-white shadow-md text-brand-secondary hover:text-brand-primary p-2 rounded-full transition-all duration-300 focus:outline-none"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Right Arrow */}
              <button
                onClick={nextSlide}
                className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-20 bg-white shadow-md text-brand-secondary hover:text-brand-primary p-2 rounded-full transition-all duration-300 focus:outline-none"
              >
                <ChevronRight size={24} />
              </button>

              {/* Indicators */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {certificates.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-brand-primary scale-125' : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                  />
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
