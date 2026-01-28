import React from 'react';

const LandingPage = () => {

    return (
        <div className="bg-white font-sans forum-font text-gray-900">

            <section className="bg-[#F7EFE9] py-16 px-6 relative overflow-hidden">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4">
                    <input
                        type="email"
                        placeholder="Enter you email.."
                        className="grow bg-transparent border-b border-gray-300 py-4 text-lg focus:outline-none"
                    />
                    <button className="text-[#B98E73] font-serif italic text-xl border-b border-[#B98E73]">Subscribe ↗</button>
                </div>

                <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
                    <svg width="400" height="100" viewBox="0 0 400 100"><path d="M0 80 Q 150 100 200 50 T 400 20" fill="none" stroke="#B98E73" strokeWidth="1" /></svg>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;