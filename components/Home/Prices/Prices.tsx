import React from "react";

const pricingPlans = [
  {
    id: 1,
    title: "Silver Pack",
    price: 4,
    description: "Great for private individuals",
    users: "1 User",
    projects: "Unlimited Projects",
    prototype: "Download prototypes",
  },
  {
    id: 2,
    title: "Golden Pack",
    price: 8,
    description: "Great for private individuals",
    users: "3 User",
    projects: "Unlimited Projects",
    prototype: "Download prototypes",
  },
];

const features = [
  "High-quality services",
  "24/7 customer support",
  "Affordable rates",
];

const Prices = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 2xl:px-0 my-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Content */}
        <div className="text-white">
          <p className="uppercase text-sm tracking-wider font-semibold text-gray-300 mb-4">
            Flexible & Affordable
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            Our Pricing Plans
          </h2>

          <p className="text-gray-400 leading-7 mb-8">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam
            dolor id nostrum mollitia corporis laudantium repudiandae quas,
            nobis dicta expedita?
          </p>

          {/* Features */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-green-400 text-lg">✓</span>
                <p className="text-gray-300">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className="bg-black text-white rounded-md p-8 text-center border border-black"
            >
              <h3 className="text-3xl font-bold mb-2">{plan.title}</h3>

              <p className="text-gray-400 mb-8">{plan.description}</p>

              <div className="border-y border-gray-800 py-6 mb-8">
                <h1 className="text-5xl font-bold">
                  ${plan.price}
                  <span className="text-lg">/mo</span>
                </h1>
              </div>

              <div className="space-y-1 text-gray-300 mb-8">
                <p>{plan.users}</p>
                <p>{plan.projects}</p>
                <p>{plan.prototype}</p>
              </div>

              <button className="bg-white text-black px-6 py-2 rounded-md font-medium hover:scale-105 transition-all duration-300">
                Get Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Prices;
