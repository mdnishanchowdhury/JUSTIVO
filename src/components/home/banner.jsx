const Banner = () => {
    const socialLinks = ['DRIBBBLE', 'BEHANCE', 'GITHUB', 'LINKEDIN', 'FACEBOOK'];

    return (
        <section className="relative w-full bg-white min-h-screen flex flex-col">

            <div className="container mx-auto px-6 pt-16 pb-12 flex justify-between items-start">
                <div className="max-w-3xl">
                    <h1 className="forum-font text-6xl md:text-8xl text-gray-900 leading-tight">
                        Justice. Advocacy.
                    </h1>
                    <h1 className="forum-font text-6xl md:text-8xl text-[#B88E71] mt-2">
                        Results.
                    </h1>
                </div>

                <div className="hidden md:block relative mr-10 mt-10">
                    <div className="w-32 h-32 flex items-center justify-center">

                        <svg className="absolute w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                            <path
                                id="circlePath"
                                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                                fill="none"
                            />
                            <text className="text-[10px] font-medium uppercase tracking-widest fill-gray-600">
                                <textPath xlinkHref="#circlePath">
                                    We will solve your problem today — We will solve your problem today —
                                </textPath>
                            </text>
                        </svg>

                        <div className="w-3 h-3 bg-orange-200 rounded-full"></div>
                    </div>
                </div>
            </div>

            <div className="relative flex-grow:1 flex items-end">

                <div className="absolute left-4 bottom-24 hidden lg:flex flex-col gap-12 items-center">
                    {socialLinks.reverse().map((link, index) => (
                        <a
                            key={index}
                            href="#"
                            className={`text-[10px] tracking-widest font-semibold -rotate-90 origin-center transition-colors ${link === 'DRIBBBLE' ? 'text-orange-400' : 'text-gray-400 hover:text-black'
                                }`}
                        >
                            {link}
                        </a>
                    ))}
                </div>

                <div className="w-full h-125 md:h-150 overflow-hidden ml-auto lg:w-[92%]">
                    <img
                        src="/images/banner.jpg"
                        alt="Justice Handshake"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default Banner;