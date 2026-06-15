import React from 'react';
import cert1 from '../assets/certificate1.avif';
import cert2 from '../assets/certificate2.avif';
import cert3 from '../assets/certificate3.avif';

const Accreditation = () => {
  const certificates = [
    { src: cert1, alt: "12A Registration Certificate" },
    { src: cert2, alt: "80G Tax Exemption Certificate" },
    { src: cert3, alt: "CSR Registration Certificate" },
  ];

  return (
    <section id="accreditation" className="py-16 md:py-24 bg-white relative">
      {/* Subtle Background Pattern or Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-30 pointer-events-none">
         <div className="absolute top-20 left-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl"></div>
         <div className="absolute bottom-20 right-10 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-sm font-bold text-brand-primary tracking-widest uppercase mb-2">Our Accreditations</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-secondary mb-4">
            Recognized and Trusted
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We are fully transparent and compliant. NayePankh Foundation is proudly registered under section 80G and 12A, ensuring your contributions are secure and tax-exempt.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 justify-center items-stretch">
          {certificates.map((cert, index) => (
            <div 
              key={index} 
              className="group relative p-4 bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col justify-between"
            >
              <div className="overflow-hidden rounded-xl bg-brand-sand flex items-center justify-center p-2 h-full">
                <img 
                  src={cert.src} 
                  alt={cert.alt} 
                  className="w-full h-auto object-contain transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/400x550/f9fafb/0A1172?text=Certificate";
                  }}
                />
              </div>
              <div className="mt-5 text-center">
                <div className="w-12 h-1 bg-brand-primary mx-auto mb-3 rounded-full opacity-50 group-hover:w-20 transition-all duration-300"></div>
                <p className="text-brand-secondary font-bold text-base md:text-lg">{cert.alt}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Accreditation;
