import { FaStar } from "react-icons/fa";

const InternSection = () => {
    return (
        <section className="relative w-full pt-32 bg-white overflow-hidden forum-font">
            <div className="container mx-auto px-4 relative min-h-125 flex flex-col items-center justify-center text-center">

                <div className="absolute top-0 right-[10%] lg:right-[15%] w-44 h-44 lg:w-64 lg:h-64 z-20 hidden md:block pb-20">
                    <img src="/images/intern2.png" alt="Lawyer" className="w-full h-full object-cover" />
                </div>

                <div className="absolute left-[5%] lg:left-[10%] top-1/2 -translate-y-1/2 w-40 h-40 lg:w-56 lg:h-56 z-10 hidden md:block ">
                    <img src="/images/intern1.png" alt="Intern" className="w-full h-full object-cover shadow-lg" />
                </div>

                <div className="absolute bottom-10 right-[5%] lg:right-[10%] w-40 h-40 lg:w-56 lg:h-56 z-10 hidden md:block pt-20">
                    <img src="/images/intern3.jpg" alt="Professional" className="w-full h-full object-cover shadow-lg" />
                </div>

                <div className="z-30 max-w-2xl px-4 py-20">
                    <h2 className="forum-font text-5xl md:text-7xl text-gray-900 mb-6 lowercase">
                        become our intern
                    </h2>
                    <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-10 max-w-sm mx-auto">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                        eiusmod tempor incididunt ut labore et dolore. magna
                    </p>

                    <button className="bg-[#B88E71] text-white px-10 py-4 flex items-center gap-4 hover:bg-[#a17a5f] transition-all mx-auto forum-font text-xl shadow-md">
                        Free Consultation
                        <span className="text-2xl">→</span>
                    </button>
                </div>
            </div>

            <div className="w-full bg-[#F9F5F2] border-y border-gray-100 py-6 mt-10 overflow-hidden">
                <div className="flex whitespace-nowrap animate-marquee items-center gap-10">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center gap-10 shrink-0">
                            <span className="forum-font text-3xl text-gray-800">Since 1987</span>
                            <span className="text-[#B88E71] text-2xl"><FaStar /></span>
                            <span className="forum-font text-3xl text-gray-800">Thousands of cases won</span>
                            <span className="text-[#B88E71] text-2xl"><FaStar /></span>
                            <span className="forum-font text-3xl text-gray-800">Nationwide legal support</span>
                            <span className="text-[#B88E71] text-2xl"><FaStar /></span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InternSection;