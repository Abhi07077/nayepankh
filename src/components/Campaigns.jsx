import React from 'react';
import { ArrowRight } from 'lucide-react';
import a1 from '../assets/activity1.jpg';
import a2 from '../assets/activity2.webp';
import g3 from '../assets/gallery/gallery3.jpg';

const Campaigns = () => {
  const campaigns = [
    {
      id: 1,
      image: a1,
      date: "June 2026",
      title: "Spreading Smiles: Gift Distribution",
      description: "Our volunteers spent a joyous day interacting with children, distributing small gifts and spreading happiness to brighten their day."
    },
    {
      id: 2,
      image: a2,
      date: "May 2026",
      title: "Celebrating Special Moments",
      description: "We believe in sharing joy. Our team celebrated a birthday with children in the community, cutting a cake and creating unforgettable memories together."
    },
    {
      id: 3,
      image: g3,
      date: "April 2026",
      title: "National Festival Celebrations",
      description: "Fostering a spirit of patriotism and togetherness, we celebrated our national festival by sharing sweets and smiles with the youngest members of our society."
    }
  ];

  return (
    <section id="campaigns" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-sm font-bold text-brand-primary tracking-widest uppercase mb-2">Our Impact</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-secondary">
            Latest Campaigns
          </h3>
        </div>

        {/* Campaigns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="group bg-white rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative h-56 md:h-60 w-full bg-gray-100">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
              </div>

              {/* Content Container */}
              <div className="p-6 md:p-8 flex flex-col flex-grow mt-1">
                <h4 className="text-xl font-bold text-brand-secondary mb-1 group-hover:text-brand-primary transition-colors line-clamp-2">
                  {campaign.title}
                </h4>
                <p className="text-xs font-semibold text-brand-primary mb-3 uppercase tracking-wider">
                  {campaign.date}
                </p>

                <p className="text-gray-600 mb-6 line-clamp-2 leading-relaxed flex-grow text-sm md:text-base">
                  {campaign.description}
                </p>

                {/* Read More Link */}
                <a
                  href={`#campaign-${campaign.id}`}
                  className="group/link inline-flex items-center text-brand-primary font-semibold text-sm hover:text-blue-800 transition-colors mt-auto"
                >
                  Read More
                  <ArrowRight size={16} className="ml-1.5 transform group-hover/link:translate-x-1.5 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Campaigns;
