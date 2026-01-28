import React from 'react';

const CaseStudySection = () => {
    const cases = [
        {
            image: "/images/case1.jpg",
            title: "Secured $2.5m settlement in construction injury case",
        },
        {
            image: "/images/case2.png",
            title: "Won full custody for father in complex divorce case",
            hasHover: true,
        },
        {
            image: "/images/case3.jpg",
            title: "Cleared wrongfully accused client in criminal defense case",
        },
        {
            image: "/images/case4.jpg",
            title: "Closed a major m&a deal with full legal oversight",
        },
    ];

    return (
        <section className="bg-white py-20 forum-font">
            <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-10">

                <div className="lg:w-1/4">
                    <h2 className="forum-font text-4xl text-gray-900 sticky top-10">
                        Case study
                    </h2>
                </div>

                <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                    {cases.map((item, index) => (
                        <div key={index} className="group cursor-pointer">
                            <div className="relative overflow-hidden mb-6 aspect-4/3">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                {item.hasHover && (
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                                            <span className="text-[#B88E71] text-2xl">↗</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <h3 className="forum-font text-xl md:text-2xl text-gray-800 leading-snug group-hover:text-[#B88E71] transition-colors">
                                {item.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudySection;