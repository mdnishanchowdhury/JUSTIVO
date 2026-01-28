import React from 'react';

const RecentNews = () => {
    const newsData = [
        {
            id: 1,
            date: "June 2025",
            category: "NEWS",
            image: "/images/news1.jpg",
            title: "When should you hire a lawyer? A practical guide for individuals & businesses",
            active: true
        },
        {
            id: 2,
            date: "June 2025",
            category: "NEWS",
            image: "/images/news2.png",
            title: "Divorce and child custody: what you need to know in the United States of America",
            active: false
        },
        {
            id: 3,
            date: "June 2025",
            category: "NEWS",
            image: "/images/news-3.jpg",
            title: "How we achieved a landmark victory in a office workplace harassment case",
            active: false
        }
    ];
    return (
        <section className="max-w-7xl forum-font mx-auto px-6 py-20 bg-white font-sans">

            <div className="flex items-center justify-between mb-16 border-b border-gray-100 pb-8">
                <span className="text-xs uppercase tracking-[0.2em] text-gray-500 font-medium">News</span>
                <h2 className="text-4xl md:text-5xl font-serif text-gray-800">Our recent news</h2>
                <div className="hidden md:block w-1/3 h-px bg-gray-200"></div>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {newsData.map((item) => (
                    <div key={item.id} className="group cursor-pointer">

                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-[#B98E73]"></span>
                                <span className="text-[10px] font-bold tracking-widest text-gray-400">{item.category}</span>
                            </div>
                            <span className="text-[10px] text-gray-400 font-medium uppercase leading-tight text-right">
                                {item.date.split(' ')[0]} <br /> {item.date.split(' ')[1]}
                            </span>
                        </div>


                        <div className={`relative aspect-4/3 overflow-hidden mb-6 ${item.id === 3 ? 'border-4 border-yellow-400' : ''}`}>
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>

                        <div className="flex items-start gap-4">
                            <h3 className={`text-lg leading-snug grow font-medium ${item.active ? 'text-[#B98E73] underline decoration-1 underline-offset-4' : 'text-gray-800 hover:text-[#B98E73] transition-colors'}`}>
                                {item.title}
                            </h3>

                            <div className={`shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${item.active ? 'bg-[#B98E73] border-[#B98E73] text-white' : 'border-gray-200 text-gray-400 group-hover:border-[#B98E73] group-hover:text-[#B98E73]'}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RecentNews;