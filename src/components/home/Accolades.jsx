import React from 'react';

const accoladesData = [
    {
        id: 1,
        stats: "54+",
        label: "/Years",
        subLabel: "of legal excellence",
        image: "/images/man1.jpg",
        title: "Best law firm of the year",
        description: "Awarded for outstanding legal service and client satisfaction across all practice areas."
    },
    {
        id: 2,
        stats: "500+",
        label: "/Cases",
        subLabel: "successfully resolved",
        image: "/images/man2.png",
        title: "Top litigation firm  national legal excellence awards",
        description: "Recognized for exceptional courtroom performance and high-profile case victories."
    },
    {
        id: 3,
        stats: "850k+",
        label: "/Areas",
        subLabel: "handled across jurisdictions",
        image: "/images/man3.png",
        title: "Client choice award for legal services",
        description: "Honored for consistent client satisfaction, trust, and long-term relationships."
    },
    {
        id: 4,
        stats: "10k+",
        label: "/Hours",
        subLabel: "of courtroom representation",
        image: "/images/man4.png",
        title: "Client choice award for legal services",
        description: "Honored for consistent client satisfaction, trust, and long-term relationships."
    }
];

const Accolades = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 py-12 bg-white mt-212.5 lg:mt-0 lg:pt-117.5 forum-font">
            <div className="flex flex-col">
                {accoladesData.map((item, index) => (
                    <div
                        key={item.id}
                        className={`flex flex-col md:flex-row items-center py-8 gap-8 border-b border-gray-100 last:border-0`}
                    >

                        <div className="w-full md:w-1/4 flex flex-col items-start">
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl md:text-5xl font-light text-gray-900">{item.stats}</span>
                                <span className="text-gray-400 text-sm font-medium">{item.label}</span>
                            </div>
                            <p className="text-gray-500 text-xs uppercase tracking-wider mt-1">
                                {item.subLabel}
                            </p>
                        </div>

                        <div className="w-full md:w-3/4 flex flex-col md:flex-row items-center gap-6">
                            <div className="relative w-32 h-32 shrink-0">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover rounded-tl-[30px] rounded-br-[30px] rounded-tr-lg rounded-bl-lg shadow-md"
                                />
                            </div>

                            <div className="grow text-center md:text-left">
                                <h3 className="text-xl md:text-2xl font-serif text-gray-800 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed max-w-lg">
                                    {item.description}
                                </p>
                            </div>

                            <div className="shrink-0">
                                <button className="w-12 h-12 rounded-full border border-orange-200 flex items-center justify-center text-orange-300 hover:bg-orange-50 hover:text-orange-500 transition-all duration-300">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.5}
                                        stroke="currentColor"
                                        className="w-5 h-5"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Accolades;