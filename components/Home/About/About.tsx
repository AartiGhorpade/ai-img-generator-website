'use client'
import Buttons from "@/components/Helper/Buttons";
import SectionHeading from "@/components/Helper/SectionHeading";
import React from "react";

const About = () => {
  return (
    <section className="w-full py-10 px-4 sm:px-6 lg:px-12 mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Image */}
        <div className="w-full md:order-1 order-2">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
            alt="AI Business"
            className="w-full h-[300px] sm:h-[450px] object-cover rounded-md"
          />
        </div>

        {/* Right Content */} 
        <div className="text-white md:order-2 order-1">
          <SectionHeading heading="Create your own AI business easily." className="mt-0"/>
          <p className="text-gray-300 text-sm sm:text-base leading-7 mb-8 max-w-xl">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
            minus placeat numquam eaque cupiditate sint, quaerat rem voluptatem
            saepe provident, sequi ipsam, doloribus at molestiae sed unde
            excepturi aspernatur obcaecati?
          </p>

          <Buttons name="About Us" onClick={() => alert("About Page is in the process")} />
        </div>
      </div>
    </section>
  );
};

export default About;
