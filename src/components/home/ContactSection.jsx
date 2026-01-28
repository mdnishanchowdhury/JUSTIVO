import React from 'react';

const ContactSection = () => {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-white forum-font font-sans">

            <div className="w-full md:w-1/3 p-12 flex flex-col justify-center space-y-10">

                <div className="flex items-start gap-4">
                    <div className="bg-[#B98E73] p-3 text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="text-gray-500 text-sm font-semibold mb-1">Location:</h4>
                        <address className="not-italic text-[#B98E73] leading-relaxed text-sm">
                            612-7 Roanoke Rd,<br />
                            Toronto, ON M3A 1E3,<br />
                            Canada
                        </address>
                        <a href="#" className="text-xs text-gray-800 mt-2 inline-block border-b border-gray-400">Google Maps ↗</a>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="bg-[#B98E73] p-3 text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="text-gray-500 text-sm font-semibold mb-1">Email:</h4>
                        <p className="text-lg text-gray-800">contact@emailcom</p>
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <div className="bg-[#B98E73] p-3 text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="text-gray-500 text-sm font-semibold mb-1">Phone:</h4>
                        <p className="text-lg text-gray-800">+1-416-8241228</p>
                        <p className="text-lg text-gray-800">+1-416-8241228</p>
                    </div>
                </div>

                <button className="w-max px-6 py-2 border border-gray-200 text-gray-400 text-sm flex items-center gap-2 hover:bg-gray-50 transition-colors mt-4">
                    Read More ↗
                </button>
            </div>

            <div className="w-full md:w-2/3 bg-[#F7EFE9] p-12 md:p-24 relative border-l border-[#B98E73]/30">
                <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-12 leading-tight max-w-md">
                    Fill out the form we will get in touch shortly
                </h2>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                    <div className="relative">
                        <input type="text" placeholder="First name..." className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#B98E73] text-sm placeholder-gray-400" />
                    </div>
                    <div className="relative">
                        <input type="text" placeholder="Last name..." className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#B98E73] text-sm placeholder-gray-400" />
                    </div>
                    <div className="relative">
                        <input type="email" placeholder="Email..." className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#B98E73] text-sm placeholder-gray-400" />
                    </div>
                    <div className="relative">
                        <input type="tel" placeholder="Phone..." className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#B98E73] text-sm placeholder-gray-400" />
                    </div>
                    <div className="relative md:col-span-2">
                        <input type="text" placeholder="Subject..." className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#B98E73] text-sm placeholder-gray-400" />
                    </div>
                    <div className="relative md:col-span-2 pt-10">
                        <input type="text" placeholder="First name..." className="w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-[#B98E73] text-sm placeholder-gray-400 pb-20" />
                    </div>

                    <div className="md:col-span-2">
                        <button className="bg-black text-white px-8 py-3 text-sm font-medium hover:bg-gray-800 transition-colors uppercase tracking-widest">
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContactSection;