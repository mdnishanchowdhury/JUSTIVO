import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#051D2C] forum-font text-white pt-20 pb-10 px-6 md:px-12 relative overflow-hidden font-sans">

            <div className="absolute left-1/4 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none hidden md:block">
                <img
                    src="/images/footer.png"
                    alt="Lady Justice"
                    className="h-100 grayscale brightness-200"
                />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">


                    <div className="space-y-10">
                        <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                            Together, we build smarter <br /> legal outcomes
                        </h2>
                        <div className="flex gap-6 text-sm text-gray-300">
                            <a href="#" className="hover:text-white transition-colors">Linkedin ↗</a>
                            <a href="#" className="hover:text-white transition-colors">Facebook ↗</a>
                            <a href="#" className="hover:text-white transition-colors">Twitter ↗</a>
                        </div>
                    </div>

                    <div className="md:pl-12 space-y-8">
                        <div className="space-y-1">
                            <p className="text-xl md:text-2xl font-light hover:text-[#B98E73] cursor-pointer">contact@emailcom</p>
                            <p className="text-xl md:text-2xl font-light hover:text-[#B98E73] cursor-pointer">consultancy@emailcom</p>
                        </div>
                        <a href="#" className="text-sm text-gray-300 inline-block border-b border-gray-600 pb-1 hover:border-white transition-all">
                            Google Maps ↗
                        </a>
                    </div>

                    <div className="text-left md:text-right space-y-10">
                        <div className="text-sm text-gray-300 leading-relaxed">
                            612-7 Roanoke Rd, <br />
                            Toronto, ON M3A 1E3, <br />
                            Canada
                        </div>
                        <div className="space-y-1">
                            <p className="text-2xl font-light">+1-416-8241228</p>
                            <p className="text-2xl font-light">+1-416-8241228</p>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs text-gray-500 uppercase tracking-widest">
                        2025 thememarch All right reserved
                    </p>

                    <nav className="flex flex-wrap justify-center gap-6 md:gap-8 text-sm font-medium">
                        <a href="#" className="hover:text-[#B98E73] transition-colors">Home</a>
                        <a href="#" className="hover:text-[#B98E73] transition-colors">About Us</a>
                        <a href="#" className="hover:text-[#B98E73] transition-colors">Practice Areas</a>
                        <a href="#" className="hover:text-[#B98E73] transition-colors">Our Team</a>
                        <a href="#" className="hover:text-[#B98E73] transition-colors">Case Studies</a>
                        <a href="#" className="hover:text-[#B98E73] transition-colors">Blog</a>
                        <a href="#" className="hover:text-[#B98E73] transition-colors">Contact</a>
                    </nav>
                </div>
            </div>
        </footer>
    );
};

export default Footer;