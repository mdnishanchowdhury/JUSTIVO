import React from 'react';

const InfoSection = () => {
  return (
    <section className="w-full border-t border-gray-100 bg-white">
      <div className="container mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-3 gap-0">
        
        <div className="md:border-r border-gray-100 p-8 lg:p-12">
          <h2 className="forum-font text-4xl lg:text-5xl text-gray-900 leading-snug">
            Driving impact through global legal initiatives
          </h2>
          <p className="text-gray-500 mt-6 text-sm leading-relaxed max-w-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        <div className="md:border-r border-gray-100 p-8 lg:p-12 flex flex-col justify-center">
          <h3 className="forum-font text-2xl text-gray-800 leading-relaxed">
            Smart, actionable tips for modern businesses
          </h3>
          <button className="mt-8 text-sm font-semibold flex items-center gap-2 hover:text-green-600 transition-colors uppercase tracking-widest">
            Read More <span className="text-lg">↗</span>
          </button>
        </div>

        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <h2 className="forum-font text-6xl lg:text-7xl text-gray-900">
            960k+
          </h2>
          <p className="text-gray-600 mt-4 text-lg forum-font">
            Helping you move forward with confidence
          </p>
          <button className="mt-8 text-sm font-semibold flex items-center gap-2 hover:text-green-600 transition-colors uppercase tracking-widest">
            Read More <span className="text-lg">↗</span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default InfoSection;