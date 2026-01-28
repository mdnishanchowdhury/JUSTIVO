import React from 'react'
const TeamSection = () => {

    const teamMembers = [
        {
            name: "Alexander Reed",
            role: "Head of Corporate Law",
            tag1: "New York",
            tag2: "Senior Partner",
            img: "/images/man1.jpg",
        },
        {
            name: "Clara Thompson",
            role: "Lead Business Consultant",
            tag1: "Chicago",
            tag2: "Managing Partner",
            img: "/images/man2.png",
        },
        {
            name: "James Whitmore",
            role: "Criminal Defense Attorney",
            tag1: "Los Angeles",
            tag2: "Strategy",
            img: "/images/man3.png",
        },
        {
            name: "Sophia Malik",
            role: "Child Custody Specialist",
            tag1: "Houston",
            tag2: "Family Law Attorney",
            img: "/images/man4.png",
        },
    ];
    return (
        <section className="bg-[#071c2f] py-20 px-6 h-250 forum-font ">
            {/* <section className="bg-[#071c2f] py-20 px-6 forum-font overflow-hidden"> */}

            <div className="max-w-7xl mx-auto ">

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 ">
                    {teamMembers.map((member, i) => (
                        <div
                            key={i}
                            className="bg-[#0c2a43] rounded-lg overflow-hidden shadow-lg hover:scale-105 transition"
                        >
                            <img
                                src={member.img}
                                alt={member.name}
                                className="h-72 w-full object-cover"
                            />

                            <div className="p-5 text-white">
                                <h3 className="text-lg font-semibold">
                                    {member.name}
                                </h3>

                                <div className="flex gap-2 text-xs text-gray-300 my-2">
                                    <span className="border border-gray-400 px-2 py-0.5 rounded">
                                        {member.tag1}
                                    </span>
                                    <span className="border border-gray-400 px-2 py-0.5 rounded">
                                        {member.tag2}
                                    </span>
                                </div>

                                <p className="text-sm text-gray-400">
                                    {member.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 relative hidden md:block">
                    <div className="absolute bottom-8 top-10 left-20 w-425 ">
                        <img
                            src="/images/mon5.jpg"
                            className="rounded-lg w-425 h-200  object-cover"
                            alt="Legal Work"
                        />
                        <div className="absolute bottom-0 top-170 left-8 text-white">
                            <h2 className="text-3xl font-serif">
                                Contributing Important
                                <br /> Global Initiatives
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default TeamSection;