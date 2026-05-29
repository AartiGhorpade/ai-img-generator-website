"use client";

import Link from "next/link";
import React, { useState } from "react";

const Page = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const manus = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "Image",
      link: "/",
    },
    {
      name: "Blog",
      link: "/",
    },
    {
      name: "Shop",
      link: "/",
    },
    {
      name: "Contact",
      link: "/",
    },
  ];

  return (
    <section>
      {/* Navbar */}
      <nav className="w-full bg-[#081224] border-b border-white/10 fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="text-2xl font-extrabold tracking-wide">
              AI IMG
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-10 text-lg font-medium">
              {manus.map((manu, index) => (
                <Link
                  key={index}
                  href={manu.link}
                  className="hover:text-gray-300 transition relative text-base w-fit block aft"
                >
                  {manu.name}
                </Link>
              ))}
            </div>

            {/* Right Icons */}
            <div className="hidden md:flex items-center gap-6">
              {/* Cart */}
              <button className="hover:text-gray-300 transition cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1 5h12m-9 0a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2"
                  />
                </svg>
              </button>

              {/* Search */}
              <button className="hover:text-gray-300 transition cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-6">
              {/* Right Icons */}
              <div className="flex items-center gap-6">
                {/* Cart */}
                <button className="hover:text-gray-300 transition cursor-pointer">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1 5h12m-9 0a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2"
                    />
                  </svg>
                </button>

                {/* Search */}
                <button className="hover:text-gray-300 transition cursor-pointer">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </div>

              <button
                className="md:hidden text-3xl"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden h-full absolute top-20 left-0 w-full bg-[#0f1724] px-6 py-6 flex flex-col gap-5 text-lg z-50 border-t border-white/10 shadow-lg">
            {manus.map((manu, index) => (
              <Link
                key={index}
                href={manu.link}
                className="hover:text-gray-300 transition"
              >
                {manu.name}
              </Link>
            ))}

            {/* <div className="flex gap-5 pt-2">
              <button>🛒</button>
              <button>🔍</button>
            </div> */}
          </div>
        )}
      </nav>
    </section>
  );
};

export default Page;
