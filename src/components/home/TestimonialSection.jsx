import React from 'react';
import { IoIosArrowRoundBack } from 'react-icons/io';

const TestimonialSection = () => {
  const reviewers = [
    "Mostahid Patwary",
    "Grace Morgan",
    "Benjamin Scott",
    "James Walker",
    "Emma Wallace"
  ];

  return (
    <div className='mt-20 forum-font'>
      <section className="bg-[#041C2C] py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center">

          <div className="flex justify-center gap-2 mb-10">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className="text-white text-2xl">★</span>
            ))}
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed forum-font">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
              standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make
              a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining
              essentially unchanged. It was popularised in the 1960s.
            </p>
          </div>

          <div className="flex flex-col items-center mb-16">
            <img
              src="/images/man.jpg"
              alt="James Walker"
              className="w-16 h-16 rounded-full object-cover mb-4 border border-gray-600"
            />
            <h3 className="forum-font text-white text-xl">James walker</h3>
            <p className="text-gray-500 text-sm">From USA</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-10 border-t border-gray-800 pt-10">
            {reviewers.map((name, index) => (
              <button
                key={index}
                className={`forum-font text-sm md:text-base transition-colors ${name === "James Walker" ? "text-white border-b border-white" : "text-gray-500 hover:text-gray-300"
                  }`}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="flex justify-center items-center gap-2 text-[#B88E71] cursor-pointer hover:underline">
            <span className="text-sm border-b border-[#B88E71] forum-font">Check out our google review</span>
            <span className="text-xl"><IoIosArrowRoundBack /></span>
          </div>

          <div className="absolute bottom-10 right-10 md:right-32 opacity-20 hidden lg:block">
            <div className="w-32 h-32 border-2 border-green-700 flex items-center justify-center">
              <span className="text-green-600 text-8xl font-serif">"</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TestimonialSection;