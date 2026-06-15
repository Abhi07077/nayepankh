import React from 'react';
import { Lightbulb, HeartHandshake, BookOpen } from 'lucide-react';

const CoreValues = () => {
  const values = [
    {
      title: "Empowerment",
      description: "We equip individuals with the knowledge and tools they need to build a self-sustainable and brighter future.",
      icon: Lightbulb,
      color: "text-amber-500",
      animation: "animate-[pulse_2s_ease-in-out_infinite]"
    },
    {
      title: "Compassion",
      description: "Our work is driven by pure empathy. We treat every individual we serve with utmost respect, dignity, and unconditional love.",
      icon: HeartHandshake,
      color: "text-red-500",
      animation: "animate-[bounce_2s_infinite]"
    },
    {
      title: "Education",
      description: "We believe education is the most powerful weapon. We strive to provide quality learning opportunities to every underprivileged child.",
      icon: BookOpen,
      color: "text-blue-500",
      animation: "animate-[pulse_3s_ease-in-out_infinite]"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-sand rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-sm font-bold text-brand-primary tracking-widest uppercase mb-2">Our Foundation</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-secondary mb-4">
            Core Values
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            The principles that guide our mission and ensure we make a genuine difference in the lives of the underprivileged.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-8 bg-brand-sand rounded-2xl shadow-sm"
              >
                {/* Animated Icon Container */}
                <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center mb-6 relative overflow-hidden">
                  <Icon
                    size={40}
                    strokeWidth={1.5}
                    className={`${value.color} ${value.animation}`}
                  />
                </div>

                <h4 className="text-xl md:text-2xl font-bold text-brand-secondary mb-4">
                  {value.title}
                </h4>

                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CoreValues;
