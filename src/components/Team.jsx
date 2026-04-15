import React from "react";

const team = [
  {
    name: "Dr. Ananya Sharma",
    role: "Medical Director",
    image: "/doctor.jpeg"
  },
  {
    name: "Vikram Malhotra",
    role: "Founder & Visionary",
    image: "/founder.jpeg"
  },
  {
    name: "Meera Iyer",
    role: "Spiritual Coordinator",
    image: "/coordinator.jpeg"
  }
];

const Team = () => {
  return (
    <section className="py-12 md:py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-4xl font-bold text-stone-900 mb-4 tracking-tight">The Hearts Behind <span className="text-amber-600 italic font-serif">Sneh</span></h2>
          <p className="text-stone-600 max-w-2xl mx-auto text-sm sm:text-base">
            Our team consists of dedicated professionals who share a common goal: 
            making our elders feel like they are with their own children.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, i) => (
            <div key={i} className="group flex flex-col items-center">
              <div className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-2xl overflow-hidden mb-6 shadow-xl transition-all duration-500 border-4 border-white group-hover:scale-105">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xl font-bold text-stone-900 mb-1">{member.name}</h4>
              <p className="text-amber-600 font-medium text-xs sm:text-sm tracking-widest uppercase">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
