import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#081224] text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 2xl:px-0 py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight max-w-md">
              AI Image Generator
            </h1>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">Address</h3>

            <div className="space-y-2 text-gray-400 text-lg">
              <p>India</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-2xl font-semibold mb-5">Contact</h3>

            <div className="space-y-6">
              <div>
                <p className="text-gray-400 mb-1">Email</p>
                <p className="text-xl font-semibold">aiinfo@gmail.com</p>
              </div>

              <div>
                <p className="text-gray-400 mb-1">Phone</p>
                <p className="text-xl font-semibold">+91 1234567893</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-14 pt-6">
          <p className="text-gray-400 text-sm sm:text-base">
            AartiImgGenerator © 2025. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
