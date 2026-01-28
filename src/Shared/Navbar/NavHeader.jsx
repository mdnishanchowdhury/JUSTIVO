import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

function NavHeader() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="w-full font-sans relative">
            <div className="border-b border-gray-100 hidden md:block">
                <div className="container mx-auto px-4 py-2 flex justify-between items-center text-sm text-gray-600">
                    <div className="flex gap-6">
                        <span className="forum-font text-[16px] hover:text-black border-b cursor-pointer">FAQ</span>
                        <span className="forum-font text-[16px] hover:text-black cursor-pointer">Personnel</span>
                        <span className="forum-font text-[16px] hover:text-black cursor-pointer">Our Expertise</span>
                    </div>
                    <div className="flex gap-8 forum-font text-[16px]">
                        <span>consultancy@email.com</span>
                        <span>Mon - Sat : 8:00 - 16:00</span>
                    </div>
                </div>
            </div>

            <nav className="container mx-auto px-4 py-4 md:py-6 flex justify-between items-center bg-white">

                <div className="flex items-center gap-2">
                    <img className='w-10 h-10 md:w-12 md:h-12' src="/images/logo.png" alt="logo" />
                    <h1 className="text-xl md:text-2xl forum-font font-normal tracking-widest text-gray-800">JUSTIVO</h1>
                </div>

                <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-gray-700 font-medium">
                    <a href="#" className="forum-font text-[18px] xl:text-[20px] font-normal hover:text-green-600">Home</a>
                    <a href="#" className="forum-font text-[18px] xl:text-[20px] font-normal hover:text-green-600">About Us</a>
                    <a href="#" className="forum-font text-[18px] xl:text-[20px] font-normal hover:text-green-600">Practice Areas</a>
                    <a href="#" className="forum-font text-[18px] xl:text-[20px] font-normal hover:text-green-600">Our Team</a>
                    <a href="#" className="forum-font text-[18px] xl:text-[20px] font-normal hover:text-green-600">Case Studies</a>
                    <a href="#" className="forum-font text-[18px] xl:text-[20px] font-normal hover:text-green-600">Blog</a>
                    <a href="#" className="forum-font text-[18px] xl:text-[20px] font-normal hover:text-green-600">Contact</a>

                    <button className="text-[18px] forum-font bg-[#041C2C] text-white px-5 py-3 xl:px-6 xl:py-4 hover:bg-green-700 transition-colors">
                        Free Consultation
                    </button>
                </div>


                <div className="lg:hidden flex items-center">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-gray-800 focus:outline-none"
                    >
                        {isOpen ? <X size={30} /> : <Menu size={30} />}
                    </button>
                </div>
            </nav>

            <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsOpen(false)}></div>

            <div className={`fixed top-0 right-0 h-full w-70 bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="p-6 flex flex-col h-full">
                    <div className="flex justify-end mb-8">
                        <X size={30} className="cursor-pointer" onClick={() => setIsOpen(false)} />
                    </div>

                    <div className="flex flex-col gap-6">
                        <a href="#" className="forum-font text-[22px] border-b pb-2 hover:text-green-600">Home</a>
                        <a href="#" className="forum-font text-[22px] border-b pb-2 hover:text-green-600">About Us</a>
                        <a href="#" className="forum-font text-[22px] border-b pb-2 hover:text-green-600">Practice Areas</a>
                        <a href="#" className="forum-font text-[22px] border-b pb-2 hover:text-green-600">Our Team</a>
                        <a href="#" className="forum-font text-[22px] border-b pb-2 hover:text-green-600">Case Studies</a>
                        <a href="#" className="forum-font text-[22px] border-b pb-2 hover:text-green-600">Contact</a>
                    </div>

                    <div className="mt-auto">
                        <button className="w-full text-[20px] forum-font bg-[#041C2C] text-white py-4 hover:bg-green-700 transition-colors">
                            Free Consultation
                        </button>
                        <div className="mt-6 text-sm text-gray-500 flex flex-col gap-2">
                            <span>consultancy@email.com</span>
                            <span>Mon - Sat : 8:00 - 16:00</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default NavHeader;