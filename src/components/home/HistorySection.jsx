import React from 'react';

const HistorySection = () => {
    const historyData = [
        { year: "1971", title: "Founded in London", desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { year: "1986", title: "Firm Expansion", desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
        { year: "1991", title: "Landmark Case Victory", desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry." },
    ];

    return (
        <section className="container mx-auto px-4 py-20 flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2 space-y-8">
                <div className="overflow-hidden">
                    <img src="/images/image1.png" alt="Scales" className="w-full object-cover" />
                </div>
                <div className="overflow-hidden">
                    <img src="/images/image2.png" alt="Lawyer" className="w-full object-cover" />
                </div>
            </div>

            <div className="lg:w-1/2 relative">
                <h2 className="forum-font text-4xl lg:text-5xl text-gray-900 leading-tight mb-16">
                    Serving clients in every area of law since 1971 with experience and dedication.
                </h2>

                <div className="space-y-16 relative">
                    <div className="absolute right-0 top-0 h-full w-px bg-gray-100 hidden md:block"></div>

                    <div className="absolute -right-4 top-20 hidden md:flex flex-col gap-10">
                        <span className="text-3xl text-gray-300 cursor-pointer hover:text-black">↑</span>
                        <span className="text-3xl text-[#B88E71] cursor-pointer hover:text-black">↓</span>
                    </div>

                    {historyData.map((item, index) => (
                        <div key={index} className="max-w-md">
                            <h3 className="forum-font text-5xl text-gray-900 mb-4">{item.year}</h3>
                            <div className="flex items-center gap-4 mb-3">
                                <h4 className="forum-font text-2xl text-gray-800">{item.title}</h4>
                                <div className="h-px w-20 bg-[#B88E71]"></div>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                {item.desc} {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HistorySection;